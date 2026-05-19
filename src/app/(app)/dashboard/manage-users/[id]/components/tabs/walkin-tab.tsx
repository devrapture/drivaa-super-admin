"use client";
import Empty from "@/components/common/empty";
import { CalenderIcon } from "@/components/icons/calender-icon";
import { CarFillIcon } from "@/components/icons/car-fill-icon";
import { CourseIcon } from "@/components/icons/course-icon";
import { cn, getJobOrderStatus } from "@/lib/utils";
import type { GetUserApiResponse } from "@/types/common";
import {
  Badge,
  Button,
  Divider,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { format, parseISO } from "date-fns";
import { useQueryState } from "nuqs";
import { useState } from "react";
import ViewVehicleChecklistModal from "../modal/view-vehicle-checklist-modal";
import ViewWalkinDetailsModal from "../modal/view-walkin-details-modal";

type Props = {
  walkins?: GetUserApiResponse["data"]["walkins"];
};

const WalkinTab = ({ walkins }: Props) => {
  const [checklist, setChecklist] = useState("");
  const [, setWalkinParam] = useQueryState("walkin");

  const [opened, { open, close }] = useDisclosure(false);
  const [
    opendWalkinDetails,
    { open: opendWalkinDetailsModal, close: closeWalkinDetailsModal },
  ] = useDisclosure(false);

  const handleOpenChecklistModal = (checklist: string) => {
    setChecklist(checklist);
    open();
  };

  const handleOpenWalkinDetailsModal = async (
    walkin: GetUserApiResponse["data"]["walkins"]["data"][0],
  ) => {
    await setWalkinParam(`${walkin?.id}`);
    opendWalkinDetailsModal();
  };

  if (!walkins?.data?.length) return <Empty />;

  return (
    <>
      <ViewVehicleChecklistModal {...{ opened, onClose: close, checklist }} />
      <ViewWalkinDetailsModal
        {...{ opendWalkinDetails, onClose: closeWalkinDetailsModal }}
      />
      <SimpleGrid className="grid-cols-2 gap-[19px]">
        {walkins?.data?.map((walkin, index) => (
          <Paper
            key={`walkin-${index}`}
            radius={10}
            className="border-dark4 border px-[6px] py-[23px]"
          >
            <Group className="justify-between px-3 pb-5">
              <Group gap={12}>
                <CarFillIcon />
                <Stack gap={7}>
                  <Text className="text-dark1 text-base leading-[22px] font-medium -tracking-[0.7px]">
                    {walkin?.vehicle?.make} {walkin?.vehicle?.model}
                  </Text>
                  <Text className="text-dark3 text-xs leading-[15px] font-medium -tracking-[0.6px]">
                    {walkin?.vehicle?.vin}
                  </Text>
                </Stack>
              </Group>
              <Button
                onClick={() => handleOpenWalkinDetailsModal(walkin)}
                variant="transparent"
                className="h-fit w-fit px-0 text-sm font-medium -tracking-[0.02em] text-[#FF0000]"
              >
                View Details
              </Button>
            </Group>

            <Divider className="border-[#DEE7F8]" />
            <Group className="justify-between px-3 py-5">
              <Button
                onClick={() =>
                  handleOpenChecklistModal(walkin?.vehicle_checklist)
                }
                leftSection={<CourseIcon className="text-primary" />}
                variant="transparent"
                className="text-primary w-fit p-0 text-sm leading-[18px] font-medium -tracking-[1px] underline"
              >
                View Vehicle Checklist
              </Button>
              <Badge
                radius={80}
                className={cn(
                  "h-[35px] w-fit text-sm leading-[21px] font-medium -tracking-[0.02em] capitalize",
                  getJobOrderStatus(walkin?.status)?.style,
                )}
              >
                {getJobOrderStatus(walkin?.status)?.name}
              </Badge>
            </Group>

            <Divider className="border-[#DEE7F8]" />
            <Group className="justify-between px-3 py-5">
              <Group gap={8}>
                <CalenderIcon className="text-[#FFB054]" />
                <Stack gap={4}>
                  <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                    Arrival Date
                  </Text>
                  <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                    {format(parseISO(walkin?.date_arrived), "dd MMM yyyy")}
                  </Text>
                </Stack>
              </Group>
              <Group gap={8}>
                <CalenderIcon className="text-[#004CE8]" />
                <Stack gap={4}>
                  <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                    Expected Delivery
                  </Text>
                  <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                    {walkin?.date_delivered
                      ? format(parseISO(walkin?.date_delivered), "dd MMM yyyy")
                      : "-"}
                  </Text>
                </Stack>
              </Group>
            </Group>
            <Divider className="border-[#DEE7F8]" />

            <Group className="justify-between px-3 pt-5">
              <Stack gap={5}>
                <Text className="text-secondary-500 text-base leading-[22px] font-semibold -tracking-[0.7px]">
                  Car Received by
                </Text>
                <Text className="text-dark2 text-sm font-normal -tracking-[1px]">
                  Workshop Manager - {walkin?.received_by}
                </Text>
              </Stack>
              <Stack gap={5}>
                <Text className="text-secondary-500 text-base leading-[22px] font-semibold -tracking-[0.7px]">
                  Car Delivered by
                </Text>
                <Text className="text-dark2 text-sm font-normal -tracking-[1px]">
                  {walkin?.delivered_by ?? "-"}
                </Text>
              </Stack>
            </Group>
          </Paper>
        ))}
      </SimpleGrid>
    </>
  );
};

export default WalkinTab;

