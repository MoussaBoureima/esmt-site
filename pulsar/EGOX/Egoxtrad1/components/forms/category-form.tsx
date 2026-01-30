"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Sector } from "~/config/types";
import { useCreateCategory, useUpdateCategory } from "~/hooks/mutations";
import { COLLECT_TYPES } from "~/lib/app-utils";
import {
  createCategoryValidator,
  CreateCategoryValidator,
} from "~/lib/validator";
import { Checkbox } from "../ui/checkbox";
import { DialogClose, DialogFooter } from "../ui/dialog";

type CategoryFormProps = {
  sector: Sector;
  setDialog: React.Dispatch<React.SetStateAction<boolean>>;
  id?: string;
  update?: boolean;
  values?: CreateCategoryValidator;
};

const CategoryForm: React.FC<CategoryFormProps> = ({
  sector,
  setDialog,
  id,
  update,
  values,
}) => {
  const { mutate: create, isSuccess: createSuccess } = useCreateCategory();
  const { mutate: updateCategory, isSuccess: updateSuccess } =
    useUpdateCategory();

  const form = useForm<CreateCategoryValidator>({
    mode: "onChange",
    resolver: zodResolver(createCategoryValidator),
    defaultValues: {
      ...values,
      isODPPossible: values?.isODPPossible || false,
      ifODPPriceBySquareMeter: "0",
      typeOfPlace: "",
      preferedPaymentModeList: [],
      periodicityOfODPPayment: "",
    },
  });

  const onSubmit = (data: CreateCategoryValidator) => {
    if (update && id) {
      // console.log("update form", data);
      updateCategory({
        id,
        userForms: null,
        name: data.name,
        creationDate: new Date().toISOString(),
        lastUpdateDate: new Date().toISOString(),
        sector,
        dailyAmountForOneUnit: Number(data.dailyAmountForOneUnit),
        ifODPPriceBySquareMeter: Number(data.ifODPPriceBySquareMeter),
        isODPPossible: data.isODPPossible || false,
        typeOfPLace: data.typeOfPlace,
        preferredPaymentType: data.preferredPaymentType,
        periodicityOfODPPayment: data.periodicityOfODPPayment,
        periodicityOfAdvertisementPayment:
          data.periodicityOfAdvertisementPayment,
        advertisementPriceBySquareMeter: Number(
          data.advertisementPriceBySquareMeter
        ),
        specificity: {},
      });

      return;
    }

    create({
      name: data.name,
      creationDate: new Date().toISOString(),
      lastUpdateDate: new Date().toISOString(),
      sector,
      dailyAmountForOneUnit: Number(data.dailyAmountForOneUnit),
      ifODPPriceBySquareMeter: Number(data.ifODPPriceBySquareMeter),
      isODPPossible: data.isODPPossible || false,
      typeOfPLace: data.typeOfPlace,
      preferredPaymentType: data.preferredPaymentType,
      periodicityOfODPPayment: data.periodicityOfODPPayment,
      periodicityOfAdvertisementPayment: data.periodicityOfAdvertisementPayment,
      advertisementPriceBySquareMeter: Number(
        data.advertisementPriceBySquareMeter
      ),
      specificity: {},
    });
  };

  React.useEffect(() => {
    if (createSuccess || updateSuccess) {
      form.reset();
      setDialog(false);
    }
  }, [createSuccess, updateSuccess]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nom</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="dailyAmountForOneUnit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Montant référentiel unitaire</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="preferredPaymentType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Périodicité référentielle de paiement</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {COLLECT_TYPES.map((type, index) => (
                    <SelectItem key={index} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="periodicityOfAdvertisementPayment"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Périodicité paiement publicité</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {COLLECT_TYPES.map((type, index) => (
                    <SelectItem key={index} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="advertisementPriceBySquareMeter"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Montant au m2 (publicité)</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isODPPossible"
          render={({ field }) => (
            <FormItem className="bg-white flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Occupation du Domaine Public</FormLabel>
              </div>
            </FormItem>
          )}
        />

        {form.watch("isODPPossible") === true && (
          <>
            <FormField
              disabled={update}
              control={form.control}
              name="ifODPPriceBySquareMeter"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Montant au m2 (ODP)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {!update && (
              <FormField
                control={form.control}
                name="periodicityOfODPPayment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Périodicité paiement ODP</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {COLLECT_TYPES.map((type, index) => (
                          <SelectItem key={index} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </>
        )}

        {/* <FormField
          control={form.control}
          name="typeOfPlace"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type de lieu</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}

        <DialogFooter>
          <Button className="w-full" type="submit">
            Valider
          </Button>

          <DialogClose asChild>
            <Button variant="secondary">Annuler</Button>
          </DialogClose>
        </DialogFooter>
      </form>
    </Form>
  );
};

export default CategoryForm;
