"use client";

import { LucideIcon } from "lucide-react";
import React from "react";
import { Link, usePathname } from "~/lib/navigation";
import { cn } from "~/lib/utils";

type SidebarItemProps = {
  icon: LucideIcon;
  label: string;
  href: string;
};

const SidebarItem: React.FC<SidebarItemProps> = ({
  href,
  icon: Icon,
  label,
}) => {
  const pathname = usePathname();
  const isActive =
    href === "/dashboard" ? pathname === href : pathname.startsWith(href); // Active for sub-routes of the given href

  return (
    <Link
      href={`${href}`}
      className={cn(
        "flex items-center gap-4 p-2 mx-4 hover:text-primary hover:bg-background rounded-full duration-200 transition",
        {
          "text-primary bg-background rounded-full": isActive,
        }
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </Link>
  );
};

export default SidebarItem;
