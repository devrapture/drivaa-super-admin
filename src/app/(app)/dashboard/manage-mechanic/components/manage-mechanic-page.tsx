"use client";
import CenteredLoader from "@/components/common/centered-loader";
import WrappedMultiUserIcon from "@/components/icons/wrapped-multi-user-icon";
import WrappedPendingIcon from "@/components/icons/wrapped-pending-icon";
import WrappedRejectedUserIcon from "@/components/icons/wrapped-rejected-user-icon";
import WrappedVerifiedUserIcon from "@/components/icons/wrapped-verified-user-icon";
import AnimateComponent from "@/components/ui/animate-component";
import { PaginationCard } from "@/components/ui/pagination";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import TableWrapper from "@/components/ui/table-wrapper";
import { useGetMechanics } from "@/hooks/query/use-mechanic";
import {
    Box,
    Group,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import { useEffect } from "react";
import MechanicTable from "./mechanic-table";
import NoMechanic from "./no-mechanic";

const ManageMechanicPage = () => {
    const mounted = useMounted();
    const { data: mechanicsData, isLoading, updateQuery } = useGetMechanics()
    const router = useRouter();
    const [, setSearchParam] = useQueryState("search");
    const searchParams = useSearchParams();
    const page = searchParams.get("page") ?? "1";
    console.log("mechanicsData", mechanicsData)

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage.toString());
        router.push(`?${params.toString()}`);
        updateQuery("page", newPage);
    };

    useEffect(() => {
        const _pageNumber = Math.max(1, parseInt(page, 10));

        const newParams = new URLSearchParams(searchParams);

        if (isNaN(_pageNumber)) {
            newParams.set("page", "1");
        } else {
            updateQuery("page", _pageNumber);
        }

        router.push(`?${newParams.toString()}`);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);
    return (
        <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
            <SkeletonWrapper Loader={<CenteredLoader />} {...{ isLoading }}>
                <Box className="pt-[38px]">
                    <Stack gap={40}>
                        <Stack gap={8}>
                            <Title className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                                Manage Mechanic
                            </Title>
                            <Text className="text-dark2 text-lg leading-[25px] font-normal -tracking-[0.7px]">
                                View, verify, and manage all mechanics on the platform.
                            </Text>
                        </Stack>
                        <SimpleGrid cols={4} className="gap-x-4">
                            <Paper p={24}>
                                <Group gap={24}>
                                    <WrappedMultiUserIcon />
                                    <Stack>
                                        <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                                            {mechanicsData?.total ?? 0}
                                        </Text>
                                        <Text className="text-dark3 text-sm leading-[18px] font-medium -tracking-[1px]">
                                            Total Mechanic
                                        </Text>
                                    </Stack>
                                </Group>
                            </Paper>

                            <Paper p={24}>
                                <Group gap={24}>
                                    <WrappedVerifiedUserIcon />
                                    <Stack>
                                        <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                                            {mechanicsData?.verified ?? 0}
                                        </Text>
                                        <Text className="text-dark3 text-sm leading-[18px] font-medium -tracking-[1px]">
                                            Verified Mechanics
                                        </Text>
                                    </Stack>
                                </Group>
                            </Paper>

                            <Paper p={24}>
                                <Group gap={24}>
                                    <WrappedPendingIcon />
                                    <Stack>
                                        <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                                            {mechanicsData?.pending ?? 0}
                                        </Text>
                                        <Text className="text-dark3 text-sm leading-[18px] font-medium -tracking-[1px]">
                                            Pending Verifications
                                        </Text>
                                    </Stack>
                                </Group>
                            </Paper>

                            <Paper p={24}>
                                <Group gap={24}>
                                    <WrappedRejectedUserIcon />
                                    <Stack>
                                        <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                                            {mechanicsData?.rejected ?? 0}
                                        </Text>
                                        <Text className="text-dark3 text-sm leading-[18px] font-medium -tracking-[1px]">
                                            Rejected Mechanics
                                        </Text>
                                    </Stack>
                                </Group>
                            </Paper>
                        </SimpleGrid>

                        <Stack gap={18}>
                            {mechanicsData?.mechanics?.data?.length ? (
                                <Paper className="bg-white">
                                    <Text className="text-dark2 ml-[37px] py-[21px] text-base leading-[22px] font-normal -tracking-[0.7px]">
                                        All Mechanic
                                    </Text>
                                    <TableWrapper
                                        isLoading={false}
                                        data={mechanicsData?.mechanics?.data}
                                        table={(data) => <MechanicTable data={data} />}
                                        skeletonCol={5}
                                        skeletonRow={10}
                                    />
                                </Paper>
                            ) : (
                                <NoMechanic />
                            )}
                        </Stack>
                    </Stack>
                </Box>
            </SkeletonWrapper>
            <PaginationCard
                page={+page}
                pageSize={mechanicsData?.mechanics?.per_page ?? 0}
                total={mechanicsData?.mechanics?.total ?? 0}
                onChange={handlePageChange}
                showPageItem
            />
        </AnimateComponent>
    );
};

export default ManageMechanicPage;
