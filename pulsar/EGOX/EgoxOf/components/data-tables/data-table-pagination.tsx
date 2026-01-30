import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";

import { Table } from "@tanstack/react-table";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  totalItems: number;
  pageAtom: any; // Generic atom for Jotai state
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
}

function isPageObject(page: unknown): page is { page: number } {
  return (
    typeof page === "object" &&
    page !== null &&
    "page" in page &&
    typeof (page as any).page === "number"
  );
}

export function DataTablePagination<TData>({
  table,
  totalItems,
  pageAtom,
  setPageSize,
}: DataTablePaginationProps<TData>) {
  const [page, setPage] = useAtom(pageAtom);
  const t = useTranslations("Pagination");

  const getCurrentPage = () => {
    if (typeof page === "number") {
      return page;
    }

    if (isPageObject(page)) {
      return page.page;
    }

    throw new Error("Invalid page object");
  };

  const updatePage = (newPage: number) => {
    if (typeof page === "number") {
      setPage(newPage);
    } else if (isPageObject(page)) {
      setPage({ ...page, page: newPage });
    } else {
      throw new Error("Invalid page object");
    }
  };

  const currentPage = getCurrentPage();

  useEffect(() => {
    if (currentPage > totalItems - 1) {
      table.setPageIndex(totalItems - 1);
      updatePage(totalItems - 1);
    }
  }, [table, totalItems, currentPage, page]);

  return (
    <div className="flex flex-col gap-2 px-2 py-4 md:flex-row md:items-end md:justify-between">
      <div className="flex items-center space-x-2">
        <p className="text-sm font-medium">{t("rowsPerPage")}</p>
        <Select
          value={`${table.getState().pagination.pageSize}`}
          onValueChange={(value) => {
            setPageSize(Number(value)); // Update pageSize state
            table.setPageSize(Number(value)); // Sync table pageSize with select dropdown
          }}
        >
          <SelectTrigger className="h-8 w-[70px]">
            <SelectValue
              placeholder={table.getState().pagination.pageSize.toString()}
            />
          </SelectTrigger>
          <SelectContent side="top">
            {[5, 10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          {t("pageOf", { current: totalItems > 0 ? currentPage + 1 : 0, total: totalItems })}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => {
              table.setPageIndex(0);
              updatePage(0);
            }}
            disabled={currentPage === 0 || totalItems === 0}
          >
            <span className="sr-only">{t("firstPage")}</span>
            <ChevronsLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => {
              table.previousPage();
              updatePage(currentPage - 1);
            }}
            disabled={currentPage === 0 || totalItems === 0}
          >
            <span className="sr-only">{t("previousPage")}</span>
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => {
              table.nextPage();
              updatePage(currentPage + 1);
            }}
            disabled={currentPage === totalItems - 1 || totalItems === 0}
          >
            <span className="sr-only">{t("nextPage")}</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => {
              table.setPageIndex(totalItems - 1);
              updatePage(totalItems - 1);
            }}
            disabled={currentPage === totalItems - 1 || totalItems === 0}
          >
            <span className="sr-only">{t("lastPage")}</span>
            <ChevronsRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
