import apis from "@/services/api-services";
import { createQuery } from "react-query-kit";

export const useGetDashboardStats = createQuery({
    queryKey: ["getDashboardStats"],
    fetcher: async () => {
        const response = await apis.dashboard.fetchStats();
        return response.data?.data;
    },
});
