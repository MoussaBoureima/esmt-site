"use client";

import { useAtomValue } from "jotai";
import React from "react";
import { useGetLocality } from "~/hooks/queries";
import { agentRoles } from "~/lib/app-utils";
import { userAtom } from "~/lib/atoms";

type UserInfoBannerProps = {};

const UserInfoBanner: React.FC<UserInfoBannerProps> = ({}) => {
  const user = useAtomValue(userAtom);
  const { data: locality } = useGetLocality();

  return (
    <div className="flex items-center gap-4">
      <p className="text-sm text-white">{locality?.name}</p>

      <p className="text-sm text-white">
        Connecté en tant que:{" "}
        {agentRoles.find((r) => r.value === user?.roleName)?.label}
      </p>
    </div>
  );
};

export default UserInfoBanner;
