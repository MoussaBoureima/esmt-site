"use client";

import { Table } from "@tanstack/react-table";

import { Button } from "~/components/ui/button";

import { X } from "lucide-react";
import { DataTableFacetedFilter } from "./data-table-faceted-filter";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  statuses: { value: string; label: string }[];
  type: "taxes" | "businesses" | "agents";
}

// status: "PENDING" | "APPROVED" | "REJECTED" | "DROPPED_BY_USER" | "PAID";

import { useTranslations } from "next-intl";

export function DataTableToolbar<TData>({
  table,
  statuses,
  type,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const t = useTranslations();

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        {/* <Input
          placeholder="Rechercher..."
          value={
            (table.getColumn("name")?.getFilterValue() as string) ??
            (table.getColumn("agent")?.getFilterValue() as string) ??
            (table.getColumn("business")?.getFilterValue() as string) ??
            ""
          }
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value) ||
            table.getColumn("agent")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        /> */}
        {type === "taxes" && table.getColumn("type") && (
          <DataTableFacetedFilter
            column={table.getColumn("type")}
            title={t("Common.collection")}
            options={statuses}
          />
        )}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            {t("Common.reset")}
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
