"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { DialogTitle, DialogTrigger } from "@radix-ui/react-dialog";
import { CircleAlert, Eye, LucideUnlockKeyhole, PenBox } from "lucide-react";
import Link from "next/link";
import React from "react";
import ExcelExport from "~/components/excel-export";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
} from "~/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { useIsInvestigator } from "~/hooks/common";
import { useReinitPassword, useToggleActivation } from "~/hooks/mutations";
import { agentRoles } from "~/lib/app-utils";
import { LegacyDataTablePagination } from "../legacy-data-table-pagination";
import { AgentsToolbar } from "./agents-toolbar";

interface AgentsTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function AgentsTable<TData, TValue>({
  columns,
  data,
}: AgentsTableProps<TData, TValue>) {
  const isInvestigator = useIsInvestigator();

  const [openDelete, setOpenDelete] = React.useState(false);
  const [clicked, setClicked] = React.useState<string>("");
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    state: {
      columnFilters,
      rowSelection,
      sorting,
      columnVisibility,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 5,
      },
    },
  });

  const { mutate: toggleActivation } = useToggleActivation();
  const { mutate: reinitPassword } = useReinitPassword();

  return (
    <div>
      <div className="flex w-full flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between md:gap-4">
        <AgentsToolbar table={table} roles={agentRoles} />
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <ExcelExport type="agents" />
        </div>

        {table.getFilteredSelectedRowModel().rows.length > 0 && (
          <Dialog open={openDelete} onOpenChange={setOpenDelete}>
            <DialogTrigger asChild>
              <Button
                onClick={() => setOpenDelete(true)}
                className="w-fit"
                variant="destructive"
              >
                Supprimer
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Etes-vous sûr?</DialogTitle>
                <DialogDescription>
                  Cette action ne peut être annulée. Cette action supprimera
                  définitivement ces utilisateurs de nos serveurs.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>Annuler</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant={"destructive"}>Confirmer</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader className="bg-primary/10">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
                <TableHead>Actions</TableHead>
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="w-full text-center">
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}

                  <TableCell>
                    <div className="flex gap-2 items-start justify-end">
                      {(row.original as { roleName: string }).roleName ===
                        "ROLE_COLLECTOR" && (
                        <Link
                          href={`/dashboard/agents/${
                            (row.original as { login: string }).login
                          }`}
                        >
                          <Eye className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                        </Link>
                      )}

                      {!isInvestigator && (
                        <>
                          <Dialog>
                            <DialogTrigger>
                              <PenBox className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle className="text-xl flex flex-col items-center gap-2">
                                  <CircleAlert className="h-24 w-24 text-amber-300" />
                                  <h3 className="font-semibold text-2xl">
                                    Activation / Désactivation de compte
                                  </h3>
                                </DialogTitle>
                                <DialogDescription>
                                  Par cette action, vous modifirez les droits
                                  d&apos;accès de cet utilisateur
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter className="w-full !flex !items-center !justify-center">
                                <DialogClose asChild>
                                  <Button
                                    onClick={() =>
                                      toggleActivation({
                                        login: (
                                          row.original as { login: string }
                                        ).login,
                                      })
                                    }
                                  >
                                    Confirmer
                                  </Button>
                                </DialogClose>
                                <DialogClose asChild>
                                  <Button variant="destructive">Annuler</Button>
                                </DialogClose>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>

                          <Dialog>
                            <DialogTrigger>
                              <LucideUnlockKeyhole className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle className="text-xl flex flex-col items-center gap-2">
                                  <CircleAlert className="h-24 w-24 text-amber-300" />
                                  <h3 className="font-semibold text-2xl">
                                    Réinitialisation du mot de passe
                                  </h3>
                                </DialogTitle>
                                <DialogDescription>
                                  Un mot de passe par défaut :{" "}
                                  <span className="text-primary font-semibold">
                                    &quot;egox&quot;
                                  </span>{" "}
                                  sera généré pour ce compte
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter className="w-full !flex !items-center !justify-center">
                                <DialogClose asChild>
                                  <Button
                                    onClick={() =>
                                      reinitPassword({
                                        login: (
                                          row.original as { login: string }
                                        ).login,
                                      })
                                    }
                                  >
                                    Confirmer
                                  </Button>
                                </DialogClose>
                                <DialogClose asChild>
                                  <Button variant="destructive">Annuler</Button>
                                </DialogClose>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-24 text-center"
                >
                  Aucun résultat.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <LegacyDataTablePagination table={table} />
    </div>
  );
}
