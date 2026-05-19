import type { GarageStatus } from "@/types/common";

export const garageHeading = [
  "Garage",
  "Owner",
  "Location",
  "Services",
  "Status",
  "Actions",
];

const GARAGE_STATUS: Record<GarageStatus, { name: string; style: string }> = {
  inactive: {
    name: "Suspended",
    style: "text-[#FF3333] bg-[#FF333333]",
  },
  active: {
    name: "Active",
    style: "text-[#00C247] bg-[#00C2471A]",
  },
};

export const getGarageStatus = (status: GarageStatus) => GARAGE_STATUS[status];
