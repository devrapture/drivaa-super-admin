import { dynamicQueryEndpoint } from "@/lib/utils";
import apis from "@/services/api-services";
import type { QueryParams } from "@/types/common";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { createQuery } from "react-query-kit";

export const useGetMechanics = () => {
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
        queryKey: ["get-mechanics", query],
        queryFn: async () => {
            const res = await apis.mechanic.getMechanics(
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
}



export const useGetMechanicById = createQuery({
    queryKey: ["getMechanicById"],
    fetcher: async (variables: { id: string }) => {
        const response = await apis.mechanic.getMechanicById(variables?.id);
        return response.data?.data;
    },
})