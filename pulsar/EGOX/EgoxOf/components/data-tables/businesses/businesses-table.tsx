"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  Row,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";

import { DialogTitle, DialogTrigger } from "@radix-ui/react-dialog";
import { useDebounce } from "@uidotdev/usehooks";
import {
  CircleAlert,
  Eye,
  LucideLockKeyhole,
  LucideUnlockKeyhole,
  Pen,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import ExcelExport from "~/components/excel-export";
import IsLoading from "~/components/is-loading";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { Business } from "~/config/types";
import { useIsInvestigator, useTablePageSize } from "~/hooks/common";
import { useToggleBusinessActivation } from "~/hooks/mutations";
import api from "~/lib/api/config";
import { businessesPagesAtom } from "~/lib/atoms";
import { DataTablePagination } from "../data-table-pagination";

interface BusinessesTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems: number;
}

export function BusinessesTable<TData, TValue>({
  columns,
  data: initialData,
  totalItems: initialTotalItems,
}: BusinessesTableProps<TData, TValue>) {
  const [search, setSearch] = React.useState("");
  const [openDelete, setOpenDelete] = React.useState(false);
  const [data, setData] = React.useState(initialData); // State to store the updated table data
  const [totalItems, setTotalItems] = React.useState(initialTotalItems); // State to store the updated total items

  // const [clicked, setClicked] = React.useState<string>("");
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const { pageSize, setPageSize } = useTablePageSize();

  const debouncedSearch = useDebounce(search, 500);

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
        pageSize,
      },
    },
  });

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  React.useEffect(() => {
    // Update data and totalItems when query data changes
    if (initialData) {
      setData(initialData);
      // setTotalItems(initialTotalItems);
    }
  }, [initialData]);

  React.useEffect(() => {
    if (!debouncedSearch || debouncedSearch === "") {
      setColumnFilters([]);
      return;
    }

    const search = async () => {
      const res = await api.get<Business[]>(
        `/user-forms/locality/search?args=${debouncedSearch}&page=0&size=10&sort=creationDate,desc`
      );

      if (res.data) {
        setData(res.data as TData[]);
        setTotalItems(res.data.length);
      }
    };

    search();
  }, [debouncedSearch]);

  return (
    <div>
      <div className="flex w-full flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <Input placeholder="Rechercher..." onChange={handleSearch} />
          <ExcelExport type="businesses" />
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
              table
                .getRowModel()
                .rows.map((row, index) => <BusinessRow row={row} key={index} />)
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

      <DataTablePagination
        table={table}
        totalItems={Math.ceil(totalItems / pageSize)}
        pageAtom={businessesPagesAtom}
        setPageSize={setPageSize}
      />
    </div>
  );
}

function BusinessRow<TData>({ row }: { row: Row<TData> }) {
  const isInvestigator = useIsInvestigator();
  const { mutate: toggle, isPending } = useToggleBusinessActivation();

  return (
    <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}

      <TableCell className="flex items-center gap-2">
        <Link
          href={`/dashboard/businesses/${(row.original as { id: string }).id}`}
          className="flex gap-2"
        >
          <Eye className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
        </Link>
        {!isInvestigator && (
          <>
            <Link
              href={`/dashboard/businesses/${
                (row.original as { id: string }).id
              }/update`}
              className="flex gap-2"
            >
              <Pen className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
            </Link>
            {!isPending ? (
              (row.original as { activated: boolean }).activated ? (
                <Dialog>
                  <DialogTrigger>
                    <LucideLockKeyhole className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="text-xl flex flex-col items-center gap-2">
                        <CircleAlert className="h-24 w-24 text-amber-300" />
                        <h3 className="font-semibold text-2xl">
                          Etes vous sûr ?
                        </h3>
                      </DialogTitle>
                      <DialogDescription>
                        Par cette action, vous modifirez les droits d&apos;accès
                        de cet utilisateur
                      </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="w-full !flex !items-center !justify-center">
                      <DialogClose
                        asChild
                        onClick={() =>
                          toggle({
                            id: (row.original as { localBusinessId: string })
                              .localBusinessId,
                            lock: true,
                          })
                        }
                      >
                        <Button>Désactiver</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button variant="destructive">Annuler</Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : (
                <Dialog>
                  <DialogTrigger>
                    <LucideUnlockKeyhole className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="text-xl flex flex-col items-center gap-2">
                        <CircleAlert className="h-24 w-24 text-amber-300" />
                        <h3 className="font-semibold text-2xl">
                          Etes vous sûr ?
                        </h3>
                      </DialogTitle>
                      <DialogDescription>
                        Par cette action, vous modifirez les droits d&apos;accès
                        de cet utilisateur
                      </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="w-full !flex !items-center !justify-center">
                      <DialogClose
                        asChild
                        onClick={() =>
                          toggle({
                            id: (row.original as { localBusinessId: string })
                              .localBusinessId,
                            lock: false,
                          })
                        }
                      >
                        <Button>Activer</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button variant="destructive">Annuler</Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )
            ) : (
              <IsLoading />
            )}
          </>
        )}
      </TableCell>
    </TableRow>
  );
}
