import { useTranslations } from "next-intl";

export const TranslatedCategory = ({ category }: { category: string }) => {
    const t = useTranslations("Categories");

    // Map backend values to translation keys
    const categoryMap: Record<string, string> = {
        "Artisan": "artisan",
        "Commerce": "commerce",
        "Commerce / Artisan / Souks": "commerceArtisanSouks",
        "Élevage": "elevage",
        "Élevage / foirail": "elevageFoirail",
        "Évènementiel": "evenementiel",
        "Gardienage": "gardienage",
        "Publicité": "publicite",
        "Restauration": "restauration",
        "Services": "services",
        "Souks": "souks",
        "Foirail": "foirail",
        "Vente de fripperie": "venteDeFripperie",
        "Commerce général": "commerceGeneral"
    };

    const key = categoryMap[category];

    if (key) {
        return <>{t(key)}</>;
    }

    return <>{category}</>;
};
