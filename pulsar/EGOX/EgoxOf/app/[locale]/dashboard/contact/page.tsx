import { FC } from "react";
import BackButton from "~/components/back-button";
import ContactForm from "~/components/forms/contact-form";

type ContactPageProps = {};

const ContactPage: FC<ContactPageProps> = ({}) => {
  return (
    <div className="flex flex-col gap-4 p-8">
      <div className="flex flex-col items-center justify-center gap-4 w-full bg-white rounded-sm border border-zinc-300 p-8">
        <div className="flex items-center gap-4">
          <BackButton className="w-6 h-6" />
          <h2 className="text-2xl font-semibold">Contactez le service Egox</h2>
        </div>
        <ContactForm />
      </div>
    </div>
  );
};

export default ContactPage;
