"use client";

import { useTranslations } from "next-intl";
import { FC } from "react";
import { useBusinessesColumns } from "~/components/data-tables/businesses/businesses-column";
import { BusinessesTable } from "~/components/data-tables/businesses/businesses-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useBusinesses } from "~/hooks/queries";

type BusinessesPageProps = {};

const BusinessesPage: FC<BusinessesPageProps> = ({ }) => {
  const { data: businesses } = useBusinesses();
  const columns = useBusinessesColumns();
  const t = useTranslations();

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page={t("Pages.economicActors")} />
      <div className="flex-1 overflow-auto p-8">
        <div className="w-full h-fit bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {businesses ? (
            <BusinessesTable
              columns={columns}
              data={businesses.data}
              totalItems={businesses.totalItems}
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

export default BusinessesPage;
