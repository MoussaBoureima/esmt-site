"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "~/lib/navigation";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";

export default function LanguageSwitcher() {
    const t = useTranslations("Common");
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const handleValueChange = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale });
    };

    return (
        <Select value={locale} onValueChange={handleValueChange}>
            <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Langue" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="pt">Português</SelectItem>
            </SelectContent>
        </Select>
    );
}
