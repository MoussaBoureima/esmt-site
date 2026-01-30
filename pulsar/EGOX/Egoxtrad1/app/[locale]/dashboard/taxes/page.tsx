"use client";

import { FC } from "react";
import { taxesColumns } from "~/components/data-tables/taxes/taxes-column";
import { TaxesTable } from "~/components/data-tables/taxes/taxes-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useTaxes } from "~/hooks/queries";

type TaxesPageProps = {};

const TaxesPage: FC<TaxesPageProps> = ({}) => {
  const { data: taxes } = useTaxes();

  // console.log("taxes", taxes && taxes[0]);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Liste des dernières collectes" />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {taxes ? (
            <TaxesTable
              columns={taxesColumns}
              data={taxes.data}
              totalItems={taxes.totalItems}
            />
          ) : (
            <div className="w-full h-[50dvh] flex items-center justify-center">
              <IsLoading />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaxesPage;
