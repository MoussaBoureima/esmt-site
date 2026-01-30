import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import JotaiProvider from "~/components/providers/jotai-provider";
import ReactQueryProvider from "~/components/providers/react-query-provider";
import { cn } from "~/lib/utils";
import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Egox Collections",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={cn("bg-background", inter.className)}>
        <ReactQueryProvider>
          <NextIntlClientProvider messages={messages}>
            <JotaiProvider>{children}</JotaiProvider>
          </NextIntlClientProvider>
          <Toaster richColors position="top-center" />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
