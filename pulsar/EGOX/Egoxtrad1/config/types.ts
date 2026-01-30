import { ChangePasswordValidator } from "~/lib/validator";

export type USER = {
  id: string;
  login: string;
  firstName: string;
  lastName: string;
  email: string;
  activated: boolean;
  region: string;
  authorities: string[];
  createdBy: string;
  createdDate: Date;
  imageUrl: string | null;
  langKey: string;
  lastModifiedBy: string;
  lastModifiedDate: Date;
  localityCode: string;
  roleName: string;
};

export type UserExtra = {
  id: string;
  phoneNumber: string | null;
  whatssap: string | null;
  isAgentLocked: boolean;
  creationDate: Date;
  lastUpdateDate: Date | null;
  user: User;
  locality: Locality;
  userPerformances: any | null;
};

export type STATS = {
  coverageRate: number;
  lastValue: number;
  numberOfBusiness: number;
  numberOfTransactionOfTheDay: number;
  statType: string;
  targetOfToday: number;
  totalOfToday: number;
  totalOfYesterday: number;
  transactionsOfTheDay: number[];
  values: {
    [key: string]: number;
  };
};

type BusinessCategory = {
  id: string;
  name: string;
  dailyAmountForOneUnit: number;
  preferredPaymentType: string;
  specificity: Record<string, unknown>;
  creationDate: string;
  lastUpdateDate: string | null;
  isODPPossible: boolean | null;
  ifODPPriceBySquareMeter: number | null;
  typeOfPLace: string | null;
  sector: {
    id: string;
    name: string;
    creationDate: string;
    lastUpdateDate: string;
  };
};

type User = {
  id: number;
  login: string;
  firstName: string;
  lastName: string;
  email: string;
  activated: boolean;
  langKey: string | null;
  imageUrl: string | null;
  resetDate: string | null;
};

export type News = {
  id: string;
  externalId: string;
  title: string;
  shortName: string;
  tag: string[];
  description: string;
  image: string;
  externalFile: string;
  video: string;
  creationDate: string;
  lastUpdateDate: string;
  locality: Locality;
};

type Locality = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  lat: number;
  lon: number;
  businessModel: string | null;
  paymentCredential: string | null;
  creationDate: string;
  lastUpdateDate: string;
  isTaxScheduledAutomatically: boolean;
  news: string | null;
};

export type TransactionRecord = {
  id: string;
  date: string | null;
  amount: number;
  type: string;
  nature: "DUTY" | "ODP" | "OTHER" | null;
  photo: string | null;
  collectorId: string | null;
  ticketIdentifier: string | null;
  comment: string | null;
  numberOfUnitTime: number;
  specificity: string | null;
  nameOfCollector: string | null;
  dueDate: string;
  status: string;
  paymentMethodType: string | null;
  creationDate: string;
  lastUpdateDate: string | null;
  user: User;
  locality: Locality;
  category: string | null;
  ticket: string | null;
  businessExternalId: string | null;
  ticketId: string | null;
  distance: number;
};

export type Business = {
  id: string;
  activated: boolean;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  shopName: string;
  whatssap: string;
  photoLeader: string | null;
  photoPlace: string | null;
  cni: string | null;
  ninea: string | null;
  lat: number;
  lon: number;
  clusterId: string | null;
  address: string;
  age: string;
  isShop: boolean | null;
  sex: "male" | "female" | "other";
  activity: string | null;
  isOwner: boolean;
  area: number;
  nameOfOwner: string;
  rentalPrice: number;
  dailyTurnover: string;
  openingDay: string[];
  preferedPaymentMode: string;
  dailyTaxToPay: number;
  isOpenedDuringDay: boolean;
  creationDate: string | null;
  lastUpdateDate: string;
  creatorId: string | null;
  transactionType: string | null;
  exposureType: string | null;
  localBusinessId: string | null;
  isOdp: boolean | null;
  odpSquareMeter: number | null;
  odpAmountToPay: number | null;
  taxToPay: number | null;
  numberOfUnit: number | null;
  locality: Locality;
  category: BusinessCategory;
  collectorLastName: string | null;
  collectorFirstName: string | null;
  collectorPhone: string | null;
  localityCode: string | null;
  categoryId: string | null;
  identity: string | null;
};

