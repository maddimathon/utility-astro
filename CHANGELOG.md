---
title: Changelog
---

# Utility Astro Changelog

All notable changes to this project will be documented in this file after/on
each release.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to 
[Semantic Versioning](https://semver.org/spec/v2.0.0.html), i.e.:
> Given a version number `MAJOR`.`MINOR`.`PATCH`, increment the:
> - `MAJOR` version when you make incompatible changes
> - `MINOR` version when you add backwards-compatible functionality
> - `PATCH` version when you make backwards-compatible bug fixes


<!--CHANGELOG_NEW-->


## **0.3.5** — 2026-12-07

### Fixed
- Updated SettingsMenu class so that forced-colors mode doesn't change the
  attribute


## **0.3.4** — 2026-12-07

### Fixed
- Another minor fix to toggle styles


## **0.3.3** — 2026-12-04

### Changed
- Added pointer-events: none to body on toggle modal open -- trying to address
  SR bug where VoiceOver will read the content behind the modal in some cases


## **0.3.2** — 2026-11-28

### Fixed
- Fix to skip link list styles


## **0.3.1** — 2026-11-28

### Misc. Breaking
- Removed css from the npm files inclusion

### Fixed
- Fix to bundled ElementToggle
- Updated to utility-sass@0.3.3


## **0.3.0** — 2026-11-24

### Misc. Breaking
- Updated to utility-sass@0.3.1


## **0.2.2** — 2026-11-13

### Added
- New mixins:
    - snippet-body-grid--flex-alignment

### Fixed
- Fixed some prop types that require children


## **0.2.1** — 2026-11-11

### Added
- SettingsMenu data-settings-path can get an override value


## **0.2.0** — 2026-11-10

### Misc. Breaking
- Changed icon styles to define size by font-size instead (so that height is
  always 1em, allows better interchangeability between embedded svg icons and
  icon fonts)

### Fixed
- Fixed LoremIpsum heading display levels


## **0.1.0** — 2026-11-07

New minor component options. Updated dependencies and upgraded to release.

Added:
- New options slot to SettingsMenu
- Prop for conditional display of Content header


## **0.1.0-beta.6** — 2026-11-05

### Added
- Added more options to settings-menu styles

### Changed
- MenuList separator prop was changed to a slot

### Fixed
- Updated with utility-sass
- Fixes to various components
- Fixed bug in CopyToClipboard class that broke with nested elements in the button


## **0.1.0-beta.5** — 2026-10-23

An npm publish action test.

### Fixed
- Fix to package.json engine (for Astro support)


## **0.1.0-beta.4** — 2026-10-23

### Added
- Added wrapper component param for NavMenu
- Added disabled param to Button component

### Changed
- Updates to LoremIpsum heading utils
- Updated publish actions

### Fixed
- Fixed potential bug in astro vite bundling from the functions barrel file
- Updated with utility-sass


## **0.1.0-beta.3** — 2026-10-03

New basic components.

- New component: DynamicWrapper
- New components for markup overrides:
    - Button
    - Fieldset
    - FormField
    - Input
    - Select
    - Select_Option
    - Textarea


## **0.1.0-beta.2** — 2026-09-30

Added option for custom Content components (for custom layouts). Updated with
utility-sass.


## **0.1.0-beta.1** — 2026-09-23

ElementToggle modals and navs now auto-close on untargetting
(as when `closeWhenUntargetted = true`).


## **0.1.0-beta.0** — 2026-09-19

### Removed
- Removed $internal_supressCredit_sass config var (credit is now opt-in only, by calling the mixin)

### Moved & Renamed
- Mixins renamed:
    - snippet-support-astro-content → snippet-support-body-grid
    - snippet-support-astro-settings-menu → snippet-support-site-settings-menu
    - snippet-support-astro-skip-links → snippet-support-skip-links
    - snippet-support-astro-toggle → snippet-support-toggle-block
- Moved from lib config to template config (and renamed):
    - $print_astro → $template_astro
    - $print_astro_content → $template_astro_bodyGrid
    - $print_astro_settingsMenu → map.get( $template_styles, siteSettingsMenu )
    - $print_astro_skipLinks → map.get( $template_styles, skipLinks )
    - $print_astro_toggle → map.get( $template_styles, toggleBlock )
    - $print_astro_toggleNav → $template_astro_toggleNav
    - $template_astro_content → $template_astro_bodyGrid

### Misc. Breaking
- Upgraded to Astro 7.3
- Updated to utility-sass@0.1.0-beta, which includes breaking changes
- Scss templates no longer forward config or lib
- Moved modules & template config directories to `src/config/` directory
- Removed SettingsMenu_Scripts, Toggle_Scripts components in favour of new astro
  scripts files (and config env variables)
- Restructured HTML so that sidebar nests inside of main

### Added
- LoremIpsum display settings button prop, more code & table options
- Added better scss icon support
- Alert_Icon component
- CopyToClipboardButton component
- New scss config var:
    - $mx_prop_useCustom_gridColumn 
    - $mx_propGridColumn_onlyFallbackPrefix
    - $mx_bodyGrid_displayContents
    - $mx_bodyGrid_dl_displayContents
    - $mx_bodyGrid_form_displayContents
- New scss token var:
    - $contentGridAlignment
    - $breakpoint_minHeight_fixedHeight
- New scss mixins: 
    - prop-grid-column
    - snippet-body-grid--flex-container
    - snippet-body-grid--grid-alignment
- Added to new utility-sass at-properties - grid-column
- display-contents utility class
- Added localStorage saving to the SettingsMenu script, quecking that first for
  quicker loading than cookies
- Added subheading support to Heading & LoremIpsum
- Added %main-subgrid utility for better layouts
- Updated ElementToggle to add more options for toggling behaviour -- can now trap focus
- Added bundles for using utility classes in the browser without Astro or similar

### Changed
- Icon in alert block now has alert-block__icon class
- Alert now accepts a custom icon via 'icon' slot
- Added more params and content blocks to snippet-support-toggle-block

### Fixed
- Fixes to skip-link focus & active states
- Updated with utility-sass
- Prop fixes to Heading component
- Style fixes to toggle buttons and icons


## **0.1.0-alpha.21** — 2026-03-01

### Added
- Added pseudo selectors to content support snippet - %main-content, %main-nav, %site-header, %site-footer, %site-sidebar

### Changed
- Better Alert output for empty headlines


## **0.1.0-alpha.20** — 2026-02-28

### Changed
- More modular display settings available for LoremIpsum


## **0.1.0-alpha.19** — 2026-02-26

### Added
- convertHrefStringsToAbsolute prop to NavMenu, TableOfContents, ToggleNavMenu, and Page

### Fixed
- LoremIpsum display sometimes had an accidental 'true' output


## **0.1.0-alpha.18** — 2026-02-26

Small updates to LoremIpsum button variation display.


## **0.1.0-alpha.17** — 2026-02-25

### Moved & Renamed
- Moved all astro component/layout types into the component/layout files

### Added
- More options for LoremIpsum output length (now has a preview page in docs)

### Changed
- Updated with utility-sass


## **0.1.0-alpha.16** — 2026-02-25

Updated with utility-sass

### Added
- extend-selectors-* mixins now have $additional_optional param for always-optional selectors
- extend-selectors-generic mixin is now public (was _extend-selectors)


## **0.1.0-alpha.15** — 2026-02-25

Updated with utility-sass


## **0.1.0-alpha.14** — 2026-02-24

### Added
- Scss snippet - snippet-support-astro-skip-links
- Config var - $print_astro_skipLinks


## **0.1.0-alpha.13** — 2026-01-27

Updated with utility-sass@0.1.0-alpha.20


## **0.1.0-alpha.12** — 2026-01-20

Added $internal_supressCredit_sass to config. Updated dependencies.


## **0.1.0-alpha.11** — 2026-01-20

Fixed issue loading FeatureCheck script in Page layout.


## **0.1.0-alpha.10** — 2026-01-19

Testing $customPropertyPrefix config var from utility-sass.


## **0.1.0-alpha.9** — 2025-12-02

Quick fix to extend table-of-contents utilities non-conditionally.


## **0.1.0-alpha.8** — 2025-12-02

Very small LoremIpsum content updates.


## **0.1.0-alpha.7** — 2025-12-01

ElementToggle class and Toggle component updates.  New TableOfContents component.

### Misc. Breaking
- ElementToggle constructor properties changed (now requires elements, not just
  container id)

### Added
- Added tag option to Toggle props
- New ElementToggle static methods to construct asynchronously
  (ElementToggle.init() and ElementToggle.new())
- New TableOfContents component
- Added option to set displayHeading to false in Heading props to add
  'unstyled-heading' utility class
- Added tag and headerTag options to Toggle props to change the element tags
- New htmlAttributeString() function for formatting html attributes from objects
- Added toc option to LoremIpsum props to display

### Changed
- Various improvements to the ElementToggle scripts:
    - Opts can now be passed to constructors for better configuration
    - By default or when opts.openWhenTargetted is true — if a toggle block is
      the url's targeted anchor, that toggle will be opened and focus will be
      set to the primary button (with focusVisible, including a fallback for
      poor browser support)

### Fixed
- Icon width display issue in Chrome (scss)


## **0.1.0-alpha.6** — 2025-11-26

Forgot to actually add a backdrop to ToggleNavMenu and fixed lack of
auto-scrolling for the toggle nav menu and website settings in short viewports.


## **0.1.0-alpha.5** — 2025-11-26

### Changed
- Switched styles for settings menu backdrop to styles in the toggle snippet via
  data-toggle-control-backdrop attribute selector
- Updates to the astro toggle menu scss


## **0.1.0-alpha.4** — 2025-11-15

Now actually compiling the scss to dist.


## **0.1.0-alpha.3** — 2025-11-15

### Breaking
- Updated utility-sass to 0.1.0-alpha.5


## **0.1.0-alpha.2** — 2025-10-30

Quick fix to utility-sass notice config.


## **0.1.0-alpha.1** — 2025-10-29

Forgot to include all files.


## **0.1.0-alpha** — 2025-10-29

A quick pre-release converting templates to scss-templater.  Version 0.1.0 won't
progress beyond alpha.