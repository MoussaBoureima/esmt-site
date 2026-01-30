import { getTranslations } from "next-intl/server";
import Image from "next/image";
import backgroundImg from "~/assets/img/bg-auth.jpg";
import logo from "~/assets/img/full-logo.png";
import LoginForm from "~/components/forms/login-form";
import LanguageSwitcher from "~/components/language-switcher";

export default async function Home() {
  const t = await getTranslations("Auth");

  return (
    <main className="grid grid-cols-1 lg:grid-cols-2">
      <div className="relative w-full min-h-screen hidden lg:block bg-zinc-500">
        <Image
          src={backgroundImg.src}
          alt="background"
          fill
          className="object-cover object-center"
        />
      </div>
      <div className="bg-white p-8 grid min-h-[100dvh] grid-rows-[auto_1fr_auto]">
        <div className="flex flex-col gap-4">
          <div className="w-full flex items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <h1 className="font-bold text-primary text-5xl">Egox</h1>
              <Image
                src={logo.src}
                alt="Logo pulsar"
                width={250}
                height={75}
                className="object-cover object-center"
              />
            </div>
            <LanguageSwitcher />
          </div>
          <h2 className="text-xl">Administrateur commune</h2>
        </div>
        <div className="place-content-center flex flex-col gap-8">
          <div>
            <h3 className="text-lg">{t("login")}</h3>
            <p className="text-zinc-400">{t("loginDescription")}</p>
          </div>
          <LoginForm />
        </div>
        <p className="text-center text-zinc-400">{t("footer")}</p>
      </div>
    </main>
  );
}
