"use client";

import { useTranslations } from "next-intl";
import { FC } from "react";
import { useWaitingPaymentsColumns } from "~/components/data-tables/payments/payments-column";
import { PaymentsTable } from "~/components/data-tables/payments/payments-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useGetWaitingTransactions } from "~/hooks/queries";

type WaitingPaymentsPageProps = {};

const WaitingPaymentsPage: FC<WaitingPaymentsPageProps> = ({ }) => {
  const { data: payments } = useGetWaitingTransactions();
  const t = useTranslations();
  const waitingPaymentsColumns = useWaitingPaymentsColumns();

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page={t("Pages.waitingPayments")} />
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
