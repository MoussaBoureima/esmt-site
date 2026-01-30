"use client";

import { useAtomValue } from "jotai";
import { useTranslations } from "next-intl";
import React from "react";
import { useGetLocality } from "~/hooks/queries";
import { agentRoles } from "~/lib/app-utils";
import { userAtom } from "~/lib/atoms";

type UserInfoBannerProps = {};

const UserInfoBanner: React.FC<UserInfoBannerProps> = ({ }) => {
  const user = useAtomValue(userAtom);
  const { data: locality } = useGetLocality();
  const t = useTranslations();

  const roleKeyMap: Record<string, string> = {
    "ROLE_ADMIN_MAYOR": "mayor",
    "ROLE_INVESTIGATOR": "investigator",
    "ROLE_CONTROLLER": "controller",
    "ROLE_COLLECTOR": "collector",
    "ROLE_ADMIN": "admin",
    "ROLE_PREFECT": "prefect",
    "ROLE_MAYOR": "mayor"
  };

  const roleKey = user?.roleName ? roleKeyMap[user?.roleName] : null;

  return (
    <div className="flex items-center gap-4">
      <p className="text-sm text-white">{locality?.name}</p>

      <p className="text-sm text-white">
        {t("UserMenu.connectedAs")}:{" "}
        {roleKey ? t(`Roles.${roleKey}`) : user?.roleName}
      </p>
    </div>
  );
};

export default UserInfoBanner;
