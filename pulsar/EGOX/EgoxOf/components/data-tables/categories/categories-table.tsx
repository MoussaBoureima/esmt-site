"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  Row,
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
import { CircleAlert, PenBox, Trash2 } from "lucide-react";
import React from "react";
import CategoryForm from "~/components/forms/category-form";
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
import { Sector } from "~/config/types";
import { useIsInvestigator } from "~/hooks/common";
import { useDeleteCategory } from "~/hooks/mutations";
import { LegacyDataTablePagination } from "../legacy-data-table-pagination";
import { CategoriesToolbar } from "./categories-toolbar";

interface CategoriesTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  sector: Sector;
}

export function CategoriesTable<TData, TValue>({
  columns,
  data,
  sector,
}: CategoriesTableProps<TData, TValue>) {
  const [openDelete, setOpenDelete] = React.useState(false);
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

  return (
    <div>
      <div className="flex w-full flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between md:gap-4">
        <CategoriesToolbar table={table} />
        {/* <ExcelExport type="agents" /> */}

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
              table
                .getRowModel()
                .rows.map((row, index) => (
                  <CategoryRow key={index} row={row} sector={sector} />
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

function CategoryRow<TData>({
  row,
  sector,
}: {
  row: Row<TData>;
  sector: Sector;
}) {
  const isInvestigator = useIsInvestigator();

  // const [clicked, setClicked] = React.useState<string>("");
  const [dialog, setDialog] = React.useState(false);
  const { mutate: deleteCategory } = useDeleteCategory();

  return (
    <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}

      <TableCell>
        {!isInvestigator && (
          <div className="flex gap-2">
            <Dialog open={dialog} onOpenChange={setDialog}>
              <DialogTrigger>
                <PenBox className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-xl flex flex-col items-center gap-2">
                    <CircleAlert className="h-24 w-24 text-amber-300" />
                    <h3 className="font-semibold text-2xl">
                      Modification de la catégorie
                    </h3>
                  </DialogTitle>
                  <DialogDescription>
                    Par cette action, vous modifirez la catégorie
                  </DialogDescription>
                </DialogHeader>
                <CategoryForm
                  id={(row.original as { id: string }).id}
                  update
                  setDialog={setDialog}
                  sector={sector}
                  values={{
                    name: (row.original as { name: string }).name,
                    dailyAmountForOneUnit: String(
                      (
                        row.original as {
                          dailyAmountForOneUnit: string;
                        }
                      ).dailyAmountForOneUnit
                    ),
                    preferredPaymentType: (
                      row.original as {
                        preferredPaymentType: string;
                      }
                    ).preferredPaymentType,
                    isODPPossible: (
                      row.original as {
                        isODPPossible: boolean;
                      }
                    ).isODPPossible,
                    ifODPPriceBySquareMeter: String(
                      (
                        row.original as {
                          ifODPPriceBySquareMeter: string;
                        }
                      ).ifODPPriceBySquareMeter
                    ),
                    typeOfPlace: (
                      row.original as {
                        typeOfPlace: string;
                      }
                    ).typeOfPlace,
                    periodicityOfODPPayment: (
                      row.original as {
                        periodicityOfODPPayment: string;
                      }
                    ).periodicityOfODPPayment,
                    preferedPaymentModeList: (
                      row.original as {
                        preferedPaymentModeList: string[];
                      }
                    ).preferedPaymentModeList,
                    periodicityOfAdvertisementPayment: (
                      row.original as {
                        periodicityOfAdvertisementPayment: string;
                      }
                    ).periodicityOfAdvertisementPayment,
                    advertisementPriceBySquareMeter:
                      (
                        row.original as {
                          advertisementPriceBySquareMeter: number | null;
                        }
                      ).advertisementPriceBySquareMeter?.toString() ?? "",
                  }}
                />
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger>
                <Trash2 className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-xl flex flex-col items-center gap-2">
                    <CircleAlert className="h-24 w-24 text-amber-300" />
                    <h3 className="font-semibold text-2xl">Etes vous sûr ?</h3>
                  </DialogTitle>
                  <DialogDescription className="text-center">
                    Vous ne pourrez plus récupérer cette catégorie après
                    suppression!
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="w-full !flex !items-center !justify-center">
                  <DialogClose
                    asChild
                    onClick={() =>
                      deleteCategory({
                        id: (row.original as { id: string }).id,
                        sectorId: sector.id,
                      })
                    }
                  >
                    <Button>Confirmer</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="destructive">Annuler</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </TableCell>
    </TableRow>
  );
}
