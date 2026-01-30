"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import Lightbox from "~/components/lightbox";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { TransactionRecord } from "~/config/types";

export const taxesColumns: ColumnDef<TransactionRecord>[] = [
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
          Acteur Economique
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
  // {
  //   accessorKey: "business",
  //   header: ({ column }) => {
  //     return (
  //       <Button
  //         variant={"ghost"}
  //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  //       >
  //         Acteur Economique
  //         <ArrowUpDown className="ml-2 h-4 w-4" />
  //       </Button>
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
          Date butoir de paiement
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
          Montant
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
          Périodicité préférentielle de paiement
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const type = row.original.type;

      if (type === "DAILY") {
        return <Badge variant={"success"}>Journalière</Badge>;
      }

      if (type === "WEEKLY") {
        return <Badge variant={"success"}>Hebdomadaire</Badge>;
      }

      return <Badge variant={"success"}>Mensuelle</Badge>;
    },
  },
  {
    accessorKey: "image",
    header: "Reçu",
    cell: ({ row }) => {
      const image = row.original.photo;

      if (image === "" || !image) {
        return <span>N/A</span>;
      }

      return (
        <Lightbox imageSrc={image} altText="reçu de paiement" />
        // <Image
        //   src={"/placeholder.svg"}
        //   width={512}
        //   height={512}
        //   alt="image"
        //   className="w-36 h-36"
        // />
      );
    },
  },
];
