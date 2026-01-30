"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { TransactionRecord } from "~/config/types";

export const useWaitingPaymentsColumns = (): ColumnDef<TransactionRecord>[] => {
  const t = useTranslations();
  const format = useFormatter();

  return [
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
      accessorKey: "creationDate",
      header: ({ column }) => {
        return (
          <Button
            variant={"ghost"}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            {t("Tables.date")}
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = row.original.creationDate;
        return (
          <span>
            {format.dateTime(new Date(date), {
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
  ];
};
