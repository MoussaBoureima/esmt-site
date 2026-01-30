import { FC } from "react";
import LanguageSwitcher from "./language-switcher";
import MobileMenu from "./mobile-menu";
import UserInfoBanner from "./user-info-banner";
import UserMenu from "./user-menu";

type NavbarProps = {};

const Navbar: FC<NavbarProps> = ({ }) => {
  return (
    <div className="w-full bg-gradient-to-l to-primary p-4 from-indigo-900 h-14 flex items-center justify-between sticky top-0 z-50">
      <MobileMenu />
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <UserInfoBanner />
        <UserMenu />
      </div>
    </div>
  );
};

export default Navbar;
