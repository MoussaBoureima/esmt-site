import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

// Shared routing configuration
export const routing = defineRouting({
    locales: ['en', 'fr', 'pt'],
    defaultLocale: 'fr'
});

export const { Link, redirect, usePathname, useRouter } =
    createNavigation(routing);
