"use client";

import { FC, useEffect, useState } from "react";
import AgentAssignments from "~/components/agent-assignments";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { USER, UserExtra } from "~/config/types";
import { useGetActiveAgents } from "~/hooks/queries";
import { useTranslations } from "next-intl";

type AgentsDistributionPageProps = {};

const AgentsDistributionPage: FC<AgentsDistributionPageProps> = ({ }) => {
  const { data: agents } = useGetActiveAgents();
  const t = useTranslations();

  const [agent, setAgent] = useState<UserExtra | null>(null);

  useEffect(() => {
    if (agents) {
      setAgent(agents[0]);
    }
  }, [agents]);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page={t("Pages.agentDistribution")} />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          {agents ? (
            <Tabs defaultValue={agents[0].user.login} className="w-full">
              <div className="overflow-x-auto">
                <TabsList className="inline-flex space-x-2 w-max">
                  {agents.map((agent) => (
                    <TabsTrigger
                      value={agent.user.login}
                      key={agent.user.login}
                      onClick={() => setAgent(agent)}
                    >
                      {agent.user.firstName} {agent.user.lastName}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {agent && <AgentAssignments agent={agent} />}
            </Tabs>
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

export default AgentsDistributionPage;
