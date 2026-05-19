import CenteredLoader from "@/components/common/centered-loader";
import { CalenderIcon } from "@/components/icons/calender-icon";
import { CarFillRedIcon } from "@/components/icons/car-fill-icon";
import { DesignMoneyIcon } from "@/components/icons/design-money-icon";
import { useGetARepair } from "@/hooks/query/use-users";
import { calculateVat, cn, getRepairStatus } from "@/lib/utils";
import {
  Badge,
  Box,
  Divider,
  Flex,
  Group,
  Modal,
  SimpleGrid,
  Stack,
  Text,
  Timeline,
} from "@mantine/core";
import { format, parseISO } from "date-fns";
import numeral from "numeral";
import { useQueryState } from "nuqs";
import StatsItem from "../stats-item";
import { StatRow } from "../stats-row";
import ModelEstimateTable from "../model-estimate-table";

type Props = {
  onClose: () => void;
  opened: boolean;
};

const RepairDetailsModal = ({ onClose, opened }: Props) => {
  const [repairParam] = useQueryState("repair");
  const { data: _repair, isLoading } = useGetARepair({
    variables: { id: repairParam! },
    enabled: !!repairParam,
  });
  const repair = _repair?.[0];

  const totalEstimate = repair?.estimate?.estimate_items?.reduce(
    (acc, item) => acc + Number(item.price),
    0,
  );

  const vatValue = calculateVat(
    repair?.estimate?.estimate_items ?? [],
    repair?.estimate?.vat,
  );
  const totalAmountDue =
    Number(vatValue!) +
    Number(totalEstimate) -
    Number(repair?.estimate?.paid_amount);

  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="xl"
      classNames={{
        body: "pb-5",
      }}
    >
      <>
        {isLoading ? (
          <CenteredLoader />
        ) : (
          <>
            <Group className="justify-between pb-6">
              <Stack gap={3}>
                <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                  Vehicle Plate Number
                </Text>
                <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                  {repair?.vehicle?.plate_number}
                </Text>
              </Stack>

              <SimpleGrid className="grid-cols-2 justify-between gap-y-2.5 pr-2.5 pl-4 lg:px-[13px] xl:grid-cols-3">
                <StatsItem
                  label="Total Estimated"
                  value={
                    totalEstimate
                      ? `NGN ${numeral(totalEstimate).format("0,0")}`
                      : "-"
                  }
                  icon={<DesignMoneyIcon className="text-[#00C247]" />}
                  className="col-span-1"
                />
                <StatsItem
                  label="Amount Paid"
                  value={
                    repair?.estimate?.paid_amount
                      ? `NGN ${numeral(repair?.estimate?.paid_amount).format("0,0")}`
                      : "-"
                  }
                  icon={<DesignMoneyIcon className="text-[#004CE8]" />}
                  className="col-span-1"
                />
                <StatsItem
                  label="Estimated Balance"
                  value={
                    totalAmountDue
                      ? `NGN ${numeral(totalAmountDue).format("0,0")}`
                      : "-"
                  }
                  icon={<DesignMoneyIcon className="text-[#FF3333]" />}
                  className="col-span-2 lg:col-span-1"
                />
              </SimpleGrid>
            </Group>

            <Divider className="border-[#DEE7F8]" />

            <Group className="justify-between">
              <Group gap={60} className="pt-[44px] pb-[45px]">
                <Stack gap={3}>
                  <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                    Vehicle Identification Number
                  </Text>
                  <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                    {repair?.vehicle?.vin}
                  </Text>
                </Stack>
                <Stack gap={3}>
                  <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                    Year
                  </Text>
                  <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                    {repair?.vehicle?.year}
                  </Text>
                </Stack>
                <Stack gap={3}>
                  <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                    Color
                  </Text>
                  <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                    {repair?.vehicle?.colour}
                  </Text>
                </Stack>
                <Group gap={8}>
                  <CalenderIcon className="text-[#FFB054]" />
                  <Stack gap={4}>
                    <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                      Arrival Date
                    </Text>
                    <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                      {repair?.arrival_date
                        ? format(parseISO(repair?.arrival_date), "dd MMM yyyy")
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
                      {repair?.pickup_date
                        ? format(parseISO(repair?.pickup_date), "dd MMM yyyy")
                        : "-"}
                    </Text>
                  </Stack>
                </Group>
              </Group>
            </Group>

            <Divider className="border-[#DEE7F8]" />

            <Flex className="pt-[21px] pb-[27px]">
              <Stack gap={8} className="flex-1">
                <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                  Description
                </Text>
                <Text>{repair?.description}</Text>
              </Stack>
              <Divider
                className="mr-[26px] ml-8 border-[#DEE7F8]"
                orientation="vertical"
              />
              <Stack gap={12} className="flex-1">
                <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                  Service Required
                </Text>
                <Group className="gap-x-[11px] gap-y-2.5">
                  {repair?.services?.map((service, index) => (
                    <Badge
                      key={`services-${index}`}
                      radius={30}
                      className="text-primary h-[21px] bg-[#ECF3FF] text-[10px] leading-[13px] font-medium -tracking-[0.5px]"
                    >
                      {service?.name}
                    </Badge>
                  ))}
                </Group>
              </Stack>
            </Flex>

            <Stack gap={24}>
              <Box className="pl-[13px]">
                <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                  Activity
                </Text>
                <Divider className="mt-[7px] border-[#DEE7F8]" />
              </Box>
              <Timeline
                lineWidth={2}
                active={repair?.status_descriptions?.length}
                bulletSize={10}
                classNames={{
                  itemBullet: "bg-primary border-0",
                }}
              >
                {repair?.status_descriptions?.map((record, index) => (
                  <Timeline.Item
                    key={`repair-item-status-description-${index}`}
                    title={
                      <Group className="justify-between gap-x-[5px]">
                        <Text className="text-dark2 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                          {format(parseISO(record?.created_at), "do MMMM yyyy")}
                        </Text>
                        <Badge
                          radius={80}
                          className={cn(
                            "h-[35px] text-xs leading-[15px] font-medium -tracking-[0.6px]",
                            getRepairStatus(record?.status)?.style,
                          )}
                        >
                          {getRepairStatus(record?.status)?.name}
                        </Badge>
                      </Group>
                    }
                  >
                    <Flex className="gap-x-[17px]">
                      <CarFillRedIcon className="h-9 w-9" />
                      <Text className="flex-1 text-xs leading-[15px] font-medium -tracking-[0.6px] text-black">
                        {record?.description}
                      </Text>
                    </Flex>
                  </Timeline.Item>
                ))}
              </Timeline>
            </Stack>
            {repair?.estimate && (
              <>
                <ModelEstimateTable estimate={repair?.estimate} />
                <Stack gap={16} className="mt-[15px] px-5">
                  <StatRow label="Total Estimated" value={totalEstimate} />
                  <StatRow
                    label="Amount Paid"
                    value={repair?.estimate?.paid_amount}
                  />
                  <StatRow label="Estimate Balance" value={totalAmountDue} />
                  <StatRow
                    label={`VAT(${Number(repair?.estimate?.vat)?.toFixed(1)}%)`}
                    value={vatValue}
                  />
                </Stack>
              </>
            )}
          </>
        )}
      </>
    </Modal>
  );
};

export default RepairDetailsModal;
