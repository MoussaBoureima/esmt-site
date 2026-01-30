"use client";

import { useTranslations } from "next-intl";
import React from "react";
import { UserExtra } from "~/config/types";
import { useToggleAgentAssignment } from "~/hooks/mutations";
import AgentWaitingPaymentsTableView from "./data-tables/distribution/agent-waiting-payments-table-view";
import IsLoading from "./is-loading";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { TabsContent } from "./ui/tabs";

type AgentAssignmentsProps = {
  agent: UserExtra;
};

// quand isAgentLocked = false afficher button libérer quand true afficher button Ré-affecter

const AgentAssignments: React.FC<AgentAssignmentsProps> = ({ agent }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const t = useTranslations();

  const { mutate: toggleAgentAssignment, isPending } =
    useToggleAgentAssignment();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (agent.isAgentLocked) {
      toggleAgentAssignment({ id: agent.user.login, lock: false });
    } else {
      toggleAgentAssignment({ id: agent.user.login, lock: true });
    }

    setIsOpen(false);
  };

  return (
    <TabsContent className="w-full mt-4" value={agent.user.login}>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          {!agent.isAgentLocked ? (
            <Button disabled={isPending} variant="destructive">
              {isPending ? (
                <IsLoading className="text-white size-4" />
              ) : (
                t("Actions.releaseAgent")
              )}
            </Button>
          ) : (
            <Button disabled={isPending}>
              {isPending ? (
                <IsLoading className="text-white size-4" />
              ) : (
                t("Actions.reassignAgent")
              )}
            </Button>
          )}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {!agent.isAgentLocked
                ? t("Actions.aboutToRelease")
                : t("Actions.aboutToReassign")}{" "}
              {agent.user.lastName}
            </DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button disabled={isPending} onClick={handleClick}>
                {t("Forms.confirm")}
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button disabled={isPending} variant="secondary">
                {t("Forms.cancel")}
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="mt-4">
        <AgentWaitingPaymentsTableView login={agent.user.login} />
      </div>
    </TabsContent>
  );
};

export default AgentAssignments;
