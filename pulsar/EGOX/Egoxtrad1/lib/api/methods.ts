import axios from "axios";
import {
  Business,
  Category,
  ChangePasswordData,
  NewData,
  News,
  QRCode,
  Sector,
  SectorPayload,
  STATS,
  Ticket,
  TransactionRecord,
  UpdateLocality,
  UploadData,
  USER,
  UserExtra,
} from "~/config/types";
import { AgentPayload } from "~/hooks/mutations";
import { DEFAULT_PAGE_SIZE } from "../app-utils";
import { LoginValidator } from "../validator";
import api from "./config";

export const loginUser = async (data: LoginValidator) => {
  const res = await api.post("/authenticate", {
    username: data.phone,
    password: data.password,
    rememberMe: data.rememberMe,
  });

  return res.data as { id_token: string };
};

export const getUser = async (token: string) => {
  const admin = await api.get("/users/current-user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return admin.data as USER;
};

export const createAgent = async (data: AgentPayload) => {
  const res = await api.post("/users", data);

  return res.data;
};

export const getStats = async (statType: "DAILY" | "WEEKLY" | "DEFAULT") => {
  const res = await api.get(`/stats/locality`, {
    params: {
      statType,
    },
  });

  return res.data as STATS;
};

export const getTaxes = async (
  delay: number,
  page: number,
  type: "monthly" | "daily",
  size: number = DEFAULT_PAGE_SIZE
) => {
  if (type === "monthly") {
    const res = await api.get(
      `/transactions/stat/monthly?delay=${delay}&page=${
        page < 0 ? 0 : page
      }&size=${size}`,
      {}
    );

    return {
      data: res.data as TransactionRecord[],
      totalItems: res.headers["x-total-count"] as number,
    };
  }

  const res = await api.get(
    `/transactions/stat/daily?delay=${delay}&page=${
      page < 0 ? 0 : page
    }&size=${size}`
  );

  return {
    data: res.data as TransactionRecord[],
    totalItems: res.headers["x-total-count"] as number,
  };
};

export const getLastTaxes = async () => {
  const res = await api.get(
    `/transactions/stat/daily?delay=0&page=0&size=${DEFAULT_PAGE_SIZE}`
  );
  return res.data as TransactionRecord[];
};

export const getBusinesses = async (page: number, size?: number) => {
  const res = await api.get(
    `/user-forms/locality?page=${page < 0 ? 0 : page}&size=${size || 10}`
  );

  return {
    data: res.data as Business[],
    totalItems: res.headers["x-total-count"] as number,
  };
};

export const getAgents = async () => {
  const res = await api.get("/users/locality");

  return res.data as USER[];
};

export const getAgent = async (login: string) => {
  const res = await api.get(`/users/${login}`);

  return res.data as USER;
};

export const getMapMarkers = async () => {
  const res = await api.get("/user-forms/locality/admin");

  return res.data;
};

export const toggleActivation = async (login: string) => {
  const res = await api.put(`/activate/deactivate?login=${login}`);

  return res.data;
};

export const reinitPassword = async (login: string) => {
  const res = await api.post(`/account/login/${login}/change-password/egox`);
  return res.data;
};

export const changePassword = async (data: ChangePasswordData) => {
  const res = await api.post(
    `/account/login/${data.login}/change-password/${data.newPassword}`
  );
  return res.data;
};

export const deleteTransaction = async (id: string) => {
  const res = await api.delete(`/transactions/${id}`);

  return res.data;
};

export const cancelTransaction = async (id: string, comment: string) => {
  const res = await api.put(
    `/transactions/cancel/${id}`,
    JSON.stringify({ id, comment })
  );

  return res.data;
};

export const getBusinessTransactions = async (
  login: string,
  paid: boolean,
  page: number,
  size?: number
) => {
  const res = await api.get(
    `/transactions/collector/business/login/history/${login}?page=${
      page < 0 ? 0 : page
    }&size=${size || DEFAULT_PAGE_SIZE}&onlyPayed=${paid}`
  );

  return {
    data: res.data as TransactionRecord[],
    totalItems: res.headers["x-total-count"] as number,
  };
};

export const getCollectorTransactions = async (
  login: string,
  delay: number,
  page: number,
  size: number = DEFAULT_PAGE_SIZE
) => {
  const res = await api.get(
    `/transactions/collector/history/login/${login}?page=${
      page < 0 ? 0 : page
    }&size=${size}&delay=${delay}`
  );

  return {
    data: res.data as TransactionRecord[],
    totalItems: res.headers["x-total-count"] as number,
  };
};

export const createNew = async (data: NewData) => {
  const res = await api.post("/news/locality", data);

  return res.data;
};

export const updateNew = async (id: string, data: NewData) => {
  const res = await api.patch(`/news/locality/${id}`, data);

  return res.data;
};

export const getNews = async (page: number, size?: number) => {
  const res = await api.get<News[]>(
    `/news?page=${page < 0 ? 0 : page}&size=${size || DEFAULT_PAGE_SIZE}`
  );

  res.data = res.data.sort((a, b) =>
    b.creationDate.localeCompare(a.creationDate)
  );

  return res.data;
};

export const getNew = async (id: string) => {
  const res = await api.get<News>(`/news/${id}`);

  return res.data;
};

export const deleteNew = async (id: string) => {
  const res = await api.delete(`/news/locality/${id}`);

  return res.data;
};

export const uploadMedia = async (data: UploadData) => {
  const res = await axios.post(
    "http://sendmedia.zeina-apps.com/sendfile.php",
    data,
    {
      headers: {
        Authorization: undefined,
      },
    }
  );

  return res.data as string;
};

export const getBusiness = async (id: string) => {
  const res = await api.get<Business>(`/user-forms/${id}`);

  return res.data;
};

export const updateBusiness = async (id: string, payload: Business) => {
  const res = await api.patch(`/user-forms/${id}`, payload);

  return res.data;
};

export const getSectors = async () => {
  const res = await api.get<Sector[]>("/sectors/name", {});

  return res.data;
};

export const getSector = async (id: string) => {
  const res = await api.get<Sector>(`/sectors/${id}`);

  return res.data;
};

export const createSector = async (payload: SectorPayload) => {
  const res = await api.post("/sectors/locality", payload);

  return res.data;
};

export const updateSector = async (id: string, payload: SectorPayload) => {
  const res = await api.patch(`/sectors/locality/${id}`, {
    id,
    ...payload,
  });

  return res.data;
};

export const deleteSector = async (id: string) => {
  await api.delete(`/sectors/${id}`);
};

export const getCategories = async (sectorId: string | null) => {
  const res = await api.get<Category[]>(`/categories/sector/${sectorId}`, {});

  return res.data;
};

export const createCategory = async (
  data: Omit<Category, "id" | "userForms">
) => {
  const res = await api.post<Category>(
    `/categories/sector/${data.sector.id}`,
    data
  );

  return res.data;
};

export const updateCategory = async (
  id: string,
  data: Omit<Category, "id">
) => {
  // console.log("update", data);

  const res = await api.patch<Category>(`/categories/locality/${id}`, {
    id,
    ...data,
  });

  return res.data;
};

export const deleteCategory = async (id: string) => {
  await api.delete<Category>(`/categories/${id}`);
};

export const getPaymentMethods = async () => {
  const res = await api.get<Ticket[]>("/tickets/locality", {});

  return res.data;
};

export const getActivesAgents = async () => {
  const res = await api.get<UserExtra[]>("/users-extra/locality/active");

  return res.data;
};

export const getWaitingTransactions = async (
  delay: number,
  page: number,
  type: "monthly" | "daily",
  size: number = DEFAULT_PAGE_SIZE
) => {
  const res = await api.get(
    `/transactions/locality/waiting?type=${type}&delay=${delay}&page=${
      page < 0 ? 0 : page
    }&size=${size}`
  );

  return {
    data: res.data as TransactionRecord[],
    totalItems: res.headers["x-total-count"] as number,
  };
};

export const getAgentWaitingTransactions = async (
  delay: number,
  page: number,
  login: string,
  size: number = DEFAULT_PAGE_SIZE
) => {
  const res = await api.get(
    `/transactions/collector/waiting/login/${login}?delay=${delay}&page=${
      page < 0 ? 0 : page
    }&size=${size}`
  );

  return {
    data: res.data as TransactionRecord[],
    totalItems: res.headers["x-total-count"] as number,
  };
};

export const getQrCodes = async () => {
  const res = await api.get("/localities/getallqrcode");

  return {
    data: res.data as QRCode[],
    totalItems: (res.headers["x-total-count"] as number) || res.data.length,
  };
};

export const getQrCode = async (login: string) => {
  const res = await api.get(`/localities/getqrcode/${login}`);

  return res.data;
};

export const toggleAgentAssignment = async (login: string, lock: boolean) => {
  if (lock) {
    const res = await api.put(`/transactions/collector/locked/${login}`);

    return res.data;
  } else {
    const res = await api.put(`/transactions/collector/unlocked/${login}`);

    return res.data;
  }
};

export const toggleBusiness = async (id: string, lock: boolean) => {
  if (lock) {
    const res = await api.put(`/businesses/deactivate/${id}`);
    return res.data;
  } else {
    const res = await api.put(`/businesses/activate/${id}`);
    return res.data;
  }
};

export const getLocality = async () => {
  const res = await api.get(`/localities/current-user`);

  return res.data;
};

export const updateLocality = async (data: UpdateLocality) => {
  const res = await api.patch(`/localities/current-user`, data);

  // console.log("res", res.data);

  return res.data;
};

export const updateLocalityLogo = async (data: {
  id: string;
  file: string;
  name: string;
}) => {
  // Upload the image first
  const uploadRes = await axios.post(
    "http://sendmedia.zeina-apps.com/sendfile.php",
    {
      file: data.file,
      name: data.name,
    },
    {
      headers: {
        Authorization: undefined,
      },
    }
  );

  if (!uploadRes.data) {
    return;
  }

  const res = await api.patch(`/localities/current-user`, {
    id: data.id,
    logo: uploadRes.data,
  });

  return res.data;
};