export type PaymentRecord = {
  id: string;
  date: string | null;
  amount: number;
  type: string;
  nature: string | null;
  photo: string;
  collectorId: string;
  ticketIdentifier: string | null;
  comment: string | null;
  numberOfUnitTime: number | null;
  specificity: Record<string, unknown>;
  nameOfCollector: string | null;
  dueDate: string;
  status: string;
  paymentMethodType: string | null;
  creationDate: string;
  lastUpdateDate: string | null;
  user: {
    id: number;
    login: string;
    firstName: string;
    lastName: string;
    email: string;
    activated: boolean;
    langKey: string | null;
    imageUrl: string | null;
    resetDate: string | null;
  };
  locality: {
    id: string;
    code: string;
    name: string;
    description: string | null;
    lat: number;
    lon: number;
    businessModel: string | null;
    paymentCredential: string | null;
    creationDate: string;
    lastUpdateDate: string;
    isTaxScheduledAutomatically: boolean;
    news: string | null;
  };
  category: string | null;
  ticket: {
    id: string;
    name: string;
    type: string;
    price: number;
    creationDate: string;
    lastUpdateDate: string;
  };
  businessExternalId: string | null;
  ticketId: string | null;
  distance: number;
};

export type ChangePasswordData = Omit<
  ChangePasswordValidator,
  "prevPassword"
> & { login: string };

export type ActivationData = { login: string };

export type TransactionData = { id: string };

export type CancelTransactionData = { id: string; comment: string };

export type NewData = {
  title: string;
  description: string;
  tag: string[];
  image: string;
  video?: string;
  locality: Locality;
};

export type UpdateNewData = NewData & { id: string };

export type UploadData = {
  file: string;
  name: string;
};

export type Sector = {
  id: string;
  name: string;
  creationDate: string;
  lastUpdateDate: string;
  categories: string[] | null;
  locality: Locality;
};

export type SectorPayload = {
  name: string;
  creationDate: string;
  lastUpdateDate: string;
  // locality: string;
};

export type SectorUpdatePayload = { id: string } & SectorPayload;

export type Category = {
  id: string;
  name: string;
  dailyAmountForOneUnit: number;
  preferredPaymentType: string;
  periodicityOfODPPayment?: string;
  periodicityOfAdvertisementPayment?: string;
  advertisementPriceBySquareMeter: number | null;
  specificity: Record<string, unknown>;
  creationDate: string;
  lastUpdateDate: string;
  isODPPossible: boolean | null;
  ifODPPriceBySquareMeter: number | null;
  typeOfPLace: string | null;
  sector: Sector;
  userForms: unknown | null;
};

const TICKET_TYPES = [
  "DAILY",
  "WEEKLY",
  "MONTHLY",
  "QUARTERLY",
  "HALF_YEARLY",
  "YEARLY",
  "EPHEMERAL",
];

export const ticketsValues = [
  {
    id: "1d6f1978-a587-4980-b281-a311183b3bf8",
    value: "DAILY",
    label: "Journalier",
  },
  {
    id: "9dbdaa2f-c632-4130-8054-44c1c4a3da8e",
    value: "WEEKLY",
    label: "Hebdomadaire",
  },
  {
    id: "0113f239-ede2-4261-9ef7-2a581770f29d",
    value: "MONTHLY",
    label: "Mensuel",
  },
  {
    id: "1f24b879-7b84-4ced-9314-fd204826249f",
    value: "QUARTERLY",
    label: "Trimestriel",
  },
  {
    id: "efed8727-a686-4802-a4bc-626da44eedfe",
    value: "HALF_YEARLY",
    label: "Semestriel",
  },
  {
    id: "261d33a7-af2c-486a-91ab-1e44328299a0",
    value: "YEARLY",
    label: "Annuel",
  },
  {
    id: "cb624fb2-10fb-4063-adec-add646a030ac",
    value: "EPHEMERAL",
    label: "Ephemere",
  },
];

export type Ticket = {
  id: string;
  name: string;
  type: (typeof TICKET_TYPES)[number];
  price: number;
  creationDate: string;
  lastUpdateDate: string;
  transactions: TransactionRecord[] | null;
  locality: Locality;
};

export type ExcelExportTypes =
  | "businesses"
  | "taxes"
  | "agents"
  | "business-transactions-paid"
  | "business-transactions-waiting"
  | "agent-transactions";

export type QRCode = {
  firstName: string;
  lastName: string;
  phone: string;
  qrCode: string;
};

export type UpdateLocality = {
  id: string;
  contact: string;
  description: string;
  region: string;
};
