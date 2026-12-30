# Volto Tips

A reusable Tips block for Plone Volto, with daily tip selection, optional category icons, and a configurable card layout.

## Compatibility

Developed and tested with:

- Plone 6.0.14
- Volto 18.7
- React 18

Other versions have not yet been validated.

## Features

- Configurable widget title and visibility
- Optional logo selected using the Volto image picker
- Query-driven Tip selection using Volto's querystring infrastructure
- Deterministic daily selection based on the `Europe/Amsterdam` calendar date
- Stable ordering by UID, with an item URL fallback
- Manual next-tip navigation, with wraparound and no automatic rotation
- Optional category icons for `denk`, `bescherm`, and `meld`
- Configurable destination link for the title, logo, and tip content
- Independent chevron button that changes tips without navigating
- Responsive card styling with CSS custom properties
- Support for use inside Columns blocks

## Content and architecture

The add-on registers an independent `tips` block in Volto. It consumes Tip objects returned by a configurable query and requests full objects through Volto's listing query infrastructure.

Tip content types, category vocabulary, permissions, and effective-date filtering are provided by the Plone backend and are not implemented by this frontend package. Configure the query to return the intended set of eligible Tip objects.

The block can be used without a destination link. When a link is configured, the title, logo, and tip message are clickable; the next-tip button remains a separate control.

## Block settings

| Setting | Purpose |
| --- | --- |
| Widget title | Text displayed in the card header |
| Show title | Toggle the header title |
| Show logo | Toggle the selected logo |
| Link URL | Optional internal or external destination |
| Show category icon | Toggle the icon beside the current tip |
| Show navigation | Toggle manual next-tip navigation |
| Query | Choose the Tip content returned to the block |

The logo selection is managed by the block editor. The frontend also supports an optional alternative-text value.

## Daily selection

Tips are sorted by UID (falling back to `@id`). The selected index is derived from the calendar day in `Europe/Amsterdam` and the number of returned items. Repeated page loads on the same day select the same item when the returned set is unchanged.

A browser and server rendering across the Amsterdam midnight boundary may select different items. This boundary case remains to be tested separately.

## Category icons and styling

The included Bootstrap Icons are:

- `lightbulb.svg` for `denk`
- `shield-lock.svg` for `bescherm`
- `chat-square-dots.svg` for `meld`

Unknown or missing categories currently fall back to the lightbulb icon.

Styles are defined in `src/theme/tips.scss` and imported by `src/index.js`. The card exposes CSS custom properties such as `--tips-header-bg`, `--tips-header-color`, `--tips-card-bg`, `--tips-card-border`, `--tips-card-radius`, and `--tips-icon-color`. These can be overridden by the consuming Volto application.

The bundled icons are distributed under the MIT license. See `LICENSE.bootstrap-icons` for attribution and license terms.

## Development and validation

The package is maintained independently of the consuming Volto workspace. Link it into a development workspace and use that workspace's configured tooling for validation.

Validated during development:

- Daily selection and manual navigation with multiple Tip objects
- Category icon mapping
- Internal destination link and independent navigation button
- Rendering inside Columns
- Responsive desktop, tablet, and mobile layouts
- Keyboard navigation and visible focus
- ESLint and Stylelint checks
- Volto server build and normal SSR hydration

The midnight-boundary SSR case and broader automated regression coverage remain outstanding.

## Release status

Version `0.1.0` is under development. No release tag or production deployment is implied by this README.

Release notes are managed with Towncrier in `news/` and `towncrier.toml`.
