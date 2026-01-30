"use client";

import React from "react";
import NewsForm from "~/components/forms/news-form";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { useGetNew } from "~/hooks/queries";

type UpdateNewPageProps = {
  params: {
    id: string;
  };
};

const UpdateNewPage: React.FC<UpdateNewPageProps> = ({ params }) => {
  const { data: article, isLoading } = useGetNew(params.id);

  if (isLoading) {
    return (
      <div className="w-full h-[50dvh] flex items-center justify-center">
        <IsLoading />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="w-full h-[50dvh] flex items-center justify-center">
        <IsLoading />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Modifier une actualité" />
      <div className="flex flex-col gap-4 p-8">
        <NewsForm updateValues={article} update />
      </div>
    </div>
  );
};

export default UpdateNewPage;
