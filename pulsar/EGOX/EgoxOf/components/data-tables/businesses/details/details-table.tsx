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
import { useDebounce } from "@uidotdev/usehooks";
import {
  AlignHorizontalDistributeCenter,
  CircleAlert,
  Trash2,
} from "lucide-react";
import React from "react";
import { toast } from "sonner";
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
import { Label } from "~/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { Textarea } from "~/components/ui/textarea";
import { TransactionRecord } from "~/config/types";
import { useIsInvestigator, useTablePageSize } from "~/hooks/common";
import { useCancelTransaction } from "~/hooks/mutations";
import api from "~/lib/api/config";
import { businessTransactionsPagesAtom } from "~/lib/atoms";
import { DataTablePagination } from "../../data-table-pagination";

interface BusinessesDetailsTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems: number;
  login: string;
  paid: boolean;
}

export function BusinessesDetailsTable<TData, TValue>({
  columns,
  data: initialData,
  totalItems: initialTotalItems,
  login,
  paid,
}: BusinessesDetailsTableProps<TData, TValue>) {
  const [openDelete, setOpenDelete] = React.useState(false);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const [data, setData] = React.useState(initialData); // State to store the updated table data
  const [totalItems, setTotalItems] = React.useState(initialTotalItems); // State to store the updated total items

  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const { pageSize, setPageSize } = useTablePageSize();

  const [search, setSearch] = React.useState("");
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

  React.useEffect(() => {
    // Update data and totalItems when query data changes
    if (initialData) {
      setData(initialData);
      setTotalItems(initialTotalItems);
    }
  }, [initialData]);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  React.useEffect(() => {
    if (!debouncedSearch || debouncedSearch === "") {
      setData(initialData);
      return;
    }

    const search = async () => {
      // If in the columns we have dueDate search with status WAITING
      if (columns.length > 3) {
        const res = await api.get<TransactionRecord[]>(
          `/transactions/locality/status/search?args=${debouncedSearch}&page=0&size=10&sort=creationDate,desc&status=PAYED`
        );

        if (res.data) {
          setData(res.data as TData[]);
          setTotalItems(res.data.length);
        }
      } else {
        const res = await api.get<TransactionRecord[]>(
          `/transactions/locality/status/search?args=${debouncedSearch}&page=0&size=10&sort=creationDate,desc&status=WAITING`
        );

        if (res.data) {
          setData(res.data as TData[]);
          setTotalItems(res.data.length);
        }
      }
    };

    search();
  }, [debouncedSearch]);

  return (
    <div>
      <div className="flex w-full flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <Input placeholder="Rechercher..." />
          {paid ? (
            <ExcelExport type="business-transactions-paid" login={login} />
          ) : (
            <ExcelExport type="business-transactions-waiting" login={login} />
          )}
        </div>
        {table.getFilteredSelectedRowModel().rows.length > 0 && !paid && (
          <Dialog open={openDelete} onOpenChange={setOpenDelete}>
            <DialogTrigger asChild>
              <Button
                onClick={() => setOpenDelete(true)}
                className="w-fit"
                variant="destructive"
              >
                Annuler
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Etes-vous sûr?</DialogTitle>
                <DialogDescription>
                  Cette action ne peut être annulée. Cette action annulera ces
                  transactions de nos serveurs.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>Retour</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant={"destructive"}>Annuler</Button>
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
                {!paid && <TableHead>Actions</TableHead>}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="w-full text-center">
            {table.getRowModel().rows.length ? (
              table
                .getRowModel()
                .rows.map((row, index) => (
                  <TransactionRow
                    row={row}
                    paid={paid}
                    key={index}
                    login={login}
                  />
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 2}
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
        pageAtom={businessTransactionsPagesAtom}
        setPageSize={setPageSize}
      />
    </div>
  );
}

function TransactionRow<TData>({
  row,
  paid,
  login,
}: {
  row: Row<TData>;
  paid: boolean;
  login: string;
}) {
  const isInvestigator = useIsInvestigator();

  const {
    mutate: cancelTransaction,
    isPending,
    isSuccess,
  } = useCancelTransaction(login);
  const [comment, setComment] = React.useState("");
  const [taxReduction, setTaxReduction] = React.useState<{
    beforeTax: number;
    reductionAmont: number;
    afterTax: number;
  }>({
    beforeTax: 1000,
    reductionAmont: 0,
    afterTax: 0,
  });

  React.useEffect(() => {
    if (isSuccess) {
      setComment("");
    }
  }, [isSuccess]);

  React.useEffect(() => {
    setTaxReduction((prev) => ({
      ...prev,
      afterTax:
        prev.beforeTax - (prev.beforeTax * taxReduction.reductionAmont) / 100,
    }));
  }, [taxReduction.reductionAmont]);

  return (
    <TableRow data-state={row.getIsSelected() && "selected"}>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}

      {!paid && !isInvestigator && (
        <TableCell>
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger disabled={isPending}>
                {isPending ? (
                  <IsLoading />
                ) : (
                  <Trash2 className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                )}
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-xl flex flex-col items-center gap-2">
                    <CircleAlert className="h-24 w-24 text-amber-300" />
                    <h3 className="font-semibold text-2xl">Etes vous sûr ?</h3>
                  </DialogTitle>
                  <DialogDescription>
                    Vous ne pourrez plus récupérer cette collecte après
                    suppression!
                  </DialogDescription>
                </DialogHeader>
                <Textarea
                  className="bg-white"
                  onChange={(e) => setComment(e.target.value)}
                  value={comment}
                  placeholder="Raison de l'annulation"
                />
                <DialogFooter className="w-full !flex !items-center !justify-center">
                  <DialogClose
                    asChild
                    onClick={() => {
                      if (!paid) {
                        if (comment.length === 0) {
                          toast.warning("Veuillez saisir une raison");
                          return;
                        }

                        cancelTransaction({
                          id: (row.original as { id: string }).id,
                          comment,
                        });
                      }
                    }}
                  >
                    <Button>Confirmer</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="destructive">Annuler</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger disabled={isPending}>
                {isPending ? (
                  <IsLoading />
                ) : (
                  <AlignHorizontalDistributeCenter className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                )}
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-xl flex flex-col items-center gap-2">
                    <CircleAlert className="h-24 w-24 text-amber-300" />
                    <h3 className="font-semibold text-2xl">
                      Réduction de taxe
                    </h3>
                  </DialogTitle>
                  <DialogDescription className="text-xs">
                    Une situation particulière ? Dans le besoin d&apos;une
                    réduction de taxe pour une collecte, vous pouvez y appliquer
                    ici la valeur de la réduction.
                  </DialogDescription>
                </DialogHeader>
                <div>
                  <Label>Montant de la réduction (%)</Label>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    className="w-full bg-white"
                    onChange={(e) =>
                      setTaxReduction((prev) => ({
                        ...prev,
                        reductionAmont: Number(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Montant avant taxe</Label>
                    <Input
                      type="number"
                      readOnly
                      className="w-full bg-white"
                      value={taxReduction.beforeTax || 0}
                    />
                  </div>
                  <div>
                    <Label>Montant après taxe</Label>
                    <Input
                      type="number"
                      readOnly
                      className="w-full bg-white"
                      value={taxReduction.afterTax || 0}
                    />
                  </div>
                </div>
                <DialogFooter className="">
                  <DialogClose asChild>
                    <Button>Appliquer</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="destructive">Annuler</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </TableCell>
      )}
    </TableRow>
  );
}
