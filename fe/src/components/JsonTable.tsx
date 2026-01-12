"use client";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import type React from "react";

type JsonValue = string | number | boolean | null | JsonObject | JsonValue[];
type JsonObject = { [key: string]: JsonValue };

type JsonTableProps = {
  data: JsonValue;
  parentKey?: string;
  level?: number;
};

const beautifyKey = (key: string) => {
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .split(" ");
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
};

const JsonTable: React.FC<JsonTableProps> = ({
  data,
  parentKey,
  level = 0,
}) => {
  if (Array.isArray(data)) {
    return (
      <div className="p-4">
        <Table className="border rounded-md">
          <TableBody>
            {parentKey && (
              <TableRow>
                <TableCell colSpan={2} className="font-medium bg-gray-50">
                  {beautifyKey(parentKey)} [{data.length}]
                </TableCell>
              </TableRow>
            )}
            {data.map((item, i) => (
              <TableRow key={i} className="p-0">
                {/* Remove padding on cell containing nested table */}
                <TableCell colSpan={2} className="p-0">
                  <JsonTable data={item} level={level + 1} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (data !== null && typeof data === "object") {
    const obj = data as JsonObject;
    return (
      <div className="p-4">
        <Table className="border rounded-md">
          <TableBody>
            {parentKey && (
              <TableRow>
                <TableCell colSpan={2} className="font-medium bg-gray-50">
                  {beautifyKey(parentKey)}
                </TableCell>
              </TableRow>
            )}
            {Object.entries(obj).map(([key, value]) => (
              <TableRow key={key}>
                <TableCell
                  colSpan={2}
                  className={
                    typeof value === "object" && value !== null ? "p-0" : ""
                  }
                >
                  {value !== null && typeof value === "object" ? (
                    <JsonTable data={value} parentKey={key} level={level + 1} />
                  ) : (
                    <div className="flex justify-between">
                      <span className="font-medium">{beautifyKey(key)}</span>
                      <span className="text-gray-700">{String(value)}</span>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return <span>{String(data)}</span>;
};

export default JsonTable;
