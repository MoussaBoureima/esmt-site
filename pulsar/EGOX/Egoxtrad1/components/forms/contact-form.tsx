"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { FC } from "react";
import { useForm } from "react-hook-form";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { contactValidator, ContactValidator } from "~/lib/validator";
import { Textarea } from "../ui/textarea";

type ContactFormProps = {};

const ContactForm: FC<ContactFormProps> = ({}) => {
  const form = useForm<ContactValidator>({
    resolver: zodResolver(contactValidator),
  });

  const onSubmit = (data: ContactValidator) => {
    // console.log(data);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full lg:w-1/2 space-y-8"
      >
        <FormField
          control={form.control}
          name="object"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Entrer l'objet de votre message"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea
                  rows={8}
                  placeholder="Entrer votre message"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full" type="submit">
          Valider
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
