"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import { useTranslations } from "next-intl";
import Lightbox from "~/components/lightbox";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { TransactionRecord } from "~/config/types";

export const useTaxesColumns = (): ColumnDef<TransactionRecord>[] => {
  const t = useTranslations();

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    },
    {
      accessorKey: "business",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.economicActor")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const agent = row.original.user;

        return (
          <span>
            {agent.firstName} {agent.lastName}
          </span>
        );
      },
    },
    {
      accessorKey: "dueDate",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.paymentDeadline") || "Date butoir de paiement"}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = row.original.dueDate;
        return <span>{format(new Date(date), "dd-MM-yyyy à HH:mm")}</span>;
      },
    },
    {
      accessorKey: "amount",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.amount")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const amount = row.original.amount;
        return <span>{amount ? amount.toLocaleString("fr-FR", { style: "currency", currency: "XOF" }) : "N/A"}</span>;
      },
    },
    {
      accessorKey: "type",
      filterFn: (row, id, value) => {
        return value.includes(row.getValue(id));
      },
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.paymentPeriodicity")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const type = row.original.type;

        if (type === "DAILY") {
          return <Badge variant={"success"}>{t("PaymentTypes.daily")}</Badge>;
        }

        if (type === "WEEKLY") {
          return <Badge variant={"success"}>{t("PaymentTypes.weekly")}</Badge>;
        }

        return <Badge variant={"success"}>{t("PaymentTypes.monthly")}</Badge>;
      },
    },
    {
      accessorKey: "image",
      header: t("Tables.receipt"),
      cell: ({ row }) => {
        const image = row.original.photo;

        if (image === "" || !image) {
          return <span>{t("Common.na")}</span>;
        }

        return (
          <Lightbox imageSrc={image} altText={t("Tables.receipt")} />
        );
      },
    },
  ];
};
