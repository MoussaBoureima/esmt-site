"use client";

import { PlusCircle } from "lucide-react";
import { FC, useState } from "react";
import { agentsColumns } from "~/components/data-tables/agents/agents-column";
import { AgentsTable } from "~/components/data-tables/agents/agents-table";
import NewAgentForm from "~/components/forms/new-agent-form";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { useAgents } from "~/hooks/queries";

type AgentsPageProps = {};

const AgentsPage: FC<AgentsPageProps> = ({}) => {
  const { data: agents } = useAgents();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Liste des clients" />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="text-white space-x-2 w-fit rounded-sm">
                <PlusCircle className="w-4 h-4" />
                <span>Ajouter un intervenant</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Création d&apos;un nouvel intervenant</DialogTitle>
              </DialogHeader>
              <NewAgentForm setOpen={setOpen} />
            </DialogContent>
          </Dialog>
          {agents ? (
            <AgentsTable columns={agentsColumns} data={agents} />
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

export default AgentsPage;
