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
import { CircleAlert, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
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
import { Textarea } from "~/components/ui/textarea";
import { TransactionRecord } from "~/config/types";
import { useIsInvestigator } from "~/hooks/common";
import { useCancelSimpleTransaction } from "~/hooks/mutations";
import api from "~/lib/api/config";
import { COLLECT_TYPES } from "~/lib/app-utils";
import { DataTableToolbar } from "../data-table-toolbar";

interface LastTaxesTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems: number;
}

export function LastTaxesTable<TData, TValue>({
  columns,
  data: initialData,
  totalItems: initialTotalItems,
}: // totalItems,
  LastTaxesTableProps<TData, TValue>) {
  const [openDelete, setOpenDelete] = React.useState(false);
  const [clicked, setClicked] = React.useState<string>("");
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [data, setData] = React.useState(initialData);
  const [totalItems, setTotalItems] = React.useState(initialTotalItems);
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const t = useTranslations();

  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebounce(search, 500);

  // const [payload, setPayload] = useAtom(taxesPayload);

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
        pageSize: 20,
        // pageSize: 20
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
      const res = await api.get<TransactionRecord[]>(
        `/transactions/locality/status/search?args=${debouncedSearch}&page=0&size=10&sort=creationDate,desc&status=PAYED`
      );

      if (res.data) {
        setData(res.data as TData[]);
        // setTotalItems(res.data.length);
      }
    };

    search();
  }, [debouncedSearch]);

  return (
    <div>
      <div className="flex w-full flex-col gap-2 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Toolbar */}
          <DataTableToolbar
            table={table}
            statuses={COLLECT_TYPES}
            type="taxes"
          />

          {/* Search */}
          <Input
            placeholder={t("Common.searchPlaceholder")}
            onChange={handleSearch}
          />

          {/* Download Excel */}
          <ExcelExport type="taxes" />
        </div>

        {table.getFilteredSelectedRowModel().rows.length > 0 && (
          <Dialog open={openDelete} onOpenChange={setOpenDelete}>
            <DialogTrigger asChild>
              <Button
                onClick={() => setOpenDelete(true)}
                className="w-fit"
                variant="destructive"
              >
                {t("Actions.delete")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("Actions.areYouSure")}</DialogTitle>
                <DialogDescription>
                  {t("Actions.cannotUndoAction")}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>{t("Forms.cancel")}</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant={"destructive"}>{t("Forms.confirm")}</Button>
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
                <TableHead>{t("Actions.actions")}</TableHead>
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="w-full text-center">
            {table.getRowModel().rows.length ? (
              table
                .getRowModel()
                .rows.map((row) => <LastTaxesRow key={row.id} row={row} />)
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-24 text-center"
                >
                  {t("Common.noResults")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* <DataTablePagination
        table={table}
        totalItems={Math.ceil(totalItems / 20)}
      /> */}
    </div>
  );
}

function LastTaxesRow<TData>({ row }: { row: Row<TData> }) {
  const {
    mutate: cancelTransaction,
    isPending,
    isSuccess,
  } = useCancelSimpleTransaction();
  const [comment, setComment] = React.useState("");
  const isInvestigator = useIsInvestigator();
  const t = useTranslations();

  React.useEffect(() => {
    if (isSuccess) {
      setComment("");
    }
  }, [isSuccess, row]);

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
                    <h3 className="font-semibold text-2xl">
                      {t("Actions.areYouSure")}
                    </h3>
                  </DialogTitle>
                  <DialogDescription>
                    {t("Actions.cannotRecoverCollection")}
                  </DialogDescription>
                </DialogHeader>
                <Textarea
                  className="bg-white"
                  onChange={(e) => setComment(e.target.value)}
                  value={comment}
                  placeholder={t("Actions.cancellationReason")}
                />
                <DialogFooter className="w-full !flex !items-center !justify-center">
                  <DialogClose
                    asChild
                    onClick={() =>
                      cancelTransaction({
                        id: (row.original as { id: string }).id,
                        comment,
                      })
                    }
                  >
                    <Button>{t("Forms.confirm")}</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="destructive">{t("Forms.cancel")}</Button>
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
