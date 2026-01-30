"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { TranslatedCategory } from "~/components/translated-category";
import { Button } from "~/components/ui/button";
import { Sector } from "~/config/types";

export const useSectorsColumns = (): ColumnDef<Sector>[] => {
  const t = useTranslations();

  return [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.activitySector")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => <TranslatedCategory category={row.original.name} />,
    },
  ];
};
