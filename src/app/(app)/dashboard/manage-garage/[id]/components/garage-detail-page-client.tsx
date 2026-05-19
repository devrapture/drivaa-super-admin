"use client";
import CenteredLoader from "@/components/common/centered-loader";
import WrappedClipboardIcon from "@/components/icons/wrapped-clipboard-icon";
import WrappedHelmetIcon from "@/components/icons/wrapped-helmet-icon";
import WrappedMoneyTransferIcon from "@/components/icons/wrapped-money-transfer-icon";
import AnimateComponent from "@/components/ui/animate-component";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import { TabTransitionPanel } from "@/components/ui/tab-transistion-panel";
import { useGetGarageById } from "@/hooks/query/use-garage";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { GarageStatus } from "@/types/common";
import {
  Avatar,
  Badge,
  Button,
  Group,
  Paper,
  Rating,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
} from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import { redirect, useParams } from "next/navigation";
import { useQueryState } from "nuqs";
import pluralize from "pluralize";
import { useEffect } from "react";
import { getGarageStatus } from "../../components/extras";
import {
  garageDetailsTabList,
  GarageDetailsTabType,
  isValidGarageDetailsTab,
} from "./extras";
import { StatCard } from "./stats-card";
import ReviewsTab from "./tabs/reviews-tab";

import EmailIcon from "@/components/icons/email-icon";
import InternetIcon from "@/components/icons/internet-icon";
import LocationIcon from "@/components/icons/location-icon";
import Note2Icon from "@/components/icons/note-2-icon";
import PhoneIcon from "@/components/icons/phone-icon";
import EditGarageModal from "./edit-garage-modal";
import ActionModal from "./modal/action-modal";
import RecentRepairsTab from "./tabs/recent-repairs-tab";
import ServicesTab from "./tabs/services-tab";

