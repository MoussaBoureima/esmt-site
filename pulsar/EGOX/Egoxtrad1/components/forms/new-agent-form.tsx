"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { useCreateAgent } from "~/hooks/mutations";
import { agentRoles } from "~/lib/app-utils";
import { createAgentValidator, CreateAgentValidator } from "~/lib/validator";
import { Button } from "../ui/button";
import { DialogClose } from "../ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type NewAgentFormProps = {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const NewAgentForm: React.FC<NewAgentFormProps> = ({ setOpen }) => {
  const form = useForm<CreateAgentValidator>({
    resolver: zodResolver(createAgentValidator),
    defaultValues: {
      email: "mail@mail.com",
      authorities: "ROLE_ADMIN_MAYOR",
    },
  });

  const { mutate: create, isSuccess } = useCreateAgent();

  React.useEffect(() => {
    if (isSuccess) {
      setOpen(false);
    }
  }, [isSuccess, setOpen]);

  const onSubmit = (data: CreateAgentValidator) => {
    create({
      ...data,
      authorities: [data.authorities],
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-8">
        <FormField
          control={form.control}
          name="login"
          render={({ field }) => (
            <FormItem>
              <FormControl className="w-full bg-white">
                <Input placeholder="N° de téléphone" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormControl className="w-full bg-white">
                <Input placeholder="Prénom de l'agent" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormControl className="w-full bg-white">
                <Input placeholder="Nom de l'agent" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="authorities"
          render={({ field }) => (
            <FormItem>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl className="bg-white">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {agentRoles.map((role, index) => {
                    if (!role.show) return null;
                    return (
                      <SelectItem key={index} value={role.value}>
                        {role.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex items-center gap-2">
          <Button type="submit">Valider</Button>
          <DialogClose asChild>
            <Button variant={"destructive"}>Annuler</Button>
          </DialogClose>
        </div>
      </form>
    </Form>
  );
};

export default NewAgentForm;
