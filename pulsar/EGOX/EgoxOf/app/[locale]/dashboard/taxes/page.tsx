"use client";

import { useTranslations } from "next-intl";
import { FC } from "react";
import { useTaxesColumns } from "~/components/data-tables/taxes/taxes-column";
import { TaxesTable } from "~/components/data-tables/taxes/taxes-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useTaxes } from "~/hooks/queries";

type TaxesPageProps = {};

const TaxesPage: FC<TaxesPageProps> = ({ }) => {
  const { data: taxes } = useTaxes();
  const t = useTranslations();
  const columns = useTaxesColumns();

  // console.log("taxes", taxes && taxes[0]);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page={t("Pages.latestCollections")} />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {taxes ? (
            <TaxesTable
              columns={columns}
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
