"use client";

import { useDebounce } from "@uidotdev/usehooks";
import { differenceInDays } from "date-fns";
import parse from "html-react-parser";
import { Pen, Trash2 } from "lucide-react";
import { Link, useRouter } from "~/lib/navigation";
import React from "react";
import IsLoading from "~/components/is-loading";
import TopBreadcrumb from "~/components/top-breadcrumb";
import { Button, buttonVariants } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { ScrollArea } from "~/components/ui/scroll-area";
import { News } from "~/config/types";
import { useIsInvestigator } from "~/hooks/common";
import { useDeleteNew } from "~/hooks/mutations";
import { useGetNews } from "~/hooks/queries";
import api from "~/lib/api/config";

type NewsPageProps = {};

const NewsPage: React.FC<NewsPageProps> = ({ }) => {
  const isInvestigator = useIsInvestigator();

  const router = useRouter();

  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebounce(search, 500);

  const { data } = useGetNews();
  const [news, setNews] = React.useState<News[] | undefined>(data);

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  React.useEffect(() => {
    if (data) {
      setNews(data);
    }
  }, [data]);

  React.useEffect(() => {
    if (!debouncedSearch || debouncedSearch === "") {
      setNews(data);
      return;
    }

    const search = async () => {
      const res = await api.get<News[]>(
        `/news/locality/search?args=${debouncedSearch}&page=0&size=10&sort=creationDate,desc`
      );

      if (res.data) {
        setNews(res.data);
        // setTotalItems(res.data.length);
      }
    };

    search();
  }, [debouncedSearch]);

  return (
    <div className="flex flex-col min-w-0">
      <TopBreadcrumb page="Actualités" />
      <div className="flex flex-col gap-4 p-8">
        <Link
          href={"/dashboard/news/create"}
          className={buttonVariants({
            className: "w-fit",
          })}
        >
          Ajouter un article
        </Link>
        <div className="min-h-screen">
          {news ? (
            <div className="max-w-7xl mx-auto space-y-8">
              <section className="bg-white rounded-lg overflow-hidden shadow-lg">
                <h2 className="text-2xl font-bold p-4">À la une</h2>
                <Link href={`/dashboard/news/${news[0].id}`}>
                  <div className="relative aspect-video">
                    <img
                      src={news[0].image}
                      alt={news[0].title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <h3 className="text-2xl font-bold mb-2">
                        {news[0].title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {news[0].tag.map((item, index) => (
                          <span
                            key={index}
                            className="text-xs border rounded-full px-1.5"
                          >
                            # {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm line-clamp-3">
                        {parse(news[0].description)}
                      </p>
                    </div>
                  </div>
                </Link>
              </section>

              <section className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="flex flex-col px-4 gap-4 md:flex-row md:items-center md:justify-between md:gap-0">
                  <h2 className="text-2xl font-bold p-4">
                    Dernières nouvelles
                  </h2>
                  <Input
                    placeholder="Rechercher..."
                    onChange={handleSearch}
                    className="w-fit"
                  />
                </div>
                <ScrollArea className="h-[50rem]">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                    {news.map((article) => (
                      <Card
                        className="bg-white overflow-hidden"
                        key={article.id}
                      >
                        <div className="aspect-video relative">
                          <Link
                            key={article.id}
                            href={`/dashboard/news/${article.id}`}
                          >
                            <img
                              src={article.image}
                              alt={article.title}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          </Link>
                        </div>
                        <CardContent className="p-2 flex flex-col gap-2">
                          <Link
                            key={article.id}
                            href={`/dashboard/news/${article.id}`}
                          >
                            <h3 className="font-semibold line-clamp-2">
                              {article.title}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-px">
                            {article.tag.map((item, index) => (
                              <span
                                key={index}
                                className="text-xs border rounded-full px-1.5"
                              >
                                # {item}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between w-full">
                            {differenceInDays(
                              new Date(),
                              new Date(article.creationDate)
                            ) === 0 ? (
                              <p className="text-xs text-muted-foreground">
                                Aujourd&apos;hui
                              </p>
                            ) : (
                              <p className="text-xs text-muted-foreground">
                                Il y à{" "}
                                {differenceInDays(
                                  new Date(),
                                  new Date(article.creationDate)
                                )}{" "}
                                jour(s)
                              </p>
                            )}

                            {!isInvestigator && (
                              <div className="flex items-center gap-2">
                                <Pen
                                  className="size-5 hover:text-primary transition duration-200 cursor-pointer"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    router.push(
                                      `/dashboard/news/${article.id}/update`
                                    );
                                  }}
                                />
                                <DeleteArticleButton article={article} />
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </section>
            </div>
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

export default NewsPage;

type DeleteArticleButtonProps = {
  article: News;
};

const DeleteArticleButton: React.FC<DeleteArticleButtonProps> = ({
  article,
}) => {
  const { mutate: deleteNew, isSuccess } = useDeleteNew();

  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (isSuccess) {
      setOpen(false);
    }
  }, [isSuccess]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Trash2 className="size-5 hover:text-red-500 transition duration-200 cursor-pointer" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Vous êtes sur le point de supprimer un article
          </DialogTitle>
          <DialogDescription>
            Une fois cette action effectuée, vous ne pourrez revenir en arrière.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              variant={"destructive"}
              onClick={() => deleteNew(article.id)}
            >
              Supprimer
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Annuler</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
