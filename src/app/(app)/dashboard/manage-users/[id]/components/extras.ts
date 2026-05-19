export const UserDetailsTabType = {
    Vehicles:"vehicles",
    FuelTracker:"fuel-tracker",
    Documents:"documents",
    Bookings:"bookings",
    Walkin:"walkin",
    RepairHistory:"repair-history",
}

export type UserDetailsTabsType = (typeof UserDetailsTabType)[keyof typeof UserDetailsTabType]

export const USER_DETAILS_TAB_TYPES = Object.values(UserDetailsTabType)

export const isValidUserDetailsTab = (tabParam: UserDetailsTabsType) => USER_DETAILS_TAB_TYPES.includes(tabParam)

export const userDetailsTabList = [
    {
        value: UserDetailsTabType.Vehicles,
        label: "Vehicles",
    },
    {
        value: UserDetailsTabType.FuelTracker,
        label: "Fuel Tracker",
    },
    {
        value: UserDetailsTabType.Documents,
        label: "Documents",
    },
    {
        value: UserDetailsTabType.Bookings,
        label: "Bookings",
    },
    {
        value: UserDetailsTabType.Walkin,
        label: "Walk-in",
    },
    {
        value: UserDetailsTabType.RepairHistory,
        label: "Repair History",
    },
]

export type UserActionType = "activate" | "suspend"

const USER_ACTION: Record<UserActionType, {
    buttonText: string;
    title: string;
    description: string;
    className?: string;
}> = {
    activate: {
        buttonText: "Yes, Activate",
        title: "Do you want to activate",
        description:
            "Activating this user will allow it to access and services on the platform. You can deactivate it at any time from the admin dashboard.",
        className: "bg-[#00C247]",
    },
    suspend: {
        buttonText: "Yes, Suspend",
        title: "Do you want to suspend",
        description:
            "Suspending this user will temporarily restrict its access and services on the platform. You can reactivate it at any time from the admin dashboard.",
        className: "bg-[#FF3333]",
    },
}

export const getUserAction = (action: UserActionType) => USER_ACTION[action]

export const estimateTabHeadings = [
    "Service and description",
    "Qty",
    "Discount %",
    "Unit price (₦)",
    "Amount",
    "Action",
  ];
  
  export const estimateTabHeadingsSummary = [
    "Service and description",
    "Qty",
    "Discount %",
    "Unit price (₦)",
    "Amount",
  ];
  
  export type EstimateTabHeadingsSummary =
    | "Service and description"
    | "Qty"
    | "Discount %"
    | "Unit price (₦)"
    | "Amount";