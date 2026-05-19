import { dynamicQueryEndpoint } from "@/lib/utils";
import apis from "@/services/api-services";
import type { QueryParams } from "@/types/common";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export const useGetPosts = () => {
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
        queryKey: ["get-posts", query],
        queryFn: async () => {
            // @ts-expect-error unknown error
            const res = await apis.blog.getAllPosts(dynamicQueryEndpoint(query))
            return res.data.data
        }
    })

    return {
        ...rest,
        updateQuery,
        query,
    }
}
