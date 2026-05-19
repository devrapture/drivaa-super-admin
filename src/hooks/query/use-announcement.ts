import { dynamicQueryEndpoint } from "@/lib/utils";
import apis from "@/services/api-services";
import type { QueryParams } from "@/types/common";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export const useGetAnnouncements = () => {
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
        queryKey: ["get-announcements", query],
        queryFn: async () => {
            const res = await apis.announcement.getAnnouncements(
                // @ts-expect-error unknown error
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
