"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { TranslatedCategory } from "~/components/translated-category";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Business } from "~/config/types";

export const useBusinessesColumns = (): ColumnDef<Business>[] => {
  const t = useTranslations();
  const format = useFormatter();

  return [
    {
      accessorKey: "firstName",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.name")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const firstName = row.original.firstName;
        const lastName = row.original.lastName;
        return (
          <span>
            {firstName} {lastName}
          </span>
        );
      },
    },
    {
      accessorKey: "phoneNumber",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.phone")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },
    {
      accessorKey: "category",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.category")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const category = row.original.category;
        return <TranslatedCategory category={category.name} />;
      },
    },
    {
      accessorKey: "creationDate",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.creationDate")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const creationDate = row.original.creationDate;

        if (!creationDate) return <span>{t("Common.na")}</span>;

        return (
          <span>
            {format.dateTime(new Date(creationDate), {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        );
      },
    },
    {
      accessorKey: "sex",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.sex")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const sex = row.original.sex;

        if (sex === "male") {
          return <span>{t("Common.male")}</span>;
        } else if (sex === "female") {
          return <span>{t("Common.female")}</span>;
        } else {
          return <span>{t("Common.other")}</span>;
        }
      },
    },
    {
      accessorKey: "dailyTurnover",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.turnover")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },
    {
      accessorKey: "area",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.area")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const area = row.original.area;

        if (!area) return <span>{t("Common.na")}</span>;

        return <span>{area.toLocaleString("fr-FR")} m²</span>;
      },
    },
    {
      accessorKey: "isOwner",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.owner")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const owner = row.original.isOwner;
        if (owner) {
          return (
            <Badge variant={"success"} className="uppercase rounded-md">
              {t("Common.yes")}
            </Badge>
          );
        }

        return (
          <Badge variant={"destructive"} className="uppercase rounded-md">
            {t("Common.no")}
          </Badge>
        );
      },
    },
    {
      accessorKey: "activated",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.status")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const activated = row.original.activated;

        if (activated) {
          return (
            <Badge variant={"success"} className="uppercase rounded-md">
              {t("Common.active").toUpperCase()}
            </Badge>
          );
        }

        return (
          <Badge variant={"destructive"} className="uppercase rounded-md">
            {t("Common.inactive").toUpperCase()}
          </Badge>
        );
      },
    },
  ];
};
