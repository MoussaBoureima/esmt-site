"use client";

import React from "react";
import IsLoading from "~/components/is-loading";
import { useGetAgentWaitingTransactions } from "~/hooks/queries";
import { agentWaitingPaymentsColumns } from "./distribution-column";
import { AgentWaitingPaymentsTable } from "./distribution-table";

type AgentWaitingPaymentsTableViewProps = {
  login: string;
};

const AgentWaitingPaymentsTableView: React.FC<
  AgentWaitingPaymentsTableViewProps
> = ({ login }) => {
  const { data: payments } = useGetAgentWaitingTransactions(login);
  return (
    <>
      {payments ? (
        <AgentWaitingPaymentsTable
          columns={agentWaitingPaymentsColumns}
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
