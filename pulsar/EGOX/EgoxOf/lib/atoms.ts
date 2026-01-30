import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { USER } from "~/config/types";
import { CollectorPayload, TaxesPayload } from "~/hooks/queries";

export const userTokenAtom = atomWithStorage<string | null>("userToken", null);
export const userAtom = atomWithStorage<USER | null>("e-user", null);
export const imageUrlAtom = atom<string | null>(null);
export const videoUrlAtom = atom<string | null>(null);

export const dailyDelayAtom = atom(0);
export const dateAtom = atom<Date>(new Date());
export const monthlyDelayAtom = atom(0);

export const taxesPayload = atom<TaxesPayload>({
  delay: 0,
  type: "daily",
  page: 0,
});

export const collectorPayload = atom<CollectorPayload>({
  delay: 0,
  type: "daily",
  page: 0,
});

export const waitingCollectorPayload = atom<CollectorPayload>({
  delay: 0,
  type: "daily",
  page: 0,
});

export const waitingTransactionsPayload = atom<CollectorPayload>({
  delay: 0,
  type: "daily",
  page: 0,
});

export const businessesPagesAtom = atom(0);
export const businessTransactionsPagesAtom = atom(0);
export const collectorTransactionsPagesAtom = atom(0);
export const newsPagesAtom = atom(0);

export const tablePageSize = atom(5);
