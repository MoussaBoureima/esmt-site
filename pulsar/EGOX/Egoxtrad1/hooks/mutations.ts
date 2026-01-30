import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtomValue, useSetAtom } from "jotai";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { useRouter } from "~/lib/navigation";
import {
  ActivationData,
  Business,
  CancelTransactionData,
  Category,
  ChangePasswordData,
  NewData,
  SectorPayload,
  SectorUpdatePayload,
  UpdateLocality,
  UpdateNewData,
  UploadData,
} from "~/config/types";
import {
  cancelTransaction,
  changePassword,
  createAgent,
  createCategory,
  createNew,
  createSector,
  deleteCategory,
  deleteNew,
  deleteSector,
  getUser,
  loginUser,
  reinitPassword,
  toggleActivation,
  toggleAgentAssignment,
  toggleBusiness,
  updateBusiness,
  updateCategory,
  updateLocality,
  updateLocalityLogo,
  updateNew,
  updateSector,
  uploadMedia,
} from "~/lib/api/methods";
import { agentRoles } from "~/lib/app-utils";
import {
  businessesPagesAtom,
  imageUrlAtom,
  newsPagesAtom,
  userAtom,
  videoUrlAtom,
  waitingCollectorPayload,
} from "~/lib/atoms";
import { LoginValidator } from "~/lib/validator";
import { useGetTablePageSize } from "./common";

export type AgentPayload = {
  email: string;
  login: string;
  firstName: string;
  lastName: string;
  authorities: string[];
};

export const useLogin = () => {
  const router = useRouter();
  const setUser = useSetAtom(userAtom);

  return useMutation({
    mutationFn: (data: LoginValidator) => loginUser(data),
    onError: (error) => {
      toast.error("Erreur de connexion", {
        description: "Email ou mot de passe incorrect",
      });
    },
    onSuccess: async (data, input) => {
      const token = data.id_token;

      const user = await getUser(token);

      if (agentRoles.map((role) => role.value).includes(user.roleName)) {
        if (!agentRoles.find((role) => role.value === user.roleName)?.access) {
          toast.error("Erreur de connexion", {
            description: "Vous n'avez pas les droits pour accéder à cette page",
          });
          return;
        }

        setUser(user);

        if (input.rememberMe) {
          Cookies.set("id_token", token, {
            path: "/",
            expires: 7,
          });
        } else {
          Cookies.set("id_token", token, {
            path: "/",
          });
        }

        router.push("/dashboard");
      } else {
        toast.error("Erreur de connexion", {
          description: "Vous n'avez pas les droits pour accéder à cette page",
        });
      }
      // router.push("/dashboard");
    },
  });
};

export const useToggleActivation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ActivationData) => toggleActivation(data.login),
    onSettled: async () => {
      queryClient.invalidateQueries({ queryKey: [`table-agents`] });
    },
    onSuccess: () => {
      toast.success("Statut du compte mis à jour");
    },
  });
};

export const useChangePassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ChangePasswordData) => changePassword(data),
    // onSettled: () => {
    //   queryClient.invalidateQueries({ queryKey: [`table-agents`] });
    // },
    onSuccess: () => {
      toast.success("Mot de passe modifié");
    },
  });
};

export const useReinitPassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ActivationData) => reinitPassword(data.login),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [`table-agents`] });
    },
    onSuccess: () => {
      toast.success("Mot de passe réinitialisé");
    },
  });
};

export const useCancelSimpleTransaction = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: CancelTransactionData) =>
      cancelTransaction(data.id, data.comment),
    onSuccess: () => {
      toastId = toast.success("Transaction supprimée");
    },
    onSettled: () => {
      toast.dismiss(toastId);
      queryClient.invalidateQueries();
    },
    onMutate: () => {
      toastId = toast.loading("Suppression en cours");
    },
    onError: () => {
      toastId = toast.error("Erreur lors de la suppression de la transaction");
    },
  });
};

