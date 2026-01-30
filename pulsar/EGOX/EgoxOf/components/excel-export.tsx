"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
import { toast } from "sonner";
import { ExcelExportTypes } from "~/config/types";
import {
  getAgents,
  getBusinesses,
  getBusinessTransactions,
  getCollectorTransactions,
  getTaxes,
} from "~/lib/api/methods";
import { PAGE_SIZE } from "~/lib/app-utils";
import IsLoading from "./is-loading";
import { Button } from "./ui/button";

type ExcelExportProps = {
  type: ExcelExportTypes;
  login?: string;
};

const ExcelExport: React.FC<ExcelExportProps> = ({ type, login }) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const t = useTranslations();

  const handleDownload = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsLoading(true);

    if (type === "businesses") {
      const { data } = await getBusinesses(0, PAGE_SIZE);

      const res = await fetch(`/api/excel/export`, {
        method: "POST",
        body: JSON.stringify({ type, data }),
      });

      if (res.ok) {
        const fileName = res.headers
          .get("Content-Disposition")
          ?.split(";")[1]
          .trim()
          .split("=")[1];

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsLoading(false);
      } else {
        toast.error(t("Actions.exportError"));
        setIsLoading(false);
      }
    }

    if (type === "business-transactions-paid") {
      if (!login) {
        return toast.error(t("Common.serverError"));
      }

      const { data } = await getBusinessTransactions(login, true, 0, PAGE_SIZE);

      const res = await fetch(`/api/excel/export`, {
        method: "POST",
        body: JSON.stringify({ type, data, login }),
      });

      if (res.ok) {
        const fileName = res.headers
          .get("Content-Disposition")
          ?.split(";")[1]
          .trim()
          .split("=")[1];

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsLoading(false);
      } else {
        toast.error(t("Actions.exportError"));
        setIsLoading(false);
      }
    }

    if (type === "business-transactions-waiting") {
      if (!login) {
        return toast.error(t("Common.serverError"));
      }

      const { data } = await getBusinessTransactions(
        login,
        false,
        0,
        PAGE_SIZE
      );

      const res = await fetch(`/api/excel/export`, {
        method: "POST",
        body: JSON.stringify({ type, data, login }),
      });

      if (res.ok) {
        const fileName = res.headers
          .get("Content-Disposition")
          ?.split(";")[1]
          .trim()
          .split("=")[1];

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsLoading(false);
      } else {
        toast.error(t("Actions.exportError"));
        setIsLoading(false);
      }
    }

    if (type === "agent-transactions") {
      if (!login) {
        return toast.error(t("Common.serverError"));
      }

      const { data } = await getCollectorTransactions(login, 0, 0, PAGE_SIZE);

      const res = await fetch(`/api/excel/export`, {
        method: "POST",
        body: JSON.stringify({ type, data, login }),
      });

      if (res.ok) {
        const fileName = res.headers
          .get("Content-Disposition")
          ?.split(";")[1]
          .trim()
          .split("=")[1];

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsLoading(false);
      } else {
        toast.error(t("Actions.exportError"));
        setIsLoading(false);
      }
    }

    if (type === "agents") {
      const { data } = await getTaxes(0, 0, "daily", PAGE_SIZE);

      const res = await fetch(`/api/excel/export`, {
        method: "POST",
        body: JSON.stringify({ type, data }),
      });

      if (res.ok) {
        const fileName = res.headers
          .get("Content-Disposition")
          ?.split(";")[1]
          .trim()
          .split("=")[1];

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsLoading(false);
      } else {
        toast.error(t("Actions.exportError"));
        setIsLoading(false);
      }
    }

    if (type === "taxes") {
      const data = await getAgents();

      const res = await fetch(`/api/excel/export`, {
        method: "POST",
        body: JSON.stringify({ type, data }),
      });

      if (res.ok) {
        const fileName = res.headers
          .get("Content-Disposition")
          ?.split(";")[1]
          .trim()
          .split("=")[1];

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsLoading(false);
      } else {
        toast.error(t("Actions.exportError"));
        setIsLoading(false);
      }
    }
  };

  return (
    <Button
      disabled={isLoading}
      className="text-white space-x-2 w-fit rounded-sm"
      onClick={handleDownload}
    >
      {isLoading ? (
        <IsLoading className="text-white size-4" />
      ) : (
        <>
          <Download className="w-4 h-4" />
          <span>{t("Actions.downloadExcel")}</span>
        </>
      )}
    </Button>
  );
};

export default ExcelExport;
