"use client";

// import placeholder from "~/assets/img/pplace";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { TransactionRecord } from "~/config/types";
import { formatPrice } from "~/lib/utils";

export const agentsDetailsColumns: ColumnDef<TransactionRecord>[] = [
  // {
  //   accessorKey: "collectorId",
  //   header: ({ column }) => {
  //     return (
  //       <Button
  //         variant={"ghost"}
  //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  //       >
  //         Téléphone
  //         <ArrowUpDown className="ml-2 h-4 w-4" />
  //       </Button>
  //     );
  //   },
  //   cell: ({ row }) => {
  //     const login = row.original.collectorId;
  //     return <span>{login}</span>;
  //   },
  // },
  {
    accessorKey: "user",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Acteur économique
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const firstName = row.original.user.firstName;
      const lastName = row.original.user.lastName;
      return (
        <span>
          {firstName} {lastName}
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
          Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const creationDate = row.original.creationDate;

      if (!creationDate) return <span>N/A</span>;

      return <span>{format(new Date(), "dd-MM-yyyy à HH:mm")}</span>;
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
          {type === "MONTHLY"
            ? "Mensuelle"
            : type === "WEEKLY"
            ? "Hebdomadaire"
            : "Journalière"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "status",
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Statut
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const statut = row.original.status;

      if (statut === "WAITING") {
        return <Badge variant={"warn"}>En attente</Badge>;
      }

      return <Badge variant={"success"}>Payé</Badge>;
    },
  },

  {
    accessorKey: "photo",
    header: "Photo",
    cell: ({ row }) => {
      const photo = row.original.photo;

      if (photo === "" || !photo) {
        return <span>N/A</span>;
      }

      return (
        <img src={photo} alt="photo" className="w-36 h-full aspect-square" />
      );
    },
  },
];
