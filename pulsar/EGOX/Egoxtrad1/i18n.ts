import { getRequestConfig } from 'next-intl/server';

// Can be imported from a shared config
const locales = ['en', 'fr', 'pt'];

export default getRequestConfig(async ({ requestLocale }) => {
  // Wait for the requestLocale Promise to resolve
  let locale = await requestLocale;

  // Fallback to default locale if requestLocale is undefined or not valid
  if (!locale || !locales.includes(locale as any)) {
    locale = 'fr'; // Default locale
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default
  };
});
