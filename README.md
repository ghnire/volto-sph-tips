# Volto Tips

A reusable Tips block for Plone Volto.

## Compatibility

- Volto 18.7
- React 18
- Plone 6

## Features

- Configurable widget title and logo
- Image selection using the existing Volto image picker
- Configurable destination link
- Query configuration using Volto's querystring widget
- Deterministic daily tip selection
- Manual navigation between tips
- Support for category icons
- Compatible with Volto Columns blocks

## Architecture

The add-on registers an independent `tips` block.

It reuses Volto's existing querystring infrastructure and retrieves
Tip content objects through the Plone REST API.

Content management is handled by a separate Plone backend add-on.

## Development

The add-on is developed independently and can be linked into a
Volto development workspace for integration testing.

## Status

Version 0.1.0 is under development.

The current implementation includes the editor, dynamic title and logo,
query integration, daily selection, and manual navigation.

Category icons, final styling, and additional validation are pending.
