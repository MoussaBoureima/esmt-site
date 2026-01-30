"use client";

import { FC } from "react";
import { waitingPaymentsColumns } from "~/components/data-tables/payments/payments-column";
import { PaymentsTable } from "~/components/data-tables/payments/payments-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useGetWaitingTransactions } from "~/hooks/queries";

type WaitingPaymentsPageProps = {};

const WaitingPaymentsPage: FC<WaitingPaymentsPageProps> = ({}) => {
  const { data: payments } = useGetWaitingTransactions();

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Paiements en attente" />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {payments ? (
            <PaymentsTable
              columns={waitingPaymentsColumns}
              data={payments.data}
              totalItems={payments.totalItems}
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

export default WaitingPaymentsPage;
