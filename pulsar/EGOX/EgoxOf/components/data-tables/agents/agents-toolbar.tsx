"use client";

import { Table } from "@tanstack/react-table";

import { Button } from "~/components/ui/button";

import { X } from "lucide-react";
import { Input } from "~/components/ui/input";
import { DataTableFacetedFilter } from "../data-table-faceted-filter";

interface AgentsToolbarProps<TData> {
  table: Table<TData>;
  roles: { value: string; label: string }[];
}

// status: "PENDING" | "APPROVED" | "REJECTED" | "DROPPED_BY_USER" | "PAID";

export function AgentsToolbar<TData>({
  table,
  roles,
}: AgentsToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Rechercher..."
          value={
            (table.getColumn("firstName")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("firstName")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        {table.getColumn("roleName") && (
          <DataTableFacetedFilter
            column={table.getColumn("roleName")}
            title={"Rôle"}
            options={roles}
          />
        )}
        {isFiltered && (
          <Button
            variant="secondary"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3 border border-dashed"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
