"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { TransactionRecord } from "~/config/types";
import { COLLECT_TYPES } from "~/lib/app-utils";
import { formatPrice } from "~/lib/utils";

export const businessesDetailsUnpaidColumns: ColumnDef<TransactionRecord>[] = [
  // {
  //   accessorKey: "user",
  //   header: ({ column }) => {
  //     return (
  //       <Button
  //         variant={"ghost"}
  //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  //       >
  //         Agent
  //         <ArrowUpDown className="ml-2 h-4 w-4" />
  //       </Button>
  //     );
  //   },
  //   cell: ({ row }) => {
  //     const login = row.original.user.login;
  //     return <span>{login}</span>;
  //   },
  // },
  // {
  //   accessorKey: "user",
  //   header: ({ column }) => {
  //     return (
  //       <Button
  //         variant={"ghost"}
  //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  //       >
  //         Acteur économique
  //         <ArrowUpDown className="ml-2 h-4 w-4" />
  //       </Button>
  //     );
  //   },
  //   cell: ({ row }) => {
  //     const firstName = row.original.user.firstName;
  //     const lastName = row.original.user.lastName;
  //     return (
  //       <span>
  //         {firstName} {lastName}
  //       </span>
  //     );
  //   },
  // },
  {
    accessorKey: "dueDate",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Date d&apos;échéance
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const dueDate = row.original.dueDate;

      if (!dueDate) return <span>N/A</span>;

      return <span>{format(new Date(dueDate), "dd-MM-yyyy à HH:mm")}</span>;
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
          Montant
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const amount = row.original.amount;
      return <span>{formatPrice(amount)}</span>;
    },
  },
  {
    accessorKey: "type",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Périodicité préférentielle de paiement
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const type = row.original.type;
      return (
        <Badge variant={"success"}>
          {COLLECT_TYPES.find((item) => item.value === type)?.label}
        </Badge>
      );
    },
  },
];
