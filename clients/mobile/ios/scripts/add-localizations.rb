#!/usr/bin/env ruby
# Declare the app's 26 localizations natively so the App Store lists the languages
# and iOS offers the per-app language picker (Settings > CumulusVPN > Language).
# Idempotent. Requires the `xcodeproj` gem (see ../Gemfile).
#
#   ruby scripts/add-localizations.rb   (or `bundle exec ruby ...` where bundler works)
#
#   1. Writes CumulusVPN/<lproj>.lproj/InfoPlist.strings (CFBundleDisplayName only;
#      the brand name is not translated). The tunnel extension gets nothing.
#   2. Adds the 26 codes to the project's knownRegions.
#   3. Adds an `InfoPlist.strings` variant group (one file ref per lproj) to the
#      CumulusVPN group and the app target's Resources build phase.
#
# Locale code mapping. Core code -> iOS lproj / Android `values-*` / Android
# `locales_config`:
#   pt -> pt-BR / values-pt / pt-BR
#   zh -> zh-Hans / values-zh / zh-Hans
#   id -> id / values-in / id
#   nb -> nb / values-nb / nb
# Every other code is the same on all three.
require "xcodeproj"
require "fileutils"

IOS_DIR = File.expand_path(File.join(__dir__, ".."))
PROJECT = File.join(IOS_DIR, "CumulusVPN.xcodeproj")

# iOS lproj for each of core's SUPPORTED_LOCALES (same order).
LPROJS = %w[
  en es pt-BR fr de it nl pl el uk ru tr sv da nb fi ar fa sw hi id th vi zh-Hans ja ko
].freeze

STRINGS_BODY = %("CFBundleDisplayName" = "CumulusVPN";\n).freeze

LPROJS.each do |code|
  dir = File.join(IOS_DIR, "CumulusVPN", "#{code}.lproj")
  FileUtils.mkdir_p(dir)
  path = File.join(dir, "InfoPlist.strings")
  File.write(path, STRINGS_BODY) unless File.exist?(path) && File.read(path) == STRINGS_BODY
end

p = Xcodeproj::Project.open(PROJECT)

# 2. knownRegions: keep what is there (en, Base), add the rest.
regions = p.root_object.known_regions
LPROJS.each { |c| regions << c unless regions.include?(c) }
p.root_object.known_regions = regions

# 3. Variant group + resources build phase of the app target.
app = p.targets.find { |t| t.name == "CumulusVPN" } or abort "app target CumulusVPN not found"
group = p.main_group.recursive_children_groups.find { |g| g.display_name == "CumulusVPN" && g.isa == "PBXGroup" }
abort "CumulusVPN group not found" unless group

variant = group.children.find { |c| c.isa == "PBXVariantGroup" && c.name == "InfoPlist.strings" }
variant ||= group.new_variant_group("InfoPlist.strings")

LPROJS.each do |code|
  next if variant.children.any? { |r| r.name == code }
  ref = variant.new_reference("CumulusVPN/#{code}.lproj/InfoPlist.strings")
  ref.name = code
  ref.last_known_file_type = "text.plist.strings"
  ref.source_tree = "<group>"
end

res = app.resources_build_phase
res.add_file_reference(variant) unless res.files.any? { |f| f.file_ref == variant }

p.save
puts "localizations: #{LPROJS.size} lprojs, InfoPlist.strings variant group wired into #{app.name}"
