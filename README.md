# Fluent UI Tree Data Grid

This repository is a standard Microsoft Power Apps component framework (PCF) template for datasets. It renders a Fluent UI v9 `DataGrid` and lets each row be expanded or collapsed with a Fluent UI chevron icon.

## Project structure

- `FluentUITreeDataGrid/ControlManifest.Input.xml` declares a standard PCF control with a required dataset.
- `FluentUITreeDataGrid/index.ts` creates the React root and configures the control.
- `FluentUITreeDataGrid/components/DataGridComponent.tsx` renders the grid and manages expanded row state.
- `FluentUITreeDataGrid/components/ExpandedRowContent.tsx` is the customizable expanded-row React component.

## Customizing expanded rows

Replace `ExpandedRowContent` or pass another React component to `renderExpandedRow` in `FluentUITreeDataGrid/index.ts`. The renderer receives the row's `recordId`, `record`, and visible dataset column definitions.

## Build

```sh
npm install
npm run build
```