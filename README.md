# Accessible Contrast Lab

An offline sRGB colour contrast calculator for web designers and accessibility reviewers.

## Quick start
Open `index.html`. Enter foreground and background opaque HEX values, select a WCAG contrast threshold and preview sample text. Evaluate normal/large text contrast at AA and AAA and key non-text contrast where applicable. Explore the suggested foreground along a darken/lighten interpolation and export a JSON report.

The relative luminance uses WCAG's sRGB definition and contrast ratio (lighter luminance + 0.05)/(darker luminance + 0.05). Pass/fail uses the unrounded ratio. Suggested colours are the nearest candidates along two interpolation paths, not a globally nearest perceptual colour. Large text and non-text applicability depend on actual rendering and context.

Contrast is only one aspect of accessibility: this app does not certify WCAG compliance, analyze images or composited transparency, or test accessible names, keyboard access or other requirements.

Reference: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum


## Tests
Run `node test.js` using Node.js 18 or newer. This checks the underlying logic, not the complete browser interface.

## Contributing
Open an issue with an expected result and a synthetic reproducible example. Contributions should include regression tests; never include private data or credentials.

## License
MIT — see LICENSE.
