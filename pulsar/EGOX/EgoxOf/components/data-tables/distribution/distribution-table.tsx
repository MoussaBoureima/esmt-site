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

import { CalendarIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";
import { DialogTitle, DialogTrigger } from "@radix-ui/react-dialog";
import { useDebounce } from "@uidotdev/usehooks";
import { differenceInCalendarDays, format } from "date-fns";
import { enUS, fr, pt } from "date-fns/locale";
import { useAtom } from "jotai";
import { CircleAlert, Eye, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";
import IsLoading from "~/components/is-loading";
import { Button, buttonVariants } from "~/components/ui/button";
import { Calendar } from "~/components/ui/calendar";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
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
import { useCancelSimpleTransaction } from "~/hooks/mutations";
import api from "~/lib/api/config";
import {
  dateAtom,
  monthlyDelayAtom,
  waitingCollectorPayload,
} from "~/lib/atoms";
import { afterMatcher, cn, getPastMonths } from "~/lib/utils";
import { DataTablePagination } from "../data-table-pagination";

interface AgentWaitingPaymentsTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems: number;
}

export function AgentWaitingPaymentsTable<TData, TValue>({
  columns,
  data: initialData,
  totalItems: initialTotalItems,
}: AgentWaitingPaymentsTableProps<TData, TValue>) {
  const [openDelete, setOpenDelete] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [data, setData] = React.useState(initialData);
  const [totalItems, setTotalItems] = React.useState(initialTotalItems);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const t = useTranslations();
  const locale = useLocale();
  const dateFnsLocale = locale === "fr" ? fr : locale === "pt" ? pt : enUS;

  const [date, setDate] = useAtom(dateAtom);
  const [monthlyDelay, setMonthlyDelay] = useAtom(monthlyDelayAtom);
  const [payload, setPayload] = useAtom(waitingCollectorPayload);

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

  React.useEffect(() => {
    // Update data and totalItems when query data changes
    if (initialData) {
      setData(initialData);
      setTotalItems(initialTotalItems);
    }
  }, [initialData]);

  React.useEffect(() => {
    const dayDiff = differenceInCalendarDays(new Date(), date);

    if (dayDiff === 0 && monthlyDelay === 0) {
      setPayload({
        delay: 0,
        type: "daily",
        page: payload.page,
      });
      return;
    }

    if (dayDiff > 0) {
      setPayload({
        delay: dayDiff,
        type: "daily",
        page: payload.page,
      });
      return;
    }

    if (monthlyDelay > 0) {
      setPayload({
        delay: monthlyDelay,
        type: "monthly",
        page: payload.page,
      });
      return;
    }
  }, [date, monthlyDelay, payload.page]);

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
        `/transactions/locality/status/search?args=${debouncedSearch}&page=0&size=10&sort=creationDate,desc&status=WAITING`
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
      <div className="flex w-full flex-col gap-2 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex items-center gap-2">
            {/* Select - day */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? (
                    format(date, "PPP", { locale: dateFnsLocale })
                  ) : (
                    <span>{t("Charts.today")}</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(date) => {
                    if (date) {
                      setDate(date);
                      setPayload((prev) => ({
                        ...prev,
                        page: 0,
                      }));
                    }
                  }}
                  disabled={[afterMatcher]}
                  defaultMonth={date}
                  // month={date}
                  // disableNavigation
                  // locale={fr} // Removed to use default logic from component
                  showOutsideDays={false}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {/* Select month */}
            <Select
              defaultValue={String(monthlyDelay)}
              onValueChange={(val) => {
                setDate(new Date());
                setMonthlyDelay(Number(val));

                if (val === "0") {
                  setPayload({
                    delay: 0,
                    type: "monthly",
                    page: payload.page,
                  });
                }

                setPayload((prev) => ({
                  ...prev,
                  page: 0,
                }));
              }}
            >
              <SelectTrigger
                className={buttonVariants({
                  variant: "outline",
                })}
              >
                <SelectValue placeholder={t("Distribution.currentMonth")} />
                <ChevronUpDownIcon className="size-4 ml-2" />
              </SelectTrigger>
              <SelectContent>
                {getPastMonths().map((month, index) => (
                  <SelectItem key={index} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Toolbar */}
          {/* <DataTableToolbar
            table={table}
            statuses={COLLECT_TYPES}
            type="taxes"
          /> */}

          {/* Search */}
          <Input
            placeholder={t("Common.searchPlaceholder")}
            onChange={handleSearch}
          />

          {/* Download Excel */}
          {/* <ExcelExport type="taxes" /> */}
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
                .rows.map((row) => (
                  <AgentWaitingPaymentsRow key={row.id} row={row} />
                ))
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

      <DataTablePagination
        table={table}
        totalItems={Math.ceil(totalItems / pageSize)}
        pageAtom={waitingCollectorPayload}
        setPageSize={setPageSize}
      />
    </div>
  );
}

function AgentWaitingPaymentsRow<TData>({ row }: { row: Row<TData> }) {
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
        <div className="flex gap-2">
          <Link
            href={`/dashboard/businesses/${(row.original as { businessExternalId: string })
                .businessExternalId
              }`}
            className="flex gap-2"
          >
            <Eye className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
          </Link>

          {!isInvestigator && (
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
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
