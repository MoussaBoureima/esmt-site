"use client";

import { useTranslations } from "next-intl";
import React from "react";
import { useLastTaxes } from "~/hooks/queries";
import { useLastTaxesColumns } from "./last-taxes-column";
import { LastTaxesTable } from "./last-taxes-table";

type LastTaxesProps = {};

const LastTaxes: React.FC<LastTaxesProps> = ({ }) => {
  const { data: taxes } = useLastTaxes();
  const t = useTranslations();
  const columns = useLastTaxesColumns();

  if (!taxes) {
    return <div>{t("Common.noResults")}</div>;
  }

  return (
    <LastTaxesTable columns={columns} data={taxes} totalItems={20} />
  );
};

export default LastTaxes;
