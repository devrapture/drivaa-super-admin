import Empty from "@/components/common/empty";
import { cn } from "@/lib/utils";
import type { GarageFetchResponseById } from "@/types/common";
import {
  Badge,
  Box,
  Card,
  Group,
  ScrollArea,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { format, parseISO } from "date-fns";
import { getRepairStatus, type RepairStatus } from "../extras";

type Props = {
  repairs?: GarageFetchResponseById["data"]["repairs"];
};

const RecentRepairsTab = ({ repairs }: Props) => {
  if (!repairs?.length) return <Empty />;
  return (
    <Stack
      gap={15}
      className="rounded-[8px] border border-[#F5F5F5] pt-[21px] pr-9 pb-[17px] pl-[37px]"
    >
      <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
        Latest Customer Repairs and their Status
      </Text>
      <Stack gap={30}>
        {repairs?.map((repair) => (
          <Card key={`repairs-${repair?.id}`} className="border-dark4 border">
            <Card.Section className="bg-[#EFF5FF] py-2.5 pr-[30px] pl-[25px]">
              <Group className="justify-between">
                <Text className="text-primary text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                  Repair
                </Text>
                <Badge
                  className={cn(
                    "rounded-[200px] px-2 py-[11px] text-sm leading-[18px] font-medium -tracking-[1px]",
                    getRepairStatus(repair?.status as RepairStatus)?.style,
                  )}
                >
                  {repair?.status}
                </Badge>
              </Group>
            </Card.Section>
            <Box className="pt-[11px] pb-[30px]">
              <SimpleGrid className="grid-cols-3">
                <Stack gap={15}>
                  <Stack gap={7}>
                    <Text className="text-secondary-400 leading-[22px] font-normal -tracking-[0.7px]">
                      Arrival Date
                    </Text>
                    <Stack gap={1}>
                      <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                        {format(parseISO(repair?.arrival_date), "do MMMM yyyy")}
                      </Text>
                      <Text className="text-dark3 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                        {format(parseISO(repair?.arrival_date), "hh:mm a")}
                      </Text>
                    </Stack>
                  </Stack>
                  <Stack gap={7}>
                    <Text className="text-secondary-400 leading-[22px] font-normal -tracking-[0.7px]">
                      Delivery Date
                    </Text>
                    <Stack gap={1}>
                      <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                        {repair?.pickup_date
                          ? format(
                            parseISO(repair?.pickup_date),
                            "do MMMM yyyy",
                          )
                          : "-"}
                      </Text>
                      <Text className="text-dark3 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                        {repair?.pickup_date
                          ? format(parseISO(repair?.pickup_date), "hh:mm a")
                          : "-"}
                      </Text>
                    </Stack>
                  </Stack>
                </Stack>

                <Stack gap={15}>
                  <Stack gap={7}>
                    <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                      Vehicle
                    </Text>
                    <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                      {repair?.vehicle?.make} {repair?.vehicle?.model}{" "}
                      {repair?.vehicle?.year}
                    </Text>
                  </Stack>
                  <Stack gap={7}>
                    <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                      Vehicle Plate Number
                    </Text>
                    <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                      {repair?.vehicle?.plate_number} {repair?.vehicle?.model}{" "}
                      {repair?.vehicle?.year}
                    </Text>
                  </Stack>
                  <Stack gap={7}>
                    <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                      Vehicle Identification Number
                    </Text>
                    <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                      {repair?.vehicle?.plate_number}{" "}
                      {repair?.vehicle?.model}{" "}
                    </Text>
                  </Stack>
                </Stack>

                <Stack gap={15}>
                  <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                    List of Service offered
                  </Text>
                  <ScrollArea className="h-[200px]">
                    <Stack gap={15}>
                      {repair?.services?.map((service) => (
                        <Text
                          key={`service-${service?.id}`}
                          className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]"
                        >
                          {service?.name}
                        </Text>
                      ))}
                    </Stack>
                  </ScrollArea>
                </Stack>
              </SimpleGrid>
            </Box>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
};

export default RecentRepairsTab;
