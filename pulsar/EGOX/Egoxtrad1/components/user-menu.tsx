"use client";

import { useAtom } from "jotai";
import Cookies from "js-cookie";
import { ChevronDown, LogOut } from "lucide-react";
import { Link, useRouter } from "~/lib/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { userAtom } from "~/lib/atoms";
import UserAvatar from "./user-avatar";

type UserMenuProps = {};

const UserMenu: React.FC<UserMenuProps> = ({ }) => {
  const router = useRouter();

  const [user, setUser] = useAtom(userAtom);

  const logoutUser = () => {
    Cookies.remove("user");
    Cookies.remove("id_token");
    setUser(null);

    window.location.href = "/";
  };

  if (!user) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className="flex items-center gap-2">
          <UserAvatar
            name={`${user.firstName} ${user.lastName}`}
            className="h-10 w-10"
          />
          <p className="text-white">
            {user.firstName} {user.lastName}
          </p>
          <ChevronDown className="text-white h-4 w-4" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full">
        <DropdownMenuLabel>Bienvenue !</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={"/dashboard/account"}>Mon compte</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-red-700 space-x-2"
          onClick={() => logoutUser()}
        >
          <LogOut className="h-4 w-4" />
          <span>Déconnexion</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
