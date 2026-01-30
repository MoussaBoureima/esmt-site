"use client";
import { PlusCircle } from "lucide-react";
import React from "react";
import { categoriesColumns } from "~/components/data-tables/categories/categories-column";
import { CategoriesTable } from "~/components/data-tables/categories/categories-table";
import CategoryForm from "~/components/forms/category-form";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { useGetCategories, useGetSector } from "~/hooks/queries";

type SectorDetailPageProps = {
  params: {
    id: string;
  };
};

const SectorDetailPage: React.FC<SectorDetailPageProps> = ({ params }) => {
  const { data: sector } = useGetSector(params.id);
  const { data: categories } = useGetCategories(params.id);

  const [dialog, setDialog] = React.useState(false);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Secteur / Catégorie" />
      <div className="flex flex-col gap-4 p-8">
        <div className="w-full h-full bg-white rounded-sm border border-zinc-300 flex flex-col gap-4 p-4">
          <h2 className="text-xl font-bold">
            Secteur d&apos;activité: {sector?.name}
          </h2>
          {sector && (
            <Dialog open={dialog} onOpenChange={setDialog}>
              <DialogTrigger asChild>
                <Button className="text-white space-x-2 w-fit rounded-sm">
                  <PlusCircle className="w-4 h-4" />
                  <span>Ajouter une catégorie</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    Création d&apos;une nouvelle catégorie
                  </DialogTitle>
                </DialogHeader>
                <CategoryForm sector={sector} setDialog={setDialog} />
              </DialogContent>
            </Dialog>
          )}
          {sector && categories ? (
            <CategoriesTable
              columns={categoriesColumns}
              data={categories}
              sector={sector}
            />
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

export default SectorDetailPage;
