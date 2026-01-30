"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Business } from "~/config/types";

export const businessesColumns: ColumnDef<Business>[] = [
  {
    accessorKey: "firstName",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Nom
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
          Téléphone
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
          Catégorie
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const category = row.original.category;

      return <span>{category.name}</span>;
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
          Date de création
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const creationDate = row.original.creationDate;

      if (!creationDate) return <span>N/A</span>;

      return (
        <span>{format(new Date(creationDate), "dd-MM-yyyy à HH:mm")}</span>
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
          Sexe
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const sex = row.original.sex;

      if (sex === "male") {
        return <span>Homme</span>;
      } else if (sex === "female") {
        return <span>Femme</span>;
      } else {
        return <span>Autre</span>;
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
          Chiffre d&apos;affaire
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    // cell: ({ row }) => {
    //   const turnover = row.original.dailyTurnover;
    //   return (
    //     <span>
    //       [{turnover[0].toLocaleString("de-DE")} -{" "}
    //       {turnover[1].toLocaleString("de-DE")}]
    //     </span>
    //   );
    // },
  },
  {
    accessorKey: "area",
    header: ({ column }) => {
      return (
        <Button
          variant={"ghost"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Surface
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const area = row.original.area;

      if (!area) return <span>N/A</span>;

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
          Propriétaire
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const owner = row.original.isOwner;
      if (owner) {
        return (
          <Badge variant={"success"} className="uppercase rounded-md">
            Oui
          </Badge>
        );
      }

      return (
        <Badge variant={"destructive"} className="uppercase rounded-md">
          Non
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
          Statut
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const activated = row.original.activated;

      if (activated) {
        return (
          <Badge variant={"success"} className="uppercase rounded-md">
            ACTIF
          </Badge>
        );
      }

      return (
        <Badge variant={"destructive"} className="uppercase rounded-md">
          INACTIF
        </Badge>
      );
    },
  },
];
