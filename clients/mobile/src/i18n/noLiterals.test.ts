/**
 * Guard: English text must not creep back into the UI. Every user-visible
 * string lives in the catalogs; this test scans the source and fails on a
 * literal that belongs in one.
 *
 * Rules:
 *  (a) JSX text with letters ([A-Za-z]{2,}), and string literals inside
 *      `{...}` JSX children (`{ok ? 'Yes' : 'No'}`).
 *  (b) string literals with letters in the props title, placeholder,
 *      accessibilityLabel, accessibilityHint, label, text, k and v.
 *  (c) literal first arguments of setError, new Error and new UserFacingError
 *      (the last must name a catalog key) in the state files and lib/iap.ts;
 *      and, in every file, literal text in Alert.alert: the title, the message
 *      (2nd argument, including concatenated and template parts) and the
 *      `text:` of each button.
 *
 * `PENDING_FILES` once listed the files a later task still had to extract.
 * Every task has landed, so it is empty and a test keeps it that way: no file
 * is exempt from the scan.
 */
import ts from 'typescript';
import { en } from './index';

// The app's tsconfig has no Node types, so the few Node APIs this test needs are
// typed by hand (jest provides `__dirname` and the real modules at run time).
declare const __dirname: string;
interface DirEntry {
  readonly name: string;
  isDirectory(): boolean;
}
const fs = jest.requireActual('fs') as {
  readdirSync(dir: string, options: { withFileTypes: true }): DirEntry[];
  readdirSync(dir: string): string[];
  readFileSync(file: string, encoding: 'utf8'): string;
};
const path = jest.requireActual('path') as {
  readonly sep: string;
  resolve(...parts: string[]): string;
  join(...parts: string[]): string;
  relative(from: string, to: string): string;
};

const ROOT = path.resolve(__dirname, '../..');

/** Texts that are brand names, units or symbols and stay as they are in every locale. */
const ALLOWED_TEXT = new Set([
  'CumulusVPN',
  'WireGuard',
  'Flux',
  'FLUX',
  'KB/s',
  'ms',
  'IP',
  'DNS',
  'VPN',
  'cumulusvpn.com',
]);

/** Raw developer messages that only ever reach the user as the small English detail line. */
const RAW_ERROR_ALLOWED = new Set(['no Play offer available for base plan']);

const TEXT_PROPS = new Set([
  'title',
  'placeholder',
  'accessibilityLabel',
  'accessibilityHint',
  'label',
  'text',
  'k',
  'v',
]);

/** Files later tasks still have to extract (repo-relative, forward slashes). */
export const PENDING_FILES: readonly string[] = [];

const hasLetters = (s: string): boolean => /[A-Za-z]/.test(s);

function allowed(text: string): boolean {
  const t = text.replace(/\s+/g, ' ').trim();
  return !hasLetters(t) || ALLOWED_TEXT.has(t);
}

export interface Finding {
  readonly line: number;
  readonly rule: 'a' | 'b' | 'c';
  readonly text: string;
}

/** Text pieces of a string-ish literal node, or null when the node is not one. */
function literalPieces(node: ts.Node): string[] | null {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return [node.text];
  }
  if (ts.isTemplateExpression(node)) {
    return [node.head.text, ...node.templateSpans.map((s) => s.literal.text)];
  }
  return null;
}

/**
 * The literal text an expression can PRODUCE: its branches, operands of `&&`,
 * `||`, `??` and `+`, and template parts. Comparisons (`tier === 'premium'`),
 * call arguments (`t('key')`) and nested JSX are not values shown here.
 */
function collectLiterals(node: ts.Node, out: string[]): void {
  const own = literalPieces(node);
  if (own) {
    out.push(...own);
    if (ts.isTemplateExpression(node)) {
      node.templateSpans.forEach((span) => collectLiterals(span.expression, out));
    }
    return;
  }
  if (ts.isJsxExpression(node)) {
    if (node.expression) {
      collectLiterals(node.expression, out);
    }
  } else if (
    ts.isParenthesizedExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isNonNullExpression(node)
  ) {
    collectLiterals(node.expression, out);
  } else if (ts.isConditionalExpression(node)) {
    collectLiterals(node.whenTrue, out);
    collectLiterals(node.whenFalse, out);
  } else if (ts.isBinaryExpression(node)) {
    const op = node.operatorToken.kind;
    if (op === ts.SyntaxKind.AmpersandAmpersandToken) {
      collectLiterals(node.right, out);
    } else if (
      op === ts.SyntaxKind.BarBarToken ||
      op === ts.SyntaxKind.QuestionQuestionToken ||
      op === ts.SyntaxKind.PlusToken
    ) {
      collectLiterals(node.left, out);
      collectLiterals(node.right, out);
    }
  }
}

