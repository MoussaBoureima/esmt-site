"use client";

import React from "react";
import IsLoading from "~/components/is-loading";
import { useGetAgentWaitingTransactions } from "~/hooks/queries";
import { useAgentWaitingPaymentsColumns } from "./distribution-column";
import { AgentWaitingPaymentsTable } from "./distribution-table";

type AgentWaitingPaymentsTableViewProps = {
  login: string;
};

const AgentWaitingPaymentsTableView: React.FC<
  AgentWaitingPaymentsTableViewProps
> = ({ login }) => {
  const { data: payments } = useGetAgentWaitingTransactions(login);
  const columns = useAgentWaitingPaymentsColumns();
  return (
    <>
      {payments ? (
        <AgentWaitingPaymentsTable
          columns={columns}
          data={payments.data}
          totalItems={payments.totalItems}
        />
      ) : (
        <div className="w-full h-[50dvh] flex items-center justify-center">
          <IsLoading />
        </div>
      )}
    </>
  );
};

export default AgentWaitingPaymentsTableView;
