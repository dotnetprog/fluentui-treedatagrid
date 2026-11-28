import * as React from "react";
import { Text } from "@fluentui/react-components";

export interface ExpandedRowContentProps {
  recordId: string;
  record: ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;
  columns: ComponentFramework.PropertyHelper.DataSetApi.Column[];
}

export function ExpandedRowContent({
  recordId,
  record,
  columns
}: ExpandedRowContentProps): React.ReactElement {
  return (
    <div>
      <Text weight="semibold">Expanded row: {recordId}</Text>
      {columns.slice(0, 3).map((column) => (
        <div key={column.name}>
          <Text>{column.displayName}: {record.getFormattedValue(column.name) || "-"}</Text>
        </div>
      ))}
    </div>
  );
}
