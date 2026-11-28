import * as React from "react";
import {
  createTableColumn,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  TableColumnDefinition,
  Button
} from "@fluentui/react-components";
import { ChevronDownRegular, ChevronRightRegular } from "@fluentui/react-icons";
import type { TableRowData } from "@fluentui/react-components";
import type { IInputs } from "../generated/ManifestTypes";

export interface ExpandedRowRendererProps {
  recordId: string;
  record: ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
  columns: ComponentFramework.PropertyHelper.DataSetApi.Column[];
}

export type ExpandedRowRenderer = (
  props: ExpandedRowRendererProps
) => React.ReactNode;

export interface DataGridComponentProps {
  context: ComponentFramework.Context<IInputs>;
  renderExpandedRow: ExpandedRowRenderer;
}

interface GridItem {
  recordId: string;
  record: ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
}

export function DataGridComponent({
  context,
  renderExpandedRow
}: DataGridComponentProps): React.ReactElement {
  const dataset = context.parameters.dataset;
  const [expandedRecordIds, setExpandedRecordIds] = React.useState<Set<string>>(new Set());

  const items: GridItem[] = dataset.sortedRecordIds.map((recordId) => ({
    recordId,
    record: dataset.records[recordId]
  }));

  const toggleExpanded = (recordId: string): void => {
    setExpandedRecordIds((current) => {
      const next = new Set(current);
      if (next.has(recordId)) {
        next.delete(recordId);
      } else {
        next.add(recordId);
      }
      return next;
    });
  };

  const columns: TableColumnDefinition<GridItem>[] = [
    createTableColumn<GridItem>({
      columnId: "__expand",
      renderHeaderCell: () => "",
      renderCell: (item) => {
        const expanded = expandedRecordIds.has(item.recordId);
        return (
          <Button
            appearance="subtle"
            icon={expanded ? <ChevronDownRegular /> : <ChevronRightRegular />}
            aria-label={expanded ? "Collapse row" : "Expand row"}
            aria-expanded={expanded}
            onClick={() => toggleExpanded(item.recordId)}
          />
        );
      }
    }),
    ...dataset.columns
      .map((column) =>
        createTableColumn<GridItem>({
          columnId: column.name,
          renderHeaderCell: () => column.displayName,
          renderCell: (item) => item.record.getFormattedValue(column.name) || "-"
        })
      )
  ];

  return (
    <DataGrid
      items={items}
      columns={columns}
      getRowId={(item) => item.recordId}
      aria-label="Expandable data grid"
      style={{ minWidth: "100%" }}
    >
      <DataGridHeader>
        <DataGridRow>
          {(column: TableColumnDefinition<GridItem>) => (
            <DataGridHeaderCell>
              {column.columnId === "__expand"
                ? ""
                : dataset.columns.find((candidate) => candidate.name === column.columnId)?.displayName}
            </DataGridHeaderCell>
          )}
        </DataGridRow>
      </DataGridHeader>
      <DataGridBody<GridItem>>
        {(row: TableRowData<GridItem>) => {
          const item = row.item;
          return (
          <React.Fragment key={item.recordId}>
            <DataGridRow>
              {(column: TableColumnDefinition<GridItem>) => {
                if (column.columnId === "__expand") {
                  const expanded = expandedRecordIds.has(item.recordId);
                  return (
                    <DataGridCell>
                      <Button
                        appearance="subtle"
                        icon={expanded ? <ChevronDownRegular /> : <ChevronRightRegular />}
                        aria-label={expanded ? "Collapse row" : "Expand row"}
                        aria-expanded={expanded}
                        onClick={() => toggleExpanded(item.recordId)}
                      />
                    </DataGridCell>
                  );
                }
                const dataColumn = dataset.columns.find((candidate) => candidate.name === column.columnId);
                return (
                  <DataGridCell>
                    {dataColumn ? item.record.getFormattedValue(dataColumn.name) || "-" : ""}
                  </DataGridCell>
                );
              }}
            </DataGridRow>
            {expandedRecordIds.has(item.recordId) && (
              <DataGridRow aria-label={`Expanded details for ${item.recordId}`}>
                {(column: TableColumnDefinition<GridItem>) =>
                  column.columnId === "__expand" ? (
                    <DataGridCell style={{ gridColumn: "1/-1" }}>
                      {renderExpandedRow({
                        recordId: item.recordId,
                        record: item.record,
                        columns: dataset.columns
                      })}
                    </DataGridCell>
                  ) : null
                }
              </DataGridRow>
            )}
          </React.Fragment>
          );
        }}
      </DataGridBody>
    </DataGrid>
  );
}
