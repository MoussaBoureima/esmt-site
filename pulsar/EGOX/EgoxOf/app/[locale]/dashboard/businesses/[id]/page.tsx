"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "~/lib/navigation";
import React from "react";
import { businessesDetailsColumns } from "~/components/data-tables/businesses/details/details-column";
import { businessesDetailsUnpaidColumns } from "~/components/data-tables/businesses/details/details-column-unpaid";
import { BusinessesDetailsTable } from "~/components/data-tables/businesses/details/details-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { useGetBusiness, useGetBusinessTransactions } from "~/hooks/queries";

type DetailsPageProps = {
  params: {
    id: string;
  };
};

const DetailsPage: React.FC<DetailsPageProps> = ({ params }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: business } = useGetBusiness(params.id);

  React.useEffect(() => {
    if (!searchParams.get("tab") || searchParams.get("tab") === "") {
      router.push(`/dashboard/businesses/${params.id}?tab=paidTransactions`);
    }

    if (searchParams.get("tab") === "waitingTransactions") {
      router.push(`/dashboard/businesses/${params.id}?tab=waitingTransactions`);
    }

    if (searchParams.get("tab") === "paidTransactions") {
      router.push(`/dashboard/businesses/${params.id}?tab=paidTransactions`);
    }
  }, [searchParams]);

  if (!business)
    return (
      <div className="w-full h-[50dvh] flex items-center justify-center">
        <IsLoading />
      </div>
    );

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Liste des dernières collectes" />
      <div className="flex flex-col gap-4 p-8">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-medium">
            Acteur: {business?.firstName} {business?.lastName}
          </p>
          <p className="text-lg font-medium">Numéro: {business?.phoneNumber}</p>
        </div>
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          <Tabs defaultValue={searchParams.get("tab") || "paidTransactions"}>
            <TabsList>
              <TabsTrigger
                value="paidTransactions"
                onClick={() => {
                  router.push(
                    `/dashboard/businesses/${params.id}?tab=paidTransactions`
                  );
                }}
              >
                Payé
              </TabsTrigger>
              <TabsTrigger
                value="waitingTransactions"
                onClick={() => {
                  router.push(
                    `/dashboard/businesses/${params.id}?tab=waitingTransactions`
                  );
                }}
              >
                En attente
              </TabsTrigger>
            </TabsList>
            <TabsContent value="paidTransactions">
              <PaidTab phoneNumber={business.phoneNumber} />
            </TabsContent>
            <TabsContent value="waitingTransactions">
              <WaitingTab phoneNumber={business.phoneNumber} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;

type PaidTabProps = {
  phoneNumber: string;
};

const PaidTab: React.FC<PaidTabProps> = ({ phoneNumber }) => {
  const { data: transactions } = useGetBusinessTransactions(phoneNumber, true);

  return (
    <div className="w-full">
      {transactions ? (
        <BusinessesDetailsTable
          columns={businessesDetailsColumns}
          data={transactions.data}
          totalItems={transactions.totalItems}
          login={phoneNumber}
          paid
        />
      ) : (
        <div className="w-full h-[50dvh] flex items-center justify-center">
          <IsLoading />
        </div>
      )}
    </div>
  );
};

type WaitingTabProps = {
  phoneNumber: string;
};

const WaitingTab: React.FC<WaitingTabProps> = ({ phoneNumber }) => {
  const { data: transactions, isLoading } = useGetBusinessTransactions(
    phoneNumber,
    false
  );

  return (
    <div className="w-full">
      {transactions ? (
        <BusinessesDetailsTable
          columns={businessesDetailsUnpaidColumns}
          data={transactions.data}
          totalItems={transactions.totalItems}
          login={phoneNumber}
          paid={false}
        />
      ) : (
        <div className="w-full h-[50dvh] flex items-center justify-center">
          <IsLoading />
        </div>
      )}
    </div>
  );
};
