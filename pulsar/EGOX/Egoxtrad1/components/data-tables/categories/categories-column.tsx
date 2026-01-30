"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Category } from "~/config/types";
import { COLLECT_TYPES } from "~/lib/app-utils";
import { formatPrice } from "~/lib/utils";

export const categoriesColumns: ColumnDef<Category>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Catégorie
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "dailyAmountForOneUnit",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Montant référentiel unitaire
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      return <span>{formatPrice(row.original.dailyAmountForOneUnit)}</span>;
    },
  },
  {
    accessorKey: "preferredPaymentType",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Périodicité référentielle de paiement
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const type = row.original.preferredPaymentType;

      return (
        <Badge variant={"success"} className="uppercase rounded-md">
          {COLLECT_TYPES.find((c) => c.value === type)?.label}
        </Badge>
      );
    },
  },
  {
    accessorKey: "isODPPossible",
    header: "Occupation du Domaine Public",
    cell: ({ row }) => {
      const isODPPossible = row.original.isODPPossible;

      return (
        <Badge
          variant={isODPPossible ? "success" : "destructive"}
          className="uppercase rounded-md"
        >
          {isODPPossible ? "Oui" : "Non"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "periodicityOfODPPayment",
    header: "Périodicité paiment ODP",
    cell: ({ row }) => {
      const period = row.original.periodicityOfODPPayment;
      const isODPPossible = row.original.isODPPossible;

      if (!period || !isODPPossible) {
        return <span>N/A</span>;
      }

      return (
        <Badge variant={"success"} className="uppercase rounded-md">
          {COLLECT_TYPES.find((c) => c.value === period)?.label}
        </Badge>
      );
    },
  },
  {
    accessorKey: "periodicityOfAdvertisementPayment",
    header: "Périodicité paiment publicité",
    cell: ({ row }) => {
      const period = row.original.periodicityOfAdvertisementPayment;
      const isODPPossible = row.original.isODPPossible;

      if (!period) {
        return <span>N/A</span>;
      }

      return (
        <Badge variant={"success"} className="uppercase rounded-md">
          {COLLECT_TYPES.find((c) => c.value === period)?.label}
        </Badge>
      );
    },
  },
  {
    accessorKey: "advertisementPriceBySquareMeter",
    header: "Prix par m² (publicité)",
    cell: ({ row }) => {
      const price = row.original.advertisementPriceBySquareMeter;

      if (price === null || !price) {
        return <span>N/A</span>;
      }

      return <span>{formatPrice(price)}</span>;
    },
  },
  {
    accessorKey: "ifODPPriceBySquareMeter",
    header: "Prix par m² (ODP)",
    cell: ({ row }) => {
      const ifODPPriceBySquareMeter = row.original.ifODPPriceBySquareMeter;
      const isODPPossible = row.original.isODPPossible;

      if (ifODPPriceBySquareMeter === null || !isODPPossible) {
        return <span>N/A</span>;
      }

      return <span>{formatPrice(ifODPPriceBySquareMeter)}</span>;
    },
  },
  // {
  //   accessorKey: "creationDate",
  //   header: ({ column }) => {
  //     return (
  //       <Button
  //         variant={"ghost"}
  //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  //       >
  //         Date de création
  //         <ArrowUpDown className="ml-2 h-4 w-4" />
  //       </Button>
  //     );
  //   },
  //   cell: ({ row }) => {
  //     return (
  //       <span>{format(new Date(row.original.creationDate), "dd/MM/yyyy")}</span>
  //     );
  //   },
  // },
];
