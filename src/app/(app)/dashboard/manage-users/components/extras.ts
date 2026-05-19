import type { UserStatus } from "@/types/common";

export const usersTableHeading = [
  "User’s Name",
  "Joined Date",
  "Phone Number",
  "Status",
  "Actions",
];

const USER_STATUS: Record<UserStatus, { name: string; className: string }> = {
  active: {
    name: "Active",
    className: "text-[#00C247] bg-[#00C24733]",
  },
  suspended: {
    name: "Suspended",
    className: "text-[#FF3333] bg-[#FF333333]",
  },
};

export const getUserStatus = (status: UserStatus) => USER_STATUS[status];
