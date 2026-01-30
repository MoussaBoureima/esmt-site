"use client";

import React from "react";
import { useLastTaxes } from "~/hooks/queries";
import { lastTaxesColumns } from "./last-taxes-column";
import { LastTaxesTable } from "./last-taxes-table";

type LastTaxesProps = {};

const LastTaxes: React.FC<LastTaxesProps> = ({}) => {
  const { data: taxes } = useLastTaxes();

  if (!taxes) {
    return <div>Aucun résultat.</div>;
  }

  return (
    <LastTaxesTable columns={lastTaxesColumns} data={taxes} totalItems={20} />
  );
};

export default LastTaxes;
