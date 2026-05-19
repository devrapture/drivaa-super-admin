import BellBoldIcon from "@/components/icons/bell-bold-icon";
import GearSolidIcon from "@/components/icons/gear-solid-icon";
import HelmetIcon from "@/components/icons/helmet-icon";
// import MoneyBillTransferIcon from "@/components/icons/money-bill-transfer-icon";
import { RoundedGridSquares } from "@/components/icons/rounded-grid-squares";
// import ScrewDriverIcon from "@/components/icons/screw-driver-icon";
import UserGroupIcon from "@/components/icons/user-group-icon";
import { routes } from "./routes";
import TipsIcon from "@/components/icons/tips-icon";
import MechanicIcon from "@/components/icons/mechanic-icon";

export const dashboardNavLinks = [
  {
    label: "Dashboard",
    href: routes.dashboard.root,
    icon: RoundedGridSquares,
  },
  {
    label: "Announcements",
    href: routes.dashboard.announcements,
    icon: BellBoldIcon,
  },
  {
    label: "Daily Tips",
    href: routes.dashboard.dailyTips,
    icon: TipsIcon,
  },
  {
    label: "Manage Garage",
    href: routes.dashboard.manageGarage,
    icon: HelmetIcon,
  },
  {
    label: "Manage Mechanic",
    href: routes.dashboard.manageMechanic,
    icon: MechanicIcon,
  },
  {
    label: "Manage Users",
    href: routes.dashboard.manageUsers,
    icon: UserGroupIcon,
  },
  // {
  //   label: "Garage Activities",
  //   href: routes.dashboard.garageActivities,
  //   icon: ScrewDriverIcon,
  // },
  // {
  //   label: "Transactions & Reports",
  //   href: routes.dashboard.transactionReport,
  //   icon: MoneyBillTransferIcon,
  // },
  {
    label: "Settings",
    href: routes.dashboard.settings,
    icon: GearSolidIcon,
  },
];
