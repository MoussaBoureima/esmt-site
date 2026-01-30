"use client";

import { usePathname } from "~/lib/navigation";
import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";

type TopBreadcrumbProps = { page: string };

const TopBreadcrumb: React.FC<TopBreadcrumbProps> = ({ page }) => {
  const pathname = usePathname();

  return (
    // <div className="w-full bg-zinc-100 p-4 border-b sticky top-14 z-50 border-zinc-300 flex items-center justify-between">
    <div className="w-full bg-zinc-100 p-4 border-b border-zinc-300 flex items-center justify-between">
      {!pathname.includes("/news") && <p className="line-clamp-1">{page}</p>}
      <div className="flex items-center gap-2 justify-between">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Egox</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="">{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
};

export default TopBreadcrumb;
