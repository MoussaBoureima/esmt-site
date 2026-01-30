"use client";

import { format } from "date-fns";
import parse from "html-react-parser";
import React from "react";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Badge } from "~/components/ui/badge";
import { useGetNew } from "~/hooks/queries";

type ArticlePageProps = {
  params: {
    id: string;
  };
};

const ArticlePage: React.FC<ArticlePageProps> = ({ params }) => {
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
      <TopBreadcrumb page={article?.title} />
      <div className="container items-center mx-auto flex flex-col gap-8 mt-6">
        <h1 className="text-3xl font-bold">{article.title}</h1>
        <div className="flex items-center gap-2">
          {article.tag.map((item, index) => (
            <Badge key={index}># {item}</Badge>
          ))}
        </div>
        <p>
          Dernière modification le :{" "}
          {format(article.lastUpdateDate || article.creationDate, "dd-MM-yyyy")}
        </p>
        <div className="relative aspect-video size-96 border bg-white">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover absolute inset-0"
          />
        </div>

        {article.video !== "" ||
          (article.video && (
            <div className="relative aspect-video size-96 border bg-white">
              <video src={article.video} />
            </div>
          ))}

        <div className="max-w-prose prose font-medium mb-8">
          {parse(article.description)}
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
