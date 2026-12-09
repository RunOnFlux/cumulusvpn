describe('logI18nProbeOnce', () => {
  it('logs the Intl probe once, in dev', () => {
    const { logI18nProbeOnce } = jest.requireActual<{ logI18nProbeOnce: (l: 'de' | 'fr') => void }>(
      './probe',
    );
    const log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    logI18nProbeOnce('de');
    logI18nProbeOnce('fr');
    expect(log).toHaveBeenCalledTimes(1);
    expect(log.mock.calls[0]![0]).toMatch(
      /^\[i18n\] locale=de plural=(intl|fallback) displayNames=(intl|table) dateTimeFormat=(yes|no)$/,
    );
    log.mockRestore();
  });
});