export function findLiterals(source: string, fileName: string, withStateRules: boolean): Finding[] {
  const sf = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    fileName.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const findings: Finding[] = [];
  const add = (node: ts.Node, rule: Finding['rule'], text: string): void => {
    findings.push({
      line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1,
      rule,
      text: text.trim(),
    });
  };

  const visit = (node: ts.Node): void => {
    // (a) JSX text.
    if (ts.isJsxText(node)) {
      const text = node.text.replace(/\s+/g, ' ').trim();
      if (/[A-Za-z]{2,}/.test(text) && !ALLOWED_TEXT.has(text)) {
        add(node, 'a', text);
      }
    }
    // (a) literals inside `{...}` JSX children.
    if (
      ts.isJsxExpression(node) &&
      node.expression &&
      (ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent))
    ) {
      const pieces: string[] = [];
      collectLiterals(node.expression, pieces);
      for (const piece of pieces) {
        if (!allowed(piece)) {
          add(node, 'a', piece);
        }
      }
    }
    // (b) literals inside the text-carrying props.
    if (ts.isJsxAttribute(node) && node.initializer && TEXT_PROPS.has(node.name.getText(sf))) {
      const pieces: string[] = [];
      collectLiterals(node.initializer, pieces);
      for (const piece of pieces) {
        if (!allowed(piece)) {
          add(node, 'b', piece);
        }
      }
    }
    // (c) Alert.alert: title, message and button labels, in every file.
    if (ts.isCallExpression(node) && node.expression.getText(sf) === 'Alert.alert') {
      const [title, message, buttons] = node.arguments;
      const pieces: string[] = [];
      if (title) {
        collectLiterals(title, pieces);
      }
      if (message) {
        collectLiterals(message, pieces);
      }
      if (buttons && ts.isArrayLiteralExpression(buttons)) {
        for (const button of buttons.elements) {
          if (!ts.isObjectLiteralExpression(button)) {
            continue;
          }
          for (const prop of button.properties) {
            if (ts.isPropertyAssignment(prop) && prop.name.getText(sf) === 'text') {
              collectLiterals(prop.initializer, pieces);
            }
          }
        }
      }
      if (pieces.some((p) => hasLetters(p))) {
        add(node, 'c', pieces.filter((p) => hasLetters(p)).join(' | '));
      }
    }
    // (c) first arguments of the error entry points (state files only).
    if (withStateRules) {
      let callee: string | null = null;
      if (ts.isCallExpression(node)) {
        callee = node.expression.getText(sf);
      } else if (ts.isNewExpression(node)) {
        callee = `new ${node.expression.getText(sf)}`;
      }
      const first = (ts.isCallExpression(node) || ts.isNewExpression(node)) && node.arguments?.[0];
      if (callee && first) {
        const pieces = literalPieces(first);
        if (callee === 'new UserFacingError') {
          if (pieces && !(pieces.length === 1 && pieces[0]! in en)) {
            add(node, 'c', pieces.join(''));
          }
        } else if (
          pieces &&
          ['setError', 'new Error'].includes(callee) &&
          pieces.some((p) => hasLetters(p)) &&
          !pieces.some((p) => RAW_ERROR_ALLOWED.has(p.trim()))
        ) {
          add(node, 'c', pieces.join(''));
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return findings;
}

function walk(dir: string, out: string[]): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (/\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function scannedFiles(): string[] {
  const files = ['App.tsx'];
  for (const dir of ['src/screens', 'src/components']) {
    files.push(...walk(path.join(ROOT, dir), []).map((f) => path.relative(ROOT, f)));
  }
  const stateDir = path.join(ROOT, 'src/state');
  files.push(
    ...fs
      .readdirSync(stateDir)
      .filter((f) => /^use[A-Za-z]*\.ts$/.test(f))
      .map((f) => `src/state/${f}`),
  );
  files.push('src/lib/iap.ts');
  return files.map((f) => f.split(path.sep).join('/')).sort();
}

function scan(file: string): Finding[] {
  const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const withStateRules = file.startsWith('src/state/') || file === 'src/lib/iap.ts';
  return findLiterals(source, file, withStateRules);
}

const format = (f: Finding[]): string =>
  f.map((x) => `  line ${x.line} (rule ${x.rule}): ${JSON.stringify(x.text)}`).join('\n');

describe('no English literals in the UI', () => {
  const files = scannedFiles();

  it('scans the screens, components, state hooks and App', () => {
    expect(files).toEqual(
      expect.arrayContaining([
        'App.tsx',
        'src/screens/ConnectScreen.tsx',
        'src/components/Orb.tsx',
        'src/state/useVpn.ts',
        'src/lib/iap.ts',
      ]),
    );
  });

  it.each(files.filter((f) => !PENDING_FILES.includes(f)))('%s has no literal text', (file) => {
    const findings = scan(file);
    if (findings.length > 0) {
      throw new Error(`${file} has literals that belong in the catalog:\n${format(findings)}`);
    }
  });

  it('has no pending files: every screen and component is extracted', () => {
    expect(PENDING_FILES).toEqual([]);
  });

  describe('the scanner itself', () => {
    const tsx = (body: string): Finding[] => findLiterals(body, 'x.tsx', false);
    const state = (body: string): Finding[] => findLiterals(body, 'useX.ts', true);

    it('flags JSX text with letters', () => {
      expect(tsx('const a = <Text>Hello there</Text>;')).toHaveLength(1);
    });
    it('flags literals in text props, including template and ternary forms', () => {
      expect(tsx("const a = <Text>{ok ? 'Yes' : 'No'}</Text>;")).toHaveLength(2);
      expect(tsx('const a = <X title="Done" />;')).toHaveLength(1);
      expect(tsx("const a = <X accessibilityLabel={on ? 'Pin' : t('k')} />;")).toHaveLength(1);
      expect(tsx('const a = <X label={`Open ${n}`} />;')).toHaveLength(1);
    });
    it('flags the planted setError / Alert.alert / new Error / new UserFacingError literals', () => {
      expect(state("setError('Something broke');")).toHaveLength(1);
      expect(state("Alert.alert('Title', 'Body');")).toHaveLength(1);
      expect(state("throw new Error('Nope');")).toHaveLength(1);
      expect(state("throw new UserFacingError('Not a key');")).toHaveLength(1);
    });
    it('flags a literal Alert.alert message even when the title is translated', () => {
      expect(tsx("Alert.alert(t('identity_cancel'), 'English body');")).toHaveLength(1);
      // Concatenated and template message parts, as IdentitySection builds them.
      expect(
        tsx("Alert.alert(t('a'), `This device switches to ${short(x)}.` + (c ? ' More.' : ''));"),
      ).toHaveLength(1);
    });
    it('flags a literal Alert.alert button label', () => {
      expect(
        tsx("Alert.alert(t('a'), t('b'), [{ text: 'Cancel', style: 'cancel' }]);"),
      ).toHaveLength(1);
      expect(
        tsx("Alert.alert(t('a'), t('b'), [{ text: t('c') }, { text: 'Turn off', onPress: f }]);"),
      ).toHaveLength(1);
    });
    it('accepts a fully translated Alert.alert', () => {
      expect(
        tsx(
          "Alert.alert(t('a'), t('b', { x: short(x) }), [{ text: t('c'), style: 'cancel' }, { text: t('d'), onPress: () => void go('x') }]);",
        ),
      ).toEqual([]);
    });
    it('accepts catalog calls, allowlisted text, symbols and catalog keys', () => {
      expect(
        tsx('const a = <X title={t(\'connect_title\')} label="CumulusVPN" v={`${n} ms`} />;'),
      ).toEqual([]);
      expect(tsx('const a = <Text>›</Text>;')).toEqual([]);
      expect(tsx('const a = <Text>{x}</Text>;')).toEqual([]);
      expect(state("setError({ key: 'error_connect_timeout' }); setError(null);")).toEqual([]);
      expect(state("throw new UserFacingError('error_connect_timeout');")).toEqual([]);
    });
  });
});
