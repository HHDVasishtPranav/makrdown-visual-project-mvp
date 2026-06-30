# Makrdown Visual Project (MVP)

> **Warning:** This project is vibecodede and may contain many bugs. I am still working on it and will continue improving it.


> link https://hhdvasishtpranav.github.io/makrdown-visual-project-mvp/

A live React + TypeScript + Vite app that provides a markdown editor and renders inline graph blocks using React Flow.

## Features

- Live markdown editing with preview
- Inline graph syntax in fenced `graph` blocks
- Supports both legacy `node(A):Label` and alternate `((A, Label))` node definitions
- Secure markdown rendering with `DOMPurify`
- Auto-created nodes from edge references
- Adaptive node styling for `start`, `end`, `database`, `decision`, `hash`, and more

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the URL shown by Vite in your browser.

## Build for production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Graph syntax

Wrap graph definitions in a fenced code block using `graph`:

```graph
node(A):Start
((B, Database))
A -> B
((C, Decision?))
B -> C
```

### Supported node definitions

- Legacy format: `node(A):Label`
- Alternate format: `((A, Label))`

The parser also creates missing nodes automatically when referenced by edges.

## Example markdown

````markdown
# Example flow

This document mixes markdown and graph blocks.

```graph
node(A):Start
((B, Database))
A -> B
((C, Decision?))
B -> C
```
````

More markdown content below.

```

## Useful node labels

Node appearance is inferred from keywords in the label:

- `start`, `begin`
- `end`, `done`
- `database`, `cylinder`, `db`
- `decision`, `?`
- `hash`, `map`
- `process`
- `input`, `output`
- `cloud`

## Security

All markdown is rendered via `marked` and then sanitized with `DOMPurify` before rendering. This guards against untrusted HTML injection in the preview.

## Project structure

- `src/App.tsx` — app shell and render flow
- `src/components/Editor.tsx` — markdown editor
- `src/components/MarkdownRenderer.tsx` — sanitized preview renderer
- `src/components/GraphRenderer.tsx` — React Flow graph rendering
- `src/parser/parseMarkdown.ts` — markdown/graph segmentation
- `src/parser/parseGraph.ts` — graph DSL parser and layout
```

## License guidance

This project is currently set up to use the MIT license. MIT is a permissive license that allows reuse, modification, and commercial distribution while protecting you from warranty claims.

If you want to monetize this project in the future:

- Keep `MIT` if you want open source + commercial freedom.
- Use `Apache 2.0` if you want explicit patent protection.
- Use a proprietary/commercial license if you want to retain strong control over distribution and paid use.
- Dual license with MIT/Apache for open source and a separate paid commercial license if you want both.

```

```
