"use client";

import { format } from "date-fns";
import { useAtomValue } from "jotai";
import { useTranslations } from "next-intl";
import { FC } from "react";
import { footerLinks, sidebarLinks } from "~/lib/app-utils";
import { userAtom } from "~/lib/atoms";
import { Link } from "~/lib/navigation";
import Navbar from "./navbar";
import SidebarItem from "./sidebar-item";

type SidebarProps = {
  children: React.ReactNode;
};

const Sidebar: FC<SidebarProps> = ({ children }) => {
  const user = useAtomValue(userAtom);
  const t = useTranslations("Sidebar");

  return (
    <div className="flex">
      <aside className="hidden sticky top-0 h-screen w-fit bg-white lg:flex flex-col gap-4">
        <Link
          href={"/dashboard"}
          className="font-bold text-2xl text-center w-full bg-gradient-to-l to-primary/90 text-white from-indigo-400 p-3"
        >
          EGOX
        </Link>
        <div className="flex flex-col gap-4">
          {sidebarLinks.map((link, index) => {
            if (user && link.unAuth?.includes(user.roleName)) {
              return null;
            }

            return (
              <SidebarItem
                href={link.href}
                icon={link.icon}
                label={t(link.name)}
                key={index}
              />
            );
          })}
        </div>
      </aside>
      <main className="flex-1 relative w-full grid min-h-[100dvh] grid-rows-[auto_1fr_auto]">
        <Navbar />
        {children}
        <footer className="px-8 py-4 bg-zinc-200 flex items-center justify-between">
          <p className="text-zinc-500">
            {format(new Date(), "yyyy")} &copy; Egox
          </p>
          <div className="flex items-center gap-4 text-zinc-500">
            {footerLinks.map((link) => (
              <Link href={link.href} key={link.name}>
                {t(link.name)}
              </Link>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Sidebar;
