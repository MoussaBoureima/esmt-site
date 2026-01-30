import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import {
  getActivesAgents,
  getAgent,
  getAgents,
  getAgentWaitingTransactions,
  getBusiness,
  getBusinesses,
  getBusinessTransactions,
  getCategories,
  getCollectorTransactions,
  getLastTaxes,
  getLocality,
  getNew,
  getNews,
  getPaymentMethods,
  getQrCode,
  getQrCodes,
  getSector,
  getSectors,
  getStats,
  getTaxes,
  getWaitingTransactions,
} from "~/lib/api/methods";
import {
  businessesPagesAtom,
  businessTransactionsPagesAtom,
  collectorPayload,
  newsPagesAtom,
  taxesPayload,
  waitingCollectorPayload,
  waitingTransactionsPayload,
} from "~/lib/atoms";
import { useGetTablePageSize } from "./common";

export type TaxesPayload = {
  delay: number;
  type: "monthly" | "daily";
  page: number;
};

export type CollectorPayload = TaxesPayload;

export const useGetBusinessTransactions = (login: string, paid: boolean) => {
  const page = useAtomValue(businessTransactionsPagesAtom);
  const pageSize = useGetTablePageSize();

  return useQuery({
    queryKey: [`table-businesses-${login}-${paid}-${page}-${pageSize}`],
    queryFn: () => getBusinessTransactions(login, paid, page, pageSize),
    enabled: login !== "",
  });
};

export const useGetCollectorTransactions = (login: string) => {
  const payload = useAtomValue(collectorPayload);
  const pageSize = useGetTablePageSize();

  return useQuery({
    queryKey: [`table-collector`, login, payload, pageSize],
    queryFn: () =>
      getCollectorTransactions(login, payload.delay, payload.page, pageSize),
  });
};

export const useGetWaitingTransactions = () => {
  const payload = useAtomValue(waitingTransactionsPayload);
  const pageSize = useGetTablePageSize();

  return useQuery({
    queryKey: [
      `waiting-transactions-${payload.delay}-${payload.type}-${payload.page}-${pageSize}`,
    ],
    queryFn: () =>
      getWaitingTransactions(
        payload.delay,
        payload.page,
        payload.type,
        pageSize
      ),
  });
};

export const useGetAgentWaitingTransactions = (login: string) => {
  const payload = useAtomValue(waitingCollectorPayload);
  const pageSize = useGetTablePageSize();

  return useQuery({
    queryKey: [
      `waiting-transactions-${payload.delay}-${payload.type}-${payload.page}-${pageSize}`,
    ],
    queryFn: () =>
      getAgentWaitingTransactions(payload.delay, payload.page, login, pageSize),
  });
};

export const useTaxes = () => {
  const payload = useAtomValue(taxesPayload);
  const pageSize = useGetTablePageSize();

  return useQuery({
    queryKey: [
      `table-taxes-${payload.delay}-${payload.type}-${payload.page}-${pageSize}`,
    ],
    queryFn: () => {
      return getTaxes(payload.delay, payload.page, payload.type, pageSize);
    },
  });
};

export const useLastTaxes = () => {
  return useQuery({
    queryKey: [`table-last-taxes`],
    queryFn: () => {
      return getLastTaxes();
    },
  });
};

export const useBusinesses = () => {
  const businessPages = useAtomValue(businessesPagesAtom);
  const pageSize = useGetTablePageSize();

  return useQuery({
    queryKey: [`table-businesses-${businessPages}-${pageSize}`],
    queryFn: () => {
      return getBusinesses(businessPages, pageSize);
    },
  });
};

export const useAgents = () => {
  return useQuery({
    queryKey: [`table-agents`],
    queryFn: () => {
      return getAgents();
    },
  });
};

export const useGetAgent = (login: string) => {
  return useQuery({
    queryKey: [`table-agent-${login}`],
    queryFn: () => {
      return getAgent(login);
    },
  });
};

export const useStats = (type: "DAILY" | "WEEKLY" | "DEFAULT") => {
  return useQuery({
    queryKey: [`stats-${type}`],
    queryFn: async () => {
      return await getStats(type);
    },
  });
};

export const useGetNews = () => {
  const page = useAtomValue(newsPagesAtom);

  return useQuery({
    queryKey: [`table-news-${page}`],
    queryFn: () => {
      return getNews(page);
    },
  });
};

export const useGetNew = (id: string) => {
  return useQuery({
    queryKey: [`article-${id}`],
    queryFn: () => {
      return getNew(id);
    },
  });
};

export const useGetBusiness = (login: string) => {
  return useQuery({
    queryKey: [`table-business-${login}`],
    queryFn: () => {
      return getBusiness(login);
    },
  });
};

export const useGetSectors = () => {
  return useQuery({
    queryKey: [`table-sectors`],
    queryFn: () => {
      return getSectors();
    },
  });
};

export const useGetSector = (id: string) => {
  return useQuery({
    queryKey: [`table-sector-${id}`],
    queryFn: () => {
      return getSector(id);
    },
  });
};

export const useGetCategories = (sectorId: string | null) => {
  return useQuery({
    queryKey: [`table-categories`, `${sectorId}`],
    queryFn: () => {
      return getCategories(sectorId);
    },
    enabled: sectorId !== null,
  });
};

export const useGetPaymentMethods = () => {
  return useQuery({
    queryKey: [`table-payment-methods`],
    queryFn: () => {
      return getPaymentMethods();
    },
  });
};

export const useGetActiveAgents = () => {
  return useQuery({
    queryKey: [`table-active-agents`],
    queryFn: () => {
      return getActivesAgents();
    },
  });
};

export const useGetQrCodes = () => {
  return useQuery({
    queryKey: [`table-qr-codes`],
    queryFn: () => {
      return getQrCodes();
    },
  });
};

export const useGetQrCode = (login: string) => {
  return useQuery({
    queryKey: [`table-qr-code-${login}`],
    queryFn: () => {
      return getQrCode(login);
    },
  });
};

export const useGetLocality = () => {
  return useQuery({
    queryKey: [`locality`],
    queryFn: () => {
      return getLocality();
    },
  });
};
