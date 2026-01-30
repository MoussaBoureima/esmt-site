"use client";

import { Table } from "@tanstack/react-table";

import { Button } from "~/components/ui/button";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { Input } from "~/components/ui/input";

interface SectorsToolbarProps<TData> {
  table: Table<TData>;
  //   statuses: { value: string; label: string }[];
}

import { useTranslations } from "next-intl";

export function SectorsToolbar<TData>({
  table,
}: //   statuses,
  SectorsToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const t = useTranslations();

  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder={t("Common.searchPlaceholder")}
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        {/* {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title={"Statut"}
            options={statuses}
          />
        )} */}
        {isFiltered && (
          <Button
            variant="outline"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3 border-dashed"
          >
            Reset
            <XMarkIcon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
