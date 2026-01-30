"use client";

import { Menu } from "lucide-react";
import { Link, usePathname } from "~/lib/navigation";
import React from "react";
import { useIsMobile } from "~/hooks/use-mobile";
import { sidebarLinks } from "~/lib/app-utils";
import { cn } from "~/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "./ui/sheet";

type MobileMenuProps = {};

const MobileMenu: React.FC<MobileMenuProps> = ({ }) => {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const isMobile = useIsMobile();

  if (!isMobile) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Menu className="lg:hidden h-6 text-white w-6" />
      </SheetTrigger>
      <SheetContent side={"left"} className="w-full flex flex-col gap-4">
        <SheetHeader className="w-full">
          <Link
            href={"/dashboard"}
            className="font-bold text-2xl text-center w-full bg-gradient-to-l to-primary/90 text-white from-indigo-400 p-3"
          >
            EGOX
          </Link>
        </SheetHeader>
        <aside className="lg:hidden min-h-screen w-fit flex flex-col gap-4">
          {sidebarLinks.map((link) => (
            <Link
              onClick={() => setOpen(false)}
              href={link.href}
              key={link.name}
              className={cn(
                "flex items-center text-black gap-4 p-2 hover:text-primary duration-200 transition",
                {
                  "text-primary": pathname === link.href,
                }
              )}
            >
              <link.icon className="h-4 w-4" />
              <span>{link.name}</span>
            </Link>
          ))}
        </aside>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
