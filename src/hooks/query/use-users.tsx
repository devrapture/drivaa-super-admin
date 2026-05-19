import { dynamicQueryEndpoint } from "@/lib/utils";
import apis from "@/services/api-services";
import type { QueryParams } from "@/types/common";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { createQuery } from "react-query-kit";


export const useGetUsers = () => {
  const [query, setQuery] = useState<QueryParams>({
    page: 1,
  });
  const updateQuery = <K extends keyof QueryParams>(
    field: K,
    value: QueryParams[K],
  ) => {
    setQuery((prevQuery) => ({
      ...prevQuery,
      [field]: value,
    }));
  };

  const { ...rest } = useQuery({
    queryKey: ["get-users", query],
    queryFn: async () => {
      const res = await apis.user.getUsers(
        // @ts-expect-error type error
        dynamicQueryEndpoint(query),
      );
      return res.data?.data;
    },
  });

  return {
    ...rest,
    updateQuery,
    query,
  };
};

export const useGetUserById = createQuery({
  queryKey: ["getUserById"],
  fetcher: async (variables: { id: string }) => {
    const response = await apis.user.getUserById(variables?.id);
    return response.data?.data;
  },
});

export const useGetAWalkin = createQuery({
  queryKey: ["getAWalkin"],
  fetcher: async (variables: { id: string }) => {
    const response = await apis.user.getAWalkin(variables?.id);
    return response.data?.data;
  },
});

export const useGetARepair = createQuery({
  queryKey: ["getARepair"],
  fetcher: async (variables: { id: string }) => {
    const response = await apis.user.getARepair(variables?.id);
    return response.data?.data;
  },
});

