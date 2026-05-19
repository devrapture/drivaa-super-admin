import Empty from "@/components/common/empty";
import { CalenderIcon } from "@/components/icons/calender-icon";
import { CarFillIcon, CarFillRedIcon } from "@/components/icons/car-fill-icon";
import { CourseIcon } from "@/components/icons/course-icon";
import { cn, getRepairStatus } from "@/lib/utils";
import type { GetUserApiResponse } from "@/types/common";
import {
  Badge,
  Button,
  Divider,
  Flex,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { format, parseISO } from "date-fns";
import { useQueryState } from "nuqs";
import pluralize from "pluralize";
import RepairDetailsModal from "../modal/repair-details-modal";
import RepairEstimateModal from "../modal/repair-estimate-modal";

type Props = {
  repairHistoryData?: GetUserApiResponse["data"]["repairs"];
};

const RepairHistoryTab = ({ repairHistoryData }: Props) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [
    openedEstimateModal,
    { open: openEstimateModal, close: closeEstimateModal },
  ] = useDisclosure(false);
  const [, setRepairParam] = useQueryState("repair");

  const handleOpenRepairDetailsModal = async (
    repair: GetUserApiResponse["data"]["repairs"]["data"][0],
  ) => {
    await setRepairParam(`${repair?.id}`);
    open();
  };

  const handleOpenEstimateModal = async (
    repair: GetUserApiResponse["data"]["repairs"]["data"][0],
  ) => {
    if (!repair?.estimate) return;
    await setRepairParam(`${repair?.id}`);
    openEstimateModal();
  };

  if (!repairHistoryData?.data?.length) return <Empty />;
  return (
    <>
      <RepairEstimateModal
        {...{ opened: openedEstimateModal, onClose: closeEstimateModal }}
      />
      <RepairDetailsModal {...{ opened, onClose: close }} />
      <SimpleGrid className="grid-cols-2 gap-[14px]">
        {repairHistoryData?.data?.map((record, index) => (
          <Paper
            key={`repair-history-${index}`}
            radius={10}
            className="border-dark4 border px-[18px] py-[23px]"
          >
            <Group className="justify-between pb-8">
              <Group gap={12}>
                <CarFillIcon />
                <Stack gap={7}>
                  <Text className="text-dark1 text-base leading-[22px] font-medium -tracking-[0.7px]">
                    {record?.vehicle?.make} {record?.vehicle?.model}
                  </Text>
                  <Text className="text-dark3 text-xs leading-[15px] font-medium -tracking-[0.6px]">
                    {record?.vehicle?.vin}
                  </Text>
                </Stack>
              </Group>

              <Button
                onClick={() => handleOpenEstimateModal(record)}
                variant="transparent"
                className={cn(
                  "ml-auto h-fit w-fit p-0 text-sm leading-[21px] font-medium -tracking-[0.02em] text-[#FF0000]",
                  {
                    "disabled cursor-not-allowed": record?.estimate === null,
                    "text-green-700": record?.estimate !== null,
                  },
                )}
              >
                {record?.estimate !== null ? "View Estimate" : "No Estimate"}
              </Button>
            </Group>

            <Divider className="border-[#DEE7F8]" />
            <Stack gap={29} className="px-2.5 py-8">
              <Group className="justify-between">
                <Group gap={8}>
                  <CourseIcon className="text-dark2" />
                  <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                    {pluralize("Service", record?.services?.length, true)}
                  </Text>
                </Group>
                <Badge
                  radius={80}
                  className={cn(
                    "h-[35px] w-fit text-sm leading-[21px] font-medium -tracking-[0.02em] capitalize",
                    getRepairStatus(record?.status)?.style,
                  )}
                >
                  {getRepairStatus(record?.status)?.name}
                </Badge>
              </Group>
              <Group className="justify-between">
                <Group gap={8}>
                  <CalenderIcon className="text-[#FFB054]" />
                  <Stack gap={4}>
                    <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                      Arrival Date
                    </Text>
                    <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                      {record?.arrival_date
                        ? format(parseISO(record?.arrival_date), "dd MMM yyyy")
                        : "-"}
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
                      {record?.pickup_date
                        ? format(parseISO(record?.pickup_date), "dd MMM yyyy")
                        : "-"}
                    </Text>
                  </Stack>
                </Group>
              </Group>
            </Stack>
            <Divider className="border-[#DEE7F8]" />

            <Stack gap={34} className="pt-8">
              <Text className="text-secondary-500 text-sm leading-[18px] font-semibold -tracking-[1px]">
                Activity
              </Text>

              <Flex gap={10}>
                <CarFillRedIcon />
                <Text className="flex-1 text-xs leading-[15px] font-medium -tracking-[0.6px] text-black">
                  {
                    record?.status_descriptions?.[
                      record?.status_descriptions?.length - 1
                    ]?.description
                  }{" "}
                  <Text
                    span
                    className="text-dark2 text-[8px] leading-2.5 font-normal -tracking-[0.5px] sm:text-[10px] sm:leading-[13px]"
                  >
                    {format(
                      parseISO(
                        // @ts-expect-error unknown error
                        record?.status_descriptions?.[
                          record?.status_descriptions?.length - 1
                        ]?.created_at,
                      ),
                      "do MMMM yyyy",
                    )}
                  </Text>
                </Text>
              </Flex>

              <Button
                variant="transparent"
                onClick={() => handleOpenRepairDetailsModal(record)}
                className="ml-auto h-fit w-fit p-0 text-sm leading-[21px] font-medium -tracking-[0.02em] text-[#FF0000]"
              >
                View Details
              </Button>
            </Stack>
          </Paper>
        ))}
      </SimpleGrid>
    </>
  );
};

export default RepairHistoryTab;
