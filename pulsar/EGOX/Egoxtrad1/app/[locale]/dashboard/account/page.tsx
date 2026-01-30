"use client";

import { useAtomValue } from "jotai";
import { Pencil } from "lucide-react";
import Link from "next/link";
import { FC, useState } from "react";
import LogoDropzone from "~/components/dropzone/logo-dropzone";
import LocalityForm from "~/components/forms/locality-form";
import NewPasswordForm from "~/components/forms/new-password-form";
import IsLoading from "~/components/is-loading";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import UserAvatar from "~/components/user-avatar";
import { useGetLocality } from "~/hooks/queries";
import { userAtom } from "~/lib/atoms";

type AccountPageProps = {};

const AccountPage: FC<AccountPageProps> = ({}) => {
  const user = useAtomValue(userAtom);
  const [open, setOpen] = useState(false);

  const { data: locality, isLoading } = useGetLocality();

  if (!user || isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <IsLoading />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4 p-8">
      <div className="flex flex-col gap-4 w-full bg-white rounded-sm border border-zinc-300 p-8">
        <div className="flex flex-col-reverse w-full items-center gap-4 lg:flex-row md:justify-between md:items-center">
          <div className="flex flex-col gap-2 items-start">
            <h2 className="text-xl font-semibold">Mon compte</h2>
            <p className="text-zinc-400">
              Bienvenue, {user?.firstName} {user?.lastName} !
            </p>
            <p className="w-[90%] text-zinc-400">
              Depuis votre tableau de bord, vous avez la possibilité de
              consulter et modifier les informations de votre compte.
            </p>
          </div>
          <UserAvatar name="Djim Thiam" className="h-14 w-14" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold">Mes informations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
            {/* Contact */}
            <div className="flex items-start flex-col gap-4">
              <div className="flex w-full justify-between items-center border-b border-zinc-400">
                <h4 className="font-semibold">Contact</h4>
                <Button variant={"link"} className="text-indigo-400">
                  Modifier
                </Button>
              </div>
              <p className="text-sm font-medium">Nom: {user?.lastName}</p>
              <p className="text-sm font-medium">Prénom: {user?.firstName}</p>
              <p className="text-sm font-medium">Email: {user?.email}</p>
              {user && (
                <Dialog open={open} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button>Modifier mon mot de passe</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Modification de mot de passe</DialogTitle>
                    </DialogHeader>
                    <NewPasswordForm login={user.login} setOpen={setOpen} />
                  </DialogContent>
                </Dialog>
              )}
            </div>

            <div className="flex flex-col items-start gap-4 mt-0 lg:mt-4">
              <div className="flex w-full justify-between items-center border-b border-zinc-400">
                <h4 className="font-semibold">Egox</h4>
              </div>
              <p className="font-medium text-sm">PulsarTech</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center justify-between w-full pt-4 border-b border-black pb-2">
            <h2 className="text-lg font-semibold">Infos de la localité</h2>
            <Dialog>
              <DialogTrigger>
                <span className="border-black hover:border-b cursor-pointer">
                  Modifier
                </span>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Modification de la localité</DialogTitle>
                </DialogHeader>
                <LocalityForm
                  id={locality.id}
                  initValues={{
                    contact: locality.contact,
                    description: locality.description,
                    region: locality.region,
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>

          <div className="relative">
            <UserAvatar name="KM" url={locality.logo} className="size-24" />
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size={"icon"}
                  className="size-6 p-1 rounded-full absolute top-0 right-0"
                >
                  <Pencil />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Modifier le logo</DialogTitle>
                </DialogHeader>
                <LogoDropzone id={locality.id} />
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-2 text-center">
            <h4 className="text-center">{locality.description || "N/A"}</h4>
            <h4 className="text-sm text-muted-foreground">
              Région: {locality.region || "N/A"}
            </h4>
            <h4 className="text-sm text-muted-foreground">
              Contact: {locality.contact || "N/A"}
            </h4>
          </div>
        </div>

        <div className="w-full mt-6 flex flex-col gap-2 lg:flex-row lg:justify-between">
          <h3 className="font-medium">Besoin d&apos;aide ? </h3>
          <Link href={"/dashboard/contact"} className="text-indigo-400 text-sm">
            Contactez le service Egox
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
