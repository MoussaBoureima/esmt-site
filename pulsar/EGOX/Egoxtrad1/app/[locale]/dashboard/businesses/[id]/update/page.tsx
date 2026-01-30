"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "~/lib/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import IsLoading from "~/components/is-loading";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Business } from "~/config/types";
import { useUpdateBusiness } from "~/hooks/mutations";
import {
  useGetBusiness,
  useGetCategories,
  useGetPaymentMethods,
  useGetSectors,
} from "~/hooks/queries";
import { cn } from "~/lib/utils";
import { businessValidator } from "~/lib/validator";

type UpdateBusinessPageProps = {
  params: { id: string };
};

const days = [
  {
    value: "MONDAY",
    label: "Lundi",
  },
  {
    value: "TUESDAY",
    label: "Mardi",
  },
  {
    value: "WEDNESDAY",
    label: "Mercredi",
  },
  {
    value: "THURSDAY",
    label: "Jeudi",
  },
  {
    value: "FRIDAY",
    label: "Vendredi",
  },
  {
    value: "SATURDAY",
    label: "Samedi",
  },
  {
    value: "SUNDAY",
    label: "Dimanche",
  },
];

const UpdateBusinessPage: React.FC<UpdateBusinessPageProps> = ({ params }) => {
  const router = useRouter();
  const [openDays, setOpenDays] = React.useState<string[]>([]);
  const [sectorId, setSectorId] = React.useState<string | null>(null);
  const [isOwner, setIsOwner] = React.useState(false);

  const { data: business } = useGetBusiness(params.id);
  const { data: sectors } = useGetSectors();
  const { data: categories } = useGetCategories(sectorId);
  const { data: paymentMethods } = useGetPaymentMethods();

  // // console.log("business", business?.age);
  // // console.log("sectors", sectors);
  // // console.log("categories", categories);
  // // console.log("paymentMethods", paymentMethods);

  const { mutate: update, isPending, isSuccess } = useUpdateBusiness(params.id);

  const form = useForm<Business>({
    resolver: zodResolver(businessValidator),
  });

  React.useEffect(() => {
    if (!business) return;

    form.setValue("firstName", business.firstName);
    form.setValue("lastName", business.lastName);
    form.setValue("shopName", business.shopName);
    form.setValue("phoneNumber", business.phoneNumber);
    form.setValue("whatssap", business.whatssap);

    form.setValue("isOdp", business.isOdp);
    form.setValue("odpSquareMeter", business.odpSquareMeter);
    form.setValue("odpAmountToPay", business.odpAmountToPay);

    setSectorId(business.category.sector.id);
    setOpenDays(business.openingDay);

    form.setValue("category.sector.name", business.category.sector.id);
    form.setValue("category.name", business.category.id);
    form.setValue("sex", business.sex);
    form.setValue("age", business.age);
    form.setValue("isOwner", business.isOwner);
    form.setValue("area", business.area || 0);
    form.setValue("address", business.address);
    form.setValue("nameOfOwner", business.nameOfOwner);
    form.setValue("rentalPrice", business.rentalPrice);
    form.setValue("dailyTurnover", business.dailyTurnover);
    form.setValue("isOpenedDuringDay", business.isOpenedDuringDay);
    form.setValue("dailyTaxToPay", business.dailyTaxToPay);
    form.setValue("preferedPaymentMode", business.preferedPaymentMode);
  }, [business, form]);

  React.useEffect(() => {
    if (isSuccess) {
      form.reset();
      router.push("/dashboard/businesses");
    }
  }, [isSuccess]);

  const onSubmit = (data: Business) => {
    const payload = {
      ...business,
      ...data,
    };

    update({
      ...payload,
      id: params.id,
      openingDay: openDays,
    });
  };

  return (
    <div className="w-full h-full p-8 flex flex-col gap-6">
      <h2 className="text-2xl font-bold">
        Modification d&apos;un acteur économique
      </h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4 max-w-5xl mx-auto"
        >
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prénom</FormLabel>
                <FormControl>
                  <Input {...field} />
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
            name="shopName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom de la boutique</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Numéro de téléphone</FormLabel>
                <FormControl>
                  <Input type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="whatssap"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Numéro whatsapp</FormLabel>
                <FormControl>
                  <Input type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.getValues("category.sector.name") && (
            <FormField
              control={form.control}
              name="category.sector.name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Secteur d&apos;activité</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      setSectorId(value);
                      field.onChange(value);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sectors &&
                        sectors.map((sector) => (
                          <SelectItem key={sector.id} value={sector.id}>
                            {sector.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {form.getValues("category.name") && (
            <FormField
              control={form.control}
              name="category.name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Catégorie</FormLabel>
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
                      {categories &&
                        categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {form.getValues("sex") && (
            <FormField
              control={form.control}
              name="sex"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sexe</FormLabel>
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
                      <SelectItem value="male">Homme</SelectItem>
                      <SelectItem value="female">Femme</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {form.getValues("age") && (
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Age</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="[18 - 35] ans">18 - 35 ans</SelectItem>
                      <SelectItem value="[36 - 60] ans">36 - 60 ans</SelectItem>
                      <SelectItem value="60+ ans">60+ ans</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="dailyTaxToPay"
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
            name="isOdp"
            render={({ field }) => (
              <FormItem className="bg-white flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox
                    checked={field.value || false}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Occupation du Domaine Public</FormLabel>
                </div>
              </FormItem>
            )}
          />

          {form.watch("isOdp") === true && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="odpAmountToPay"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Montant total à payer pour l&apos;occupation du domaine
                      public
                    </FormLabel>
                    <FormControl>
                      <Input
                        value={field.value || 0}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="odpSquareMeter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Surface occupée sur le domaine public</FormLabel>
                    <FormControl>
                      <Input
                        value={field.value || 0}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <div>
            <Label>Jours ouverts</Label>
            <div className="flex flex-wrap gap-4 mt-2">
              {days.map((day, index) => (
                <div
                  key={index}
                  className={cn(
                    "cursor-pointer hover:bg-primary transition-colors duration-200 hover:text-white bg-white rounded-lg p-2",
                    {
                      "bg-primary text-white": openDays.includes(day.value),
                    }
                  )}
                  onClick={() => {
                    if (openDays.includes(day.value)) {
                      setOpenDays(openDays.filter((d) => d !== day.value));
                    } else {
                      setOpenDays([...openDays, day.value]);
                    }
                  }}
                >
                  {day.label}
                </div>
              ))}
            </div>
          </div>

          {form.getValues("preferedPaymentMode") && (
            <FormField
              control={form.control}
              name="preferedPaymentMode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mode de paiement préférentiel</FormLabel>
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
                      {paymentMethods &&
                        paymentMethods.map((method) => (
                          <SelectItem key={method.id} value={method.type}>
                            {method.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {form.getValues("isOpenedDuringDay") && (
            <FormField
              control={form.control}
              name="isOpenedDuringDay"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Créneau d&apos;ouverture</FormLabel>
                  <Select
                    onValueChange={(val) => {
                      if (val === "true") {
                        field.onChange(true);
                      } else {
                        field.onChange(false);
                      }
                    }}
                    defaultValue={String(field.value)}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="true">Jour</SelectItem>
                      <SelectItem value="false">Nuit</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {form.getValues("isOwner") && (
            <FormField
              control={form.control}
              name="isOwner"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Est propriétaire ?</FormLabel>
                  <Select
                    onValueChange={(val) => {
                      if (val === "true") {
                        field.onChange(true);
                      } else {
                        field.onChange(false);
                      }
                    }}
                    defaultValue={String(field.value)}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="true">Oui</SelectItem>
                      <SelectItem value="false">Non</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="area"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Superficie</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adresse</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="nameOfOwner"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom du propriétaire</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rentalPrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Coût de location</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.getValues("dailyTurnover") && (
            <FormField
              control={form.control}
              name="dailyTurnover"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Chiffre d&apos;affaire journalier</FormLabel>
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
                      <SelectItem value="[1 000 - 5 000]">
                        [1 000 - 5 000]
                      </SelectItem>
                      <SelectItem value="[5 000 - 10 000]">
                        [5 000 - 10 000]
                      </SelectItem>
                      <SelectItem value="[10 000 - 25 000]">
                        [10 000 - 25 000]
                      </SelectItem>
                      <SelectItem value="+25 000">+25 000</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <Button className="w-full" type="submit" disabled={isPending}>
            {isPending ? (
              <IsLoading className="size-4 text-white" />
            ) : (
              "Valider"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default UpdateBusinessPage;
