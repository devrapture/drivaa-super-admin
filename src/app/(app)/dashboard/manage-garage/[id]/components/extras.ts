export const GarageDetailsTabType = {
  Services: "services",
  RecentRepairs: "recent-repairs",
  Reviews: "reviews",
};

export type GarageDetailsTabsType =
  (typeof GarageDetailsTabType)[keyof typeof GarageDetailsTabType];

export const GARAGEDETAILS_TAB_TYPES = Object.values(GarageDetailsTabType);

export const isValidGarageDetailsTab = (tabParam: GarageDetailsTabsType) =>
  GARAGEDETAILS_TAB_TYPES.includes(tabParam);

export const garageDetailsTabList = [
  {
    value: GarageDetailsTabType.Services,
    label: "Services",
  },
  {
    value: GarageDetailsTabType.RecentRepairs,
    label: "Recent Repairs",
  },
  {
    value: GarageDetailsTabType.Reviews,
    label: "Reviews",
  },
];

export type GarageActionType = "deactivate" | "activate";

const GARAGE_ACTION: Record<
  GarageActionType,
  {
    buttonText: string;
    title: string;
    description: string;
    className?: string;
  }
> = {
  deactivate: {
    buttonText: "Yes, Suspend",
    title: "Do you want to suspend",
    description:
      "Suspending this garage will temporarily restrict its access and services on the platform. You can reactivate it at any time from the admin dashboard.",
    className: "bg-[#FF3333]",
  },
  activate: {
    buttonText: "Yes, Activate",
    title: "Do you want to activate",
    description:
      "Activating this garage will allow it to access and services on the platform. You can deactivate it at any time from the admin dashboard.",
    className: "bg-[#00C247]",
  },
};

export const getGarageAction = (action: GarageActionType) =>
  GARAGE_ACTION[action];



export type RepairStatus =
  | "inprogress"
  | "pending"
  | "completed"
  | "delivered"
  | "cancelled";

const REPAIR_STATUS: Record<
  RepairStatus,
  {
    name: string;
    style: string;
  }
> = {
  pending: {
    name: "Pending",
    style: "bg-[#FFB0541A] text-[#FFB054]",
  },
  inprogress: {
    name: "In-progress",
    style: "bg-[#004CE81A] text-[#004CE8]",
  },
  completed: {
    name: "Completed",
    style: "bg-[#00C2471A] text-[#00C247]",
  },
  delivered: {
    name: "Delivered",
    style: "bg-[#00C2471A] text-[#00C247]",
  },
  cancelled: {
    name: "Cancelled",
    style: "bg-[#FF00001A] text-[#FF0000]",
  },
};

export const getRepairStatus = (status: RepairStatus) => REPAIR_STATUS[status];