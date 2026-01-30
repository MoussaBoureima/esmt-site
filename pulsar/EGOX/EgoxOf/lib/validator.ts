import { z } from "zod";
import { Business } from "~/config/types";

export const loginValidator = z.object({
  phone: z.string({
    required_error: "Le numéro de téléphone est obligatoire",
  }),
  password: z.string({
    required_error: "Le mot de passe est obligatoire",
  }),
  rememberMe: z.boolean().default(false),
});
export type LoginValidator = z.infer<typeof loginValidator>;

export const contactValidator = z.object({
  object: z.string({
    required_error: "L'objet est obligatoire",
  }),
  message: z.string({
    required_error: "Le message est obligatoire",
  }),
});
export type ContactValidator = z.infer<typeof contactValidator>;

export const createNewValidator = z.object({
  title: z.string({
    required_error: "Le titre est obligatoire",
  }),
  video: z.string().url().optional(),
  tag: z.string().array().default([]),
  description: z.string({
    required_error: "La description est obligatoire",
  }),
});
export type CreateNewValidator = z.infer<typeof createNewValidator>;

export const changePasswordValidator = z.object({
  prevPassword: z.string({
    required_error: "Le mot de passe précédent est obligatoire",
  }),
  newPassword: z.string({
    required_error: "Le nouveau mot de passe est obligatoire",
  }),
  confirmPassword: z.string({
    required_error: "La confirmation du nouveau mot de passe est obligatoire",
  }),
});
export type ChangePasswordValidator = z.infer<typeof changePasswordValidator>;

export const createAgentValidator = z.object({
  email: z
    .string({
      required_error: "L'email est obligatoire",
    })
    .email("L'email n'est pas valide"),
  login: z.string({
    required_error: "Le numéro de téléphone est obligatoire",
  }),
  firstName: z.string({
    required_error: "Le prénom est obligatoire",
  }),
  lastName: z.string({
    required_error: "Le nom est obligatoire",
  }),
  authorities: z.string({
    required_error: "Veuillez choisir un rôle",
  }),
});
export type CreateAgentValidator = z.infer<typeof createAgentValidator>;

export const businessValidator = z.custom<Business>();

export const createCategoryValidator = z.object({
  name: z
    .string({
      required_error: "Le nom est obligatoire",
    })
    .refine(
      (value) => {
        return value.length > 0;
      },
      {
        message: "Le nom est obligatoire",
      }
    ),
  dailyAmountForOneUnit: z
    .string({
      required_error: "Le montant est obligatoire",
      invalid_type_error: "Le montant doit être un nombre",
    })
    .refine(
      (value) => {
        return !isNaN(Number(value));
      },
      {
        message: "Le montant doit être un nombre",
      }
    ),
  preferredPaymentType: z.string({
    required_error: "Veuillez choisir un type de paiement",
  }),
  isODPPossible: z.boolean({}).optional().default(false),
  ifODPPriceBySquareMeter: z
    .string({})
    .refine(
      (value) => {
        return !isNaN(Number(value));
      },
      {
        message: "Le montant doit être un nombre",
      }
    )
    .default("0"),
  periodicityOfODPPayment: z
    .string({
      required_error: "Veuillez choisir un type de paiement",
    })
    .optional(),
  periodicityOfAdvertisementPayment: z.string({
    required_error: "Veuillez choisir un type de paiement",
  }),
  advertisementPriceBySquareMeter: z.string({}).refine((value) => {
    return !isNaN(Number(value));
  }),
  typeOfPlace: z.string({}).default(""),
  preferedPaymentModeList: z.array(z.string({})),
});

export type CreateCategoryValidator = z.infer<typeof createCategoryValidator>;