const GarageDetailPageClient = () => {
  const mounted = useMounted();
  const [tabParam, setTabParam] = useQueryState("tab");
  const [opened, { open, close }] = useDisclosure(false);
  const [editOpened, { open: editOpen, close: editClose }] =
    useDisclosure(false);

  const activeTab = isValidGarageDetailsTab(tabParam!)
    ? tabParam
    : GarageDetailsTabType.Services;

  const { id } = useParams();
  const {
    data: garage,
    isLoading,
    isError,
  } = useGetGarageById({
    variables: { id: id as string },
  });

  const handleTabChange = async (e: string | null) => {
    if (!e) return;
    await setTabParam(e);
  };

  const handleGarageAction = () => {
    open();
  };

  useEffect(() => {
    if (!isValidGarageDetailsTab(tabParam!)) {
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      setTabParam(GarageDetailsTabType.Services);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabParam]);

  if (!isLoading && isError) {
    return redirect(routes.dashboard.manageGarage);
  }
  return (
    <>
      <ActionModal {...{ opened, onClose: close, garage: garage?.garage }} />
      <EditGarageModal
        {...{ opened: editOpened, onClose: editClose, garage: garage?.garage }}
      />
      <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
        <SkeletonWrapper Loader={<CenteredLoader />} {...{ isLoading }}>
          <Stack gap={47} mt={47} mb={36}>
            <Group justify="space-between">
              <PageBreadcrumb
                prevLink={routes.dashboard.manageGarage}
                currentLabel="Garage Details"
                prevLabel="Manage Garage "
              />
              <Group>
                <Button onClick={editOpen}>Edit Garage</Button>
                <Button
                  onClick={handleGarageAction}
                  className={cn({
                    "bg-[#FF3333]": garage?.garage?.status === "active",
                    "bg-[#00C247]": garage?.garage?.status === "inactive",
                  })}
                >
                  {garage?.garage?.status === "active" ? "Suspend" : "Activate"}
                </Button>
              </Group>
            </Group>
            <Stack gap={23}>
              <Paper className="p-[22px]">
                <Stack gap={23}>
                  <Group justify="space-between">
                    <Stack gap={8}>
                      <Group gap={7}>
                        <Avatar src={garage?.garage?.logo} size="md" />
                        <Text className="text-secondary-500 text-xl leading-6 font-bold -tracking-[0.03em]">
                          {garage?.garage?.name}
                        </Text>
                        <Badge
                          className={cn(
                            getGarageStatus(
                              garage?.garage?.status as unknown as GarageStatus,
                            )?.style,
                          )}
                        >
                          {garage?.garage?.status}
                        </Badge>
                      </Group>
                      <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
                        Owned by {garage?.garage?.user?.name}
                      </Text>
                    </Stack>
                    <Group>
                      <Text className="text-dark2 text-xl leading-[25px] -tracking-[0.7px]">
                        <Text
                          inherit
                          span
                          className="text-secondary-500 font-bold"
                        >
                          City:
                        </Text>{" "}
                        {garage?.garage?.city}
                      </Text>
                      <Text className="text-dark2 text-xl leading-[25px] -tracking-[0.7px]">
                        <Text
                          inherit
                          span
                          className="text-secondary-500 font-bold"
                        >
                          State:
                        </Text>{" "}
                        {garage?.garage?.state}
                      </Text>
                    </Group>
                  </Group>
                  <Group className="gap-x-[38px]">
                    <Group gap={8}>
                      <Rating readOnly value={garage?.average_rating} />
                      <Text className="text-dark2 text-sm leading-[21px] font-medium -tracking-[0.02em]">
                        {garage?.average_rating?.toFixed(1)} (
                        {garage?.garage_review?.length} Reviews)
                      </Text>
                    </Group>
                    <Group gap={8}>
                      <Note2Icon className="text-[#004CE8]" />
                      <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1]">
                        { }
                        {pluralize(
                          "Service",
                          garage?.garage_services?.length,
                          true,
                        )}
                      </Text>
                    </Group>
                    <Group gap={6}>
                      <LocationIcon className="text-[#00C247]" />
                      <Text className="text-dark2 text-xs leading-[15px] font-normal">
                        {garage?.garage?.address}
                      </Text>
                    </Group>
                  </Group>

                  <Group gap={15}>
                    <Group gap={7}>
                      <PhoneIcon />
                      <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
                        {garage?.garage?.phone}
                      </Text>
                    </Group>
                    <Group gap={7}>
                      <EmailIcon />
                      <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
                        {garage?.garage?.email}
                      </Text>
                    </Group>
                    {garage?.garage?.website && (
                      <Group gap={7}>
                        <InternetIcon />
                        <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
                          {garage?.garage?.website}
                        </Text>
                      </Group>
                    )}
                  </Group>
                </Stack>
              </Paper>

              <SimpleGrid className="grid-cols-3 gap-x-[25px]">
                <StatCard
                  icon={<WrappedHelmetIcon />}
                  value={garage?.garage_services?.length}
                  label="Total Services"
                />
                <StatCard
                  icon={<WrappedMoneyTransferIcon />}
                  value={
                    <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                      ₦{" "}
                      {Number(garage?.total_earnings)?.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </Text>
                  }
                  label="Total Revenue"
                />
                <StatCard
                  icon={<WrappedClipboardIcon />}
                  value={Number(garage?.total_bookings)?.toLocaleString(
                    "en-US",
                  )}
                  label="Number of Repairs"
                />
              </SimpleGrid>

              <Paper radius={10} className="px-[25px] pt-[25px] pb-[17px]">
                <Tabs
                  value={activeTab}
                  onChange={handleTabChange}
                  variant="pills"
                  classNames={{
                    panel: "pt-[17px]",
                  }}
                  className="settings-tabs"
                >
                  <Tabs.List className="pl-3.5 sm:pl-[30px]">
                    {garageDetailsTabList.map((tab, index) => (
                      <Tabs.Tab
                        key={`garageDetailTabList-${index}`}
                        value={tab.value}
                        className="text-base leading-[22px] font-semibold -tracking-[0.7px]"
                      >
                        {tab.label}
                      </Tabs.Tab>
                    ))}
                  </Tabs.List>
                  <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={GarageDetailsTabType.Services}
                  >
                    <ServicesTab services={garage?.garage_services} />
                  </TabTransitionPanel>

                  <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={GarageDetailsTabType.RecentRepairs}
                  >
                    <RecentRepairsTab repairs={garage?.repairs} />
                  </TabTransitionPanel>
                  
                  <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={GarageDetailsTabType.Reviews}
                  >
                    <ReviewsTab
                      averageRating={garage?.average_rating}
                      reviews={garage?.garage_review}
                    />
                  </TabTransitionPanel>
                </Tabs>
              </Paper>
            </Stack>
          </Stack>
        </SkeletonWrapper>
      </AnimateComponent>
    </>
  );
};

export default GarageDetailPageClient;