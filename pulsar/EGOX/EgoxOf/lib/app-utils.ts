import {
  Building2,
  LayoutDashboard,
  LucideIcon,
  MapPin,
  Newspaper,
  Package,
  ScanQrCode,
  SquareMenu,
  User2,
  Users2,
} from "lucide-react";

export const DEFAULT_PAGE_SIZE = 10;

export const footerLinks = [
  {
    name: "about",
    href: "/dashboard/about",
  },
  {
    name: "help",
    href: "/dashboard/help",
  },
  {
    name: "contact",
    href: "/dashboard/contact",
  },
];

export const sidebarLinks: SidebarLink[] = [
  {
    name: "dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "map",
    href: "/dashboard/map",
    icon: MapPin,
  },
  {
    name: "agents",
    href: "/dashboard/agents",
    icon: User2,
    unAuth: ["ROLE_INVESTIGATOR"],
  },
  {
    name: "businesses",
    href: "/dashboard/businesses",
    icon: Building2,
  },
  {
    name: "taxes",
    href: "/dashboard/taxes",
    icon: SquareMenu,
  },
  {
    name: "pendingPayments",
    href: "/dashboard/payments/waiting",
    icon: SquareMenu,
  },
  {
    name: "agentDistribution",
    href: "/dashboard/collectors/distribution",
    icon: Users2,
    unAuth: ["ROLE_INVESTIGATOR"],
  },
  {
    name: "sectors",
    href: "/dashboard/sectors",
    icon: Package,
  },
  {
    name: "news",
    href: "/dashboard/news",
    icon: Newspaper,
  },
  {
    name: "qrcodes",
    href: "/dashboard/qrcodes",
    icon: ScanQrCode,
  },
];

type SidebarLink = {
  name: string;
  href: string;
  icon: LucideIcon;
  unAuth?: string[];
};

export type Agent = {
  name: string;
  phone: string;
  role: "agent" | "admin";
  status: "active" | "inactive";
};

export type Business = {
  name: string;
  phone: string;
  category: string;
  creationDate: Date;
  sex: "homme" | "femme";
  turnover: [number, number];
  area: number;
  owner: boolean;
};

export type Tax = {
  agent: string;
  business: string;
  date: Date;
  amount: number;
  type: "daily" | "weekly" | "monthly";
  image: string;
};

export const COLLECT_TYPES: SelectItem[] = [
  {
    value: "EPHEMERAL",
    label: "Ephémère",
  },
  {
    value: "DAILY",
    label: "Journalière",
  },
  {
    value: "WEEKLY",
    label: "Hebdomadaire",
  },
  {
    value: "MONTHLY",
    label: "Mensuelle",
  },
  {
    value: "QUARTERLY",
    label: "Trimestriel",
  },
  {
    value: "HALF_YEARLY",
    label: "Semestriel",
  },
  {
    value: "YEARLY",
    label: "Annuel",
  },
];

type SelectItem = {
  value: string;
  label: string;
};

export const PAGE_SIZE = 999999;

export const agentRoles = [
  { value: "ROLE_ADMIN_MAYOR", label: "Maire", show: true, access: true },
  {
    value: "ROLE_INVESTIGATOR",
    label: "Agent Percepteur",
    show: true,
    access: true,
  },
  {
    value: "ROLE_CONTROLLER",
    label: "Agent Contrôleur",
    show: true,
    access: true,
  },
  {
    value: "ROLE_COLLECTOR",
    label: "Agent Collecteur",
    show: true,
    access: false,
  },
  { value: "ROLE_ADMIN", label: "Administrateur", show: true, access: true },
  { value: "ROLE_PREFECT", label: "Préfet", show: true, access: true },
  { value: "ROLE_MAYOR", label: "Maire", show: false, access: true },
];

export const regions = [
  "Dakar",
  "Diourbel",
  "Fatick",
  "Kaffrine",
  "Kaolack",
  "Kédougou",
  "Kolda",
  "Louga",
  "Matam",
  "Saint-Louis",
  "Sédhiou",
  "Tambacounda",
  "Thiès",
  "Ziguinchor",
];
