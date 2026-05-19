import apis from "@/services/api-services";
import { createQuery } from "react-query-kit";

export const useGetGarages = createQuery({
  queryKey: ["getGarages"],
  fetcher: async () => {
    const response = await apis.garage.getGarages();
    return response.data?.data;
  },
});

export const useGetGarageById = createQuery({
  queryKey: ["getGarageById"],
  fetcher: async (variables: { id: string }) => {
    const response = await apis.garage.getGarageById(variables?.id);
    return response.data?.data;
  },
});
