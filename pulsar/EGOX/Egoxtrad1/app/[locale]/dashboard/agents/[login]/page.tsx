"use client";

import React from "react";
import { agentsDetailsColumns } from "~/components/data-tables/agents/details/details-column";
import { AgentsDetailsTable } from "~/components/data-tables/agents/details/details-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useGetAgent, useGetCollectorTransactions } from "~/hooks/queries";

type AgentTransactionPageProps = {
  params: {
    login: string;
  };
};

const AgentTransactionPage: React.FC<AgentTransactionPageProps> = ({
  params,
}) => {
  const { data: agent } = useGetAgent(params.login);
  const { data: transactions } = useGetCollectorTransactions(params.login);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Liste des dernières collectes" />
      <div className="flex flex-col gap-4 p-8">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-medium">
            Agent collecteur: {agent?.firstName} {agent?.lastName}
          </p>
          <p className="text-lg font-medium">Numéro: {agent?.login}</p>
        </div>
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {transactions ? (
            <AgentsDetailsTable
              columns={agentsDetailsColumns}
              data={transactions.data}
              totalItems={transactions.totalItems}
              login={params.login}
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

export default AgentTransactionPage;
