export const routes = {
  auth: {
    login: "/auth/login",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/change-password",
    otp: "/auth/otp-verification",
  },
  dashboard: {
    root: "/dashboard",
    announcements: "/dashboard/announcements",
    dailyTips: "/dashboard/daily-tips",
    manageGarage: "/dashboard/manage-garage",
    manageMechanic: "/dashboard/manage-mechanic",
    manageGarageById: (id: string | number) => `/dashboard/manage-garage/${id}`,
    manageUsers: "/dashboard/manage-users",
    manageUsersById: (id: string | number) => `/dashboard/manage-users/${id}`,
    transactionReport: "/dashboard/transaction-report",
    settings: "/dashboard/settings",
    garageActivities: "/dashboard/garage-activities",
  },
};
