"use client";

import { PlusCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
import { useSectorsColumns } from "~/components/data-tables/sectors/sectors-column";
import { SectorsTable } from "~/components/data-tables/sectors/sectors-table";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { useCreateSector } from "~/hooks/mutations";
import { useGetSectors } from "~/hooks/queries";

type SectorsPageProps = {};

const SectorsPage: React.FC<SectorsPageProps> = ({ }) => {
  const { data: sectors } = useGetSectors();
  const { mutate: create, isSuccess } = useCreateSector();
  const t = useTranslations();
  const sectorsColumns = useSectorsColumns();

  React.useEffect(() => {
    if (isSuccess) setNewSectorName("");
  }, [isSuccess]);

  // const [open, setOpen] = React.useState(false);
  const [newSectorName, setNewSectorName] = React.useState("");

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page={t("Sidebar.sectors")} />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="text-white space-x-2 w-fit rounded-sm">
                <PlusCircle className="w-4 h-4" />
                <span>{t("Sectors.addSector")}</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("Sectors.createSector")}</DialogTitle>
              </DialogHeader>
              <Input
                placeholder={t("Sectors.sectorPlaceholder")}
                value={newSectorName}
                className="bg-white"
                onChange={(e) => setNewSectorName(e.target.value)}
              />
              <DialogFooter>
                <DialogClose
                  asChild
                  disabled={
                    newSectorName === "" && (!sectors || sectors.length === 0)
                  }
                >
                  <Button
                    onClick={() => {
                      create({
                        name: newSectorName,
                        creationDate: new Date().toISOString(),
                        lastUpdateDate: new Date().toISOString(),
                        // locality: sectors![0].locality.id,
                      });
                    }}
                  >
                    {t("Forms.confirm")}
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant="secondary">{t("Forms.cancel")}</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          {sectors ? (
            <SectorsTable columns={sectorsColumns} data={sectors} />
          ) : (
            <div className="w-full h-[50dvh] flex items-center justify-center">
              <IsLoading />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SectorsPage;
