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
import { FileDown } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { Button, buttonVariants } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import { QRCode } from "~/config/types";
import { LegacyDataTablePagination } from "../legacy-data-table-pagination";

interface QRCodesTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalItems: number;
  locality: string;
}

export function QRCodesTable<TData, TValue>({
  columns,
  data: initialData,
  totalItems: initialTotalItems,
  locality,
}: QRCodesTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [genPayload, setGenPayload] = React.useState({
    locality: locality,
    number: 20,
  });

  const table = useReactTable({
    data: initialData,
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

  const downloadAllCodes = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const tId = toast.loading("Génération des QR codes");
    setLoading(true);

    const payload = {
      locality: genPayload.locality || "KM",
      data: initialData,
    };

    const res = await fetch("/api/pdf/qrcodes/all", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      toast.dismiss(tId);
      toast.error("Une erreur est survenue lors de la génération des QR codes");
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    setLoading(false);

    toast.dismiss(tId);
    toast.success("QR codes générés avec succès");
    window.open(url, "_blank");
    URL.revokeObjectURL(url);
  };

  const downloadSingleCode = async (
    e: React.MouseEvent<HTMLButtonElement>,
    data: QRCode
  ) => {
    e.preventDefault();

    const tId = toast.loading("Génération du QR code");

    setLoading(true);
    const payload = {
      locality: genPayload.locality || "KM",
      data,
    };

    const res = await fetch("/api/pdf/qrcodes/single", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      toast.dismiss(tId);
      toast.error("Une erreur est survenue lors de la génération des QR codes");
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    setLoading(false);

    toast.dismiss(tId);
    toast.success("QR code généré avec succès");
    window.open(url, "_blank");
    URL.revokeObjectURL(url);
  };

  const generateQrCodes = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const tId = toast.loading("Génération des QR codes");
    setLoading(true);

    const payload = {
      locality: genPayload.locality || "KM",
      number: genPayload.number,
    };

    const res = await fetch("/api/pdf/qrcodes", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      toast.dismiss(tId);
      toast.error("Une erreur est survenue lors de la génération des QR codes");
      setOpen(false);
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    setLoading(false);

    toast.dismiss(tId);
    toast.success("QR codes générés avec succès");
    setOpen(false);
    window.open(url, "_blank");
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex w-full flex-col gap-2 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button disabled={loading}>Générer QR code</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Générer QR code</DialogTitle>
                <DialogDescription>
                  Générer des codes QR pour permettre d&apos;enregistrer les
                  acteurs économiques
                </DialogDescription>
                <div className="flex flex-col gap-4"></div>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <Input
                  className="bg-white"
                  disabled
                  value={genPayload.locality}
                  placeholder="Localité"
                />
                <Input
                  className="bg-white"
                  type="number"
                  min={20}
                  value={genPayload.number}
                  placeholder="Nombre de QR codes"
                  onChange={(e) =>
                    setGenPayload({
                      ...genPayload,
                      number: Number(e.target.value),
                    })
                  }
                />
                <Button disabled={loading} onClick={generateQrCodes}>
                  Générer
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            className={buttonVariants()}
            onClick={downloadAllCodes}
            disabled={loading}
          >
            Télécharger tous les codes
          </Button>

          <Input
            placeholder="Rechercher..."
            value={
              (table.getColumn("firstName")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("firstName")?.setFilterValue(event.target.value)
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
        </div>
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
                    <div className="flex gap-2">
                      <Button
                        onClick={(e) =>
                          downloadSingleCode(e, row.original as QRCode)
                        }
                        disabled={loading}
                        variant={"none"}
                      >
                        <FileDown className="h-8 w-8 cursor-pointer rounded-md border border-primary p-2 text-text hover:bg-primary hover:text-white transition duration-150" />
                      </Button>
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
