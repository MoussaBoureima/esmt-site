"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom } from "jotai";
import { Loader2 } from "lucide-react";
import { useRouter } from "~/lib/navigation";
import React, { FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { News } from "~/config/types";
import { useCreateNew, useUpdateNew } from "~/hooks/mutations";
import { imageUrlAtom, videoUrlAtom } from "~/lib/atoms";
import { CreateNewValidator, createNewValidator } from "~/lib/validator";
import ImageDropzone from "../dropzone/image-dropzone";
import Tiptap from "../editor/tiptap";
import TagInput from "./tag-input";

type NewsFormProps = {
  updateValues?: News;
  update?: boolean;
};

const NewsForm: FC<NewsFormProps> = ({ updateValues, update }) => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(
    updateValues?.image || null
  );
  const [imageUrl, setImageUrl] = useAtom(imageUrlAtom);
  const [videoUrl, setVideoUrl] = useAtom(videoUrlAtom);
  const router = useRouter();

  const { mutate: create, isPending, isSuccess } = useCreateNew();
  const {
    mutate: updateNew,
    isPending: isUpdatePending,
    isSuccess: isUpdateSuccess,
  } = useUpdateNew();

  const form = useForm<CreateNewValidator>({
    resolver: zodResolver(createNewValidator),
    defaultValues: updateValues,
  });

  const onSubmit = (data: CreateNewValidator) => {
    if (!imageUrl) {
      toast.error("Vous devez télécharger une image");
      return;
    }

    if (data.tag.length === 0) {
      toast.error("Vous devez ajouter au moins un tag");
      return;
    }

    if (update && updateValues) {
      updateNew({
        id: updateValues.id,
        ...data,
        image: imageUrl,
        video: videoUrl || undefined,
        locality: {
          id: "3f88e4b4-dfb8-4c8e-b7b8-c6a79b4abb97",
          code: "KM",
          name: "Ker Madiabel",
          description: null,
          lat: 13.8477155,
          lon: -16.0662175,
          businessModel: null,
          news: null,
          paymentCredential: null,
          creationDate: "2022-09-12T23:52:53Z",
          lastUpdateDate: "2022-09-12T23:51:59Z",
          isTaxScheduledAutomatically: true,
        },
      });
      return;
    }

    // console.log("values", data);
    // return;

    create({
      ...data,
      image: imageUrl,
      video: videoUrl || undefined,
      locality: {
        id: "3f88e4b4-dfb8-4c8e-b7b8-c6a79b4abb97",
        code: "KM",
        name: "Ker Madiabel",
        description: null,
        lat: 13.8477155,
        lon: -16.0662175,
        businessModel: null,
        news: null,
        paymentCredential: null,
        creationDate: "2022-09-12T23:52:53Z",
        lastUpdateDate: "2022-09-12T23:51:59Z",
        isTaxScheduledAutomatically: true,
      },
    });
  };

  React.useEffect(() => {
    if (update && updateValues) {
      if (updateValues.image) {
        setImageUrl(updateValues.image);
      }

      if (updateValues.video) {
        setVideoUrl(updateValues.video);
      }
    }
  }, []);

  useEffect(() => {
    if (isSuccess || isUpdateSuccess) {
      router.push("/dashboard/news");
      form.reset();
    }
  }, [isSuccess, isUpdateSuccess]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-4xl mx-auto w-full space-y-8"
      >
        <div className="flex flex-col gap-4">
          <label htmlFor="post-picture">
            Image de l&apos;article<span className="text-red-500">*</span>
          </label>
          <ImageDropzone
            uploadedImage={uploadedImage}
            setUploadedImage={setUploadedImage}
          />
        </div>

        <FormField
          control={form.control}
          name="video"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Lien vers une vidéo <span className="">(Optionnel)</span>
              </FormLabel>
              <FormControl className="bg-white">
                <Input placeholder="https://...." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Titre de l&apos;article<span className="text-red-500">*</span>
              </FormLabel>
              <FormControl className="bg-white">
                <Input
                  placeholder="Entrer l'objet de votre message"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <TagInput form={form} name="tag" />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Description<span className="text-red-500">*</span>
              </FormLabel>
              <FormControl className="bg-white">
                <Tiptap description={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          disabled={isPending || isUpdatePending}
          className="w-full"
          type="submit"
        >
          {isPending || isUpdatePending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            "Valider"
          )}
        </Button>
      </form>
    </Form>
  );
};

export default NewsForm;
