"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { useChangePassword } from "~/hooks/mutations";
import {
  changePasswordValidator,
  ChangePasswordValidator,
} from "~/lib/validator";

type NewPasswordFormProps = {
  login: string;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const NewPasswordForm: React.FC<NewPasswordFormProps> = ({
  login,
  setOpen,
}) => {
  const form = useForm<ChangePasswordValidator>({
    resolver: zodResolver(changePasswordValidator),
  });

  const { mutate: change, isSuccess } = useChangePassword();

  const onSubmit = (data: ChangePasswordValidator) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    change({
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword,
      login,
    });
  };

  React.useEffect(() => {
    if (isSuccess) {
      setOpen(false);
    }
  }, [isSuccess]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-4">
        <FormField
          control={form.control}
          name="prevPassword"
          render={({ field }) => (
            <FormItem>
              <FormControl className="bg-white">
                <Input
                  type="password"
                  placeholder="Ancien mot de passe"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem>
              <FormControl className="bg-white">
                <Input
                  type="password"
                  placeholder="Nouveau mot de passe"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormControl className="bg-white">
                <Input
                  type="password"
                  placeholder="Confirmer le nouveau mot de passe"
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

export default NewPasswordForm;
