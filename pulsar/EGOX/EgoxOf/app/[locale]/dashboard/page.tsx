import { useTranslations } from "next-intl";
import { FC } from "react";
import Grid2Charts from "~/components/charts/grid-2-charts";
import Grid4Charts from "~/components/charts/grid-4-charts";
import LastTaxes from "~/components/data-tables/last-taxes/last-taxes";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";
import { Link } from "~/lib/navigation";

type DashboardPageProps = {};

const DashboardPage: FC<DashboardPageProps> = ({ }) => {
  const t = useTranslations("Dashboard");

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full bg-zinc-100 p-4 border-b border-zinc-300 flex items-center justify-between">
        <p>{t("welcome")}</p>
        <div className="flex items-center gap-2 justify-between">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard">{t("egox")}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{t("title")}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Grid4Charts />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Grid2Charts />
        </div>
        <div className="w-full p-4 rounded-lg bg-white">
          <h2 className="text-xl font-semibold">{t("todaysCollections")}</h2>
          <LastTaxes />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