export const useCancelTransaction = (login: string) => {
  let toastId: string | number;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CancelTransactionData) =>
      cancelTransaction(data.id, data.comment),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`table-businesses-${login}-false`],
      });
      toastId = toast.success("Transaction supprimée");
    },
    onMutate: () => {
      toastId = toast.loading("Annulation en cours");
    },
    onError: () => {
      toastId = toast.error("Erreur lors de l'annulation de la transaction");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUploadImage = () => {
  const setImageUrl = useSetAtom(imageUrlAtom);
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: UploadData) => uploadMedia(data),
    onSuccess: (data) => {
      toast.success("Image téléchargée");
      setImageUrl(data);
    },
    onMutate: () => {
      toastId = toast.loading("Téléchargement de l'image");
    },
    onError: () => {
      toast.error("Erreur lors du téléchargement de l'image");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUploadLocalityLogo = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: { id: string; file: string; name: string }) =>
      updateLocalityLogo(data),
    onSuccess: (data) => {
      toast.success("Image téléchargée");
      queryClient.invalidateQueries({ queryKey: [`locality`] });
    },
    onMutate: () => {
      toastId = toast.loading("Téléchargement de l'image");
    },
    onError: () => {
      toast.error("Erreur lors du téléchargement de l'image");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUploadVideo = () => {
  const setVideoUrl = useSetAtom(videoUrlAtom);
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: UploadData) => uploadMedia(data),
    onSuccess: (data) => {
      toast.success("Vidéo téléchargée");
      setVideoUrl(data);
    },
    onMutate: () => {
      toastId = toast.loading("Téléchargement de la vidéo");
    },
    onError: () => {
      toast.error("Erreur lors du téléchargement de la vidéo");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useCreateNew = () => {
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: NewData) => createNew(data),
    onSuccess: () => {
      toast.success("Nouvelle news créée");
    },
    onMutate: () => {
      toastId = toast.loading("Création de l'article");
    },
    onError: () => {
      toast.error("Erreur lors de la création de l'article");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUpdateNew = () => {
  const page = useAtomValue(newsPagesAtom);
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: UpdateNewData) => updateNew(data.id, data),
    onSuccess: () => {
      toast.success("Article mis à jour");
      queryClient.invalidateQueries({ queryKey: [`table-news-${page}`] });
    },
    onMutate: () => {
      toastId = toast.loading("Mise à jour en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la mise à jour de l'article");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useDeleteNew = () => {
  const page = useAtomValue(newsPagesAtom);
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (id: string) => deleteNew(id),
    onSuccess: () => {
      toast.success("Article supprimé");
      queryClient.invalidateQueries({ queryKey: [`table-news-${page}`] });
    },
    onMutate: () => {
      toastId = toast.loading("Suppression en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la suppression de l'article");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useCreateAgent = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: AgentPayload) => createAgent(data),
    onSuccess: () => {
      toast.success("Nouvel agent créé");
      queryClient.invalidateQueries({ queryKey: [`table-agents`] });
    },
    onMutate: () => {
      toastId = toast.loading("Création de l'agent");
    },
    onError: () => {
      toast.error("Erreur lors de la création de l'agent");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUpdateBusiness = (id: string) => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: Business) => updateBusiness(id, data),
    onSuccess: () => {
      toast.success("Modification effectuée avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-businesses`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Modification en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la modification de l'acteur");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useCreateSector = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: SectorPayload) => createSector(data),
    onSuccess: () => {
      toast.success("Secteur créé avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-sectors`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Création en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la création du secteur");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUpdateSector = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: ({ id, ...payload }: SectorUpdatePayload) =>
      updateSector(id, payload),
    onSuccess: () => {
      toast.success("Secteur mis à jour avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-sectors`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Mise à jour du secteur");
    },
    onError: () => {
      toast.error("Erreur lors de la mise à jour du secteur");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useDeleteSector = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (id: string) => deleteSector(id),
    onSuccess: () => {
      toast.success("Secteur supprimé avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-sectors`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Suppression en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la suppression du secteur");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: Omit<Category, "id" | "userForms">) =>
      createCategory(data),
    onSuccess: (_, input) => {
      toast.success("Catégorie créé avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-categories`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Création en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la création du catégorie");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: (data: Category) => updateCategory(data.id, data),
    onSuccess: (_, input) => {
      toast.success("Catégorie mise à jour avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-categories`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Mise à jour en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la mise à jour du catégorie");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  let toastId: string | number;

  return useMutation({
    mutationFn: ({ id, ...rest }: { id: string; sectorId: string }) =>
      deleteCategory(id),
    onSuccess: (_, input) => {
      toast.success("Catégorie supprimée avec succès");
      queryClient.invalidateQueries({
        queryKey: [`table-categories`],
      });
    },
    onMutate: () => {
      toastId = toast.loading("Suppression en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la suppression de la catégorie");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};

export const useToggleAgentAssignment = () => {
  const queryClient = useQueryClient();
  const pageSize = useGetTablePageSize();
  const payload = useAtomValue(waitingCollectorPayload);
  // let toastId: string | number;

  return useMutation({
    mutationFn: ({ id, lock }: { id: string; lock: boolean }) =>
      toggleAgentAssignment(id, lock),
    onSuccess: (_, input) => {
      // if (input.lock) {
      //   toastId = toast.success("Agent libéré");
      // } else {
      //   toastId = toast.success("Agent affecté");
      // }
      queryClient.invalidateQueries({
        queryKey: [
          `waiting-transactions-${payload.delay}-${payload.type}-${payload.page}-${pageSize}`,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [`table-active-agents`],
      });
    },
    onError: () => {
      toast.error("Erreur lors de l'assignation de l'agent");
    },
    onSettled: () => {
      // toast.dismiss(toastId);
    },
    onMutate: (input) => {
      // if (input.lock) {
      //   toastId = toast.loading("Libération en cours");
      // } else {
      //   toastId = toast.loading("Affectation en cours");
      // }
    },
  });
};

export const useToggleBusinessActivation = () => {
  const queryClient = useQueryClient();
  const businessPages = useAtomValue(businessesPagesAtom);

  return useMutation({
    mutationFn: ({ id, lock }: { id: string; lock: boolean }) =>
      toggleBusiness(id, lock),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`table-businesses-${businessPages}`],
      });
    },
  });
};

export const useUpdateLocality = () => {
  const router = useRouter();
  let toastId: string | number;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateLocality) => updateLocality(data),
    onSuccess: () => {
      toast.success("Localité mise à jour avec succès");
      queryClient.invalidateQueries({ queryKey: [`locality`] });
    },
    onMutate: () => {
      toastId = toast.loading("Mise à jour en cours");
    },
    onError: () => {
      toast.error("Erreur lors de la mise à jour de la localité");
    },
    onSettled: () => {
      toast.dismiss(toastId);
    },
  });
};
