import { type ClassValue, clsx } from "clsx";
import * as QRCode from "qrcode";
import { type DateAfter } from "react-day-picker";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (price: number) => {
  return price.toLocaleString("fr-FR", {
    style: "currency",
    currency: "XOF",
  });
};

export const afterMatcher: DateAfter = {
  after: new Date(),
};

export const generateQRCode = async () => {
  const uid = crypto.randomUUID();
  try {
    return await QRCode.toDataURL(uid);
  } catch (err) {
    console.error("Error generating QR code in generateQRCode:", err);
  }
};

export const getQrCode = async (id: string) => {
  try {
    return await QRCode.toDataURL(id);
  } catch (error) {
    console.error("Error generating QR code in getQrCode:", error);
  }
};

export const generateMultiCode = async (number: number) => {
  const codes = [];

  for (let i = 0; i < number; i++) {
    const uid = crypto.randomUUID();
    try {
      const qrCode = await QRCode.toDataURL(uid);
      codes.push(qrCode);
    } catch (error) {
      console.error("Error generating QR code in generateMultiCode:", error);
    }
  }

  return codes;
};

export const getPastMonths = (locale: string = "fr-FR") => {
  const months = [];
  const currentDate = new Date();

  for (let i = 0; i < 24; i++) {
    const pastDate = new Date();
    pastDate.setMonth(currentDate.getMonth() - i);

    const month = pastDate.toLocaleString(locale, { month: "long" }); // Month name in locale
    const year = pastDate.getFullYear();

    months.push({
      label: `${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`,
      value: String(i),
    });
  }

  return months;
};
