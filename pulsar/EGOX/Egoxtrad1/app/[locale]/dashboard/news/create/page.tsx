"use client";

import React from "react";
import NewsForm from "~/components/forms/news-form";
import TopBreadcrumb from "~/components/top-breadcrumb";

type CreateNewPageProps = {};

const CreateNewPage: React.FC<CreateNewPageProps> = ({}) => {
  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Créer une actualité" />
      <div className="flex flex-col gap-4 p-8">
        <NewsForm />
      </div>
    </div>
  );
};

export default CreateNewPage;
