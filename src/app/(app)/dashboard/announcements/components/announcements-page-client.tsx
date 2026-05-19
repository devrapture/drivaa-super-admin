"use client";
import { DownLineIcon } from "@/components/icons/down-line-icon";
import AnimateComponent from "@/components/ui/animate-component";
import { PaginationCard } from "@/components/ui/pagination";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import { useDeactivateAnnouncement } from "@/hooks/mutate/use-announcement";
import { useGetAnnouncements } from "@/hooks/query/use-announcement";
import { cn } from "@/lib/utils";
import noDateImg from "@/public/images/No Data Illustration.svg";
import type { AnnouncementApiResponse } from "@/types/common";
import {
  Badge,
  Box,
  Button,
  Flex,
  Group,
  Paper,
  ScrollArea,
  Select,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import Image, { type StaticImageData } from "next/image";
import { parseAsInteger, useQueryState } from "nuqs";
import { useState } from "react";
import AnnouncementModal from "./announcement-modal";
import EmptyAnnouncement from "./empty-announcement";
import { announcementStatusOptions } from "./extra";

const AnnouncementsPageClient = () => {
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [announcementItem, setAnnouncementItem] = useState<
    AnnouncementApiResponse["data"] | null
  >(null);
  const mounted = useMounted();
  const [opened, { open, close }] = useDisclosure(false);
  const { isPending, mutate: deactivateAnnouncement } =
    useDeactivateAnnouncement(() => setAnnouncementItem(null));
  const { data: announcements, isLoading, updateQuery } = useGetAnnouncements();
  console.log("announcements", announcements);

  const handlePageChange = async (newPage: number) => {
    await setPage(newPage);
    updateQuery("page", newPage);
  };

  const handleDeactivateAnnouncement = (id: number) => {
    deactivateAnnouncement({
      id,
    });
  };
  return (
    <>
      <AnnouncementModal {...{ opened, onClose: close }} />
      <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
        <Stack className="gap-y-[18px] pt-[38px]">
          <Title className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
            Announcement
          </Title>
          <SkeletonWrapper
            isLoading={isLoading || isPending}
            isEmpty={announcements?.data?.length === 0}
            EmptyComponent={<EmptyAnnouncement {...{ open }} />}
            Loader={
              <SimpleGrid className="h-[calc(100vh-200px)] grid-cols-2 gap-x-[20px]">
                <Skeleton animate={true} className="h-full w-full" />
                <Skeleton animate={true} className="h-full w-full" />
              </SimpleGrid>
            }
          >
            <SimpleGrid className="h-[calc(100vh-200px)] grid-cols-2 gap-x-[20px]">
              <Paper className="pt-[19px] pr-2.5 pl-[9px]">
                <Button
                  onClick={open}
                  variant="outline"
                  className="text-primary ml-auto flex h-[45px] w-[120px]"
                >
                  Compose
                </Button>
                <Box className="mt-5 mb-[15px] w-fit rounded-tl-[10px] bg-[#DEE7F8] px-[30px] py-2.5">
                  <Text className="text-primary text-base leading-[22px] font-semibold -tracking-[0.7px]">
                    All Announcement
                  </Text>
                </Box>
                <ScrollArea className="h-[400px] overflow-y-auto">
                  <Stack gap={15}>
                    {announcements?.data?.map((announcement, index) => (
                      <Stack
                        key={`announcement-${index}`}
                        gap={6}
                        onClick={() => setAnnouncementItem(announcement)}
                        className="cursor-pointer px-2.5 py-[15px] hover:bg-[#F5F5FF]"
                      >
                        <Group justify="space-between">
                          <Text className="text-lg leading-[25px] font-semibold -tracking-[0.7px] text-[#333333] capitalize">
                            All {announcement.receivers}
                          </Text>
                          <Badge
                            className={cn(
                              "px-2 py-1.5 text-sm leading-[18px] font-medium -tracking-[1px]",
                              {
                                "bg-[#00C24733] text-[#00C247]":
                                  announcement?.is_active === "1",
                                "bg-[#D8D8D833] text-[#181A20]":
                                  announcement?.is_active === "0",
                              },
                            )}
                          >
                            {announcement?.is_active === "1"
                              ? "Active"
                              : "Inactive"}
                          </Badge>
                        </Group>
                        <Text className="text-base leading-[22px] font-semibold -tracking-[0.7px] text-[#333333]">
                          {announcement.title}
                        </Text>
                        <Text className="line-clamp-1 text-sm leading-5 font-normal -tracking-[1px] text-[#555555]">
                          {announcement.message}
                        </Text>
                      </Stack>
                    ))}
                  </Stack>
                </ScrollArea>
                <PaginationCard
                  page={+page}
                  pageSize={announcements?.per_page ?? 0}
                  total={announcements?.total ?? 0}
                  onChange={handlePageChange}
                  showPageItem
                />
              </Paper>
              <Paper
                className={cn("px-[26px] pt-[19px]", {
                  "grid place-items-center": !announcementItem,
                })}
              >
                {announcementItem ? (
                  <Stack gap={19}>
                    <Stack>
                      <Text className="text-dark1 text-base font-semibold -tracking-[0.7px]">
                        Status
                      </Text>
                      <Select
                        value={
                          announcementItem?.is_active === "1"
                            ? "activate"
                            : "deactivate"
                        }
                        disabled={announcementItem?.is_active === "0"}
                        data={announcementStatusOptions}
                        rightSection={<DownLineIcon />}
                        rightSectionPointerEvents="none"
                        onChange={() =>
                          handleDeactivateAnnouncement(announcementItem?.id)
                        }
                      />
                    </Stack>
                    <Box>
                      {announcementItem?.image ? (
                        <Image
                          src={announcementItem?.image as string}
                          alt=""
                          width={548}
                          height={232}
                          className="h-[232px] object-cover"
                        />
                      ) : null}
                      <Box className="border border-[#DEE7F8] p-2.5">
                        <Stack gap={22}>
                          <Group className="justify-between">
                            <Text className="text-base font-normal -tracking-[0.7px] text-[#333333] capitalize">
                              <Text
                                inherit
                                span
                                className="text-base font-semibold"
                              >
                                Channel:
                              </Text>{" "}
                              {announcementItem?.destination}
                            </Text>

                            <Text className="text-base font-normal -tracking-[0.7px] text-[#333333] capitalize">
                              <Text
                                inherit
                                span
                                className="text-base font-semibold"
                              >
                                Reciever
                              </Text>{" "}
                              : All {announcementItem?.receivers}
                            </Text>
                          </Group>
                          <Stack>
                            <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                              {announcementItem?.title}
                            </Text>
                            <ScrollArea className="h-[100px]">
                              <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
                                {announcementItem?.message}
                              </Text>
                            </ScrollArea>
                          </Stack>
                        </Stack>
                      </Box>
                    </Box>
                  </Stack>
                ) : (
                  <Flex className="flex-col items-center">
                    <Image
                      src={noDateImg as StaticImageData}
                      alt="no-data-illustration"
                      width={200}
                      height={200}
                    />
                    <Text className="text-dark1 mt-[27px] mb-2.5 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                      No Announcement yet!
                    </Text>
                    <Text className="text-dark2 text-sm leading-5 font-normal -tracking-[1px]">
                      Create customised announcement and messages here.
                    </Text>
                  </Flex>
                )}
              </Paper>
            </SimpleGrid>
          </SkeletonWrapper>
        </Stack>
      </AnimateComponent>
    </>
  );
};

export default AnnouncementsPageClient;
