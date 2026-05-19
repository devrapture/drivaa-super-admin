"use client";
import CenteredLoader from "@/components/common/centered-loader";
import AnimateComponent from "@/components/ui/animate-component";
import { PaginationCard } from "@/components/ui/pagination";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import TableWrapper from "@/components/ui/table-wrapper";
import { useGetPosts } from "@/hooks/query/use-blog";
import { Button, Group, Paper, SimpleGrid, Stack, Text } from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import CreateDailyTipModal from "./create-daily-tip-modal";
import NoPosts from "./no-posts";
import PostTable from "./post-table";
import WrappedScheduleIcon from "@/components/icons/wrapped-schedule-icon";
import WrappedVisibilityIcon from "@/components/icons/wrapped-visibility-icon";
import WrappedClipboardIcon from "@/components/icons/wrapped-clipboard-icon";

const DailyTipsPageClient = () => {
    const mounted = useMounted();
    const [opened, { open, close }] = useDisclosure(false);
    const { data: postsData, isLoading, updateQuery } = useGetPosts();
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get("page") ?? "1";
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
        <>
            <CreateDailyTipModal {...{ opened, onClose: close }} />
            <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
                <SkeletonWrapper Loader={<CenteredLoader />} {...{ isLoading }}>
                    <Group className="mb-[30px] justify-between pt-[38px]">
                        <Stack gap={8}>
                            <Text className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                                Daily Car Tips
                            </Text>
                            <Text className="text-dark2 text-lg leading-[25px] font-normal -tracking-[0.7px]">
                                Manage and monitor all registered garages
                            </Text>
                        </Stack>
                        <Button onClick={open} className="w-[200px]">
                            Add New Tip
                        </Button>
                    </Group>

                    <SimpleGrid cols={3} className="gap-[25px] mb-[18px]">
                        <Paper p={24}>
                            <Group gap={24}>
                                <WrappedScheduleIcon />
                                <Stack>
                                    <Text className="font-bold text-2xl -tracking-[0.03em] leading-[29px] text-dark1">{postsData?.total ?? 0}</Text>
                                    <Text className="text-dark3 font-medium text-sm leading-[18px] -tracking-[1px]">Total Tips</Text>
                                </Stack>
                            </Group>
                        </Paper>
                        <Paper p={24}>
                            <Group gap={24}>
                                <WrappedVisibilityIcon />
                                <Stack>
                                    <Text className="font-bold text-2xl -tracking-[0.03em] leading-[29px] text-dark1">{postsData?.published ?? 0}</Text>
                                    <Text className="text-dark3 font-medium text-sm leading-[18px] -tracking-[1px]">Number of Published Tips</Text>
                                </Stack>
                            </Group>
                        </Paper>
                        <Paper p={24}>
                            <Group gap={24}>
                                <WrappedClipboardIcon />
                                <Stack>
                                    <Text className="font-bold text-2xl -tracking-[0.03em] leading-[29px] text-dark1">{postsData?.draft ?? 0}</Text>
                                    <Text className="text-dark3 font-medium text-sm leading-[18px] -tracking-[1px]">Number of Draft Tips</Text>
                                </Stack>
                            </Group>
                        </Paper>
                    </SimpleGrid>
                    <Stack gap={18}>
                        {postsData?.posts?.data?.length ? (
                            <Paper className="bg-white">
                                <Text className="text-dark2 ml-[37px] py-[21px] text-base leading-[22px] font-normal -tracking-[0.7px]">
                                    All Tips
                                </Text>
                                <TableWrapper
                                    isLoading={false}
                                    data={postsData?.posts?.data}
                                    table={(data) => <PostTable data={data} />}
                                    skeletonCol={5}
                                    skeletonRow={10}
                                />
                            </Paper>
                        ) : (
                            <NoPosts />
                        )}
                    </Stack>
                </SkeletonWrapper>
                <PaginationCard
                    page={+page}
                    pageSize={postsData?.posts?.per_page ?? 0}
                    total={postsData?.posts?.total ?? 0}
                    onChange={handlePageChange}
                    showPageItem
                />
            </AnimateComponent>
        </>
    );
};

export default DailyTipsPageClient;
