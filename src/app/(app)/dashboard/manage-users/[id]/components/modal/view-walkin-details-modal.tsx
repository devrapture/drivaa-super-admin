import CenteredLoader from "@/components/common/centered-loader";
import { CalenderIcon } from "@/components/icons/calender-icon";
import { CarFillRedIcon } from "@/components/icons/car-fill-icon";
import { useGetAWalkin } from "@/hooks/query/use-users";
import { cn, getJobOrderStatus } from "@/lib/utils";
import {
  Badge,
  Box,
  Divider,
  Group,
  Modal,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { format, parseISO } from "date-fns";
import { useQueryState } from "nuqs";

type Props = {
  opendWalkinDetails: boolean;
  onClose: () => void;
};

const ViewWalkinDetailsModal = ({
  opendWalkinDetails,
  onClose,
}: Props) => {
  const [walkinParam,] = useQueryState("walkin");

  const { data: walkin, isLoading } = useGetAWalkin({
    variables: { id: walkinParam! },
    enabled: !!walkinParam,
  });
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const checklistData = JSON.parse(walkin?.vehicle_checklist ?? "{}");

  return (
    <Modal
      {...{ opened: opendWalkinDetails, onClose }}
      radius={15}
      size="xl"
      classNames={{
        body: "pb-5",
      }}
    >
      <>
        {
          isLoading ? <CenteredLoader /> : <>
            <Stack gap={45} className="pr-[17px] pl-3">
              <Group className="justify-between">
                <Group gap={85}>
                  <Group className="gap-x-5">
                    <CarFillRedIcon className="h-[60px] w-[60px]" />
                    <Text className="text-2xl leading-6 font-bold -tracking-[0.007em] text-[#002050] uppercase">
                      {walkin?.vehicle?.make} {walkin?.vehicle?.model}
                    </Text>
                  </Group>

                  <Stack gap={3}>
                    <Text className="text-secondary-400 text-base leading-[22px] font-normal -tracking-[0.7px]">
                      Vehicle Plate Number
                    </Text>
                    <Text className="text-dark1 text-base font-medium -tracking-[0.7px]">
                      {walkin?.vehicle?.plate_number ?? "---"}
                    </Text>
                  </Stack>
                </Group>
                {walkin?.status && (
                  <Badge
                    radius={80}
                    className={cn(
                      "h-[35px] w-fit text-sm leading-[21px] font-medium -tracking-[0.02em] capitalize",
                      getJobOrderStatus(walkin?.status)?.style,
                    )}
                  >
                    {getJobOrderStatus(walkin?.status)?.name}
                  </Badge>
                )}
              </Group>
              <Group className="justify-between">
                <Stack gap={5}>
                  <Text className="text-secondary-500 text-base leading-[22px] font-semibold -tracking-[0.7px]">
                    Car Received by
                  </Text>
                  <Text className="text-dark2 text-sm font-normal -tracking-[1px]">
                    Workshop Manager - {walkin?.received_by}
                  </Text>
                </Stack>
                <Group gap={39}>
                  <Group gap={8}>
                    <CalenderIcon className="text-[#FFB054]" />
                    <Stack gap={4}>
                      <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                        Arrival Date
                      </Text>
                      <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                        {walkin?.date_arrived
                          ? format(parseISO(walkin?.date_arrived), "dd MMM yyyy")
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
                        {walkin?.date_delivered
                          ? format(parseISO(walkin?.date_delivered), "dd MMM yyyy")
                          : "-"}
                      </Text>
                    </Stack>
                  </Group>
                </Group>
              </Group>
            </Stack>
            <Divider className="mt-[22px] border-[#DEE7F8]" />
            <Stack gap={8} className="pt-[34px] pr-[15px] pb-[37px] pl-[14px]">
              <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                Customer’s Request
              </Text>
              <Text>{walkin?.customer_request}</Text>
            </Stack>
            <Divider className="border-[#DEE7F8]" />
            <Stack className="pt-[37px] pr-[30px] pl-[14px]">
              <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                Vehicle Checklist
              </Text>

              {!walkin ? (
                <></>
              ) : (
                <>
                  <SimpleGrid className="sm:grid-cols-2 lg:grid-cols-3">
                    {/* eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call */}
                    {checklistData?.map(
                      (
                        //  @ts-expect-error type error
                        { label, value },
                        //  @ts-expect-error type error

                        idx,
                      ) => (
                        <Stack gap={10} key={`vehicle-checklist-${idx}`}>
                          <Text className="text-dark1 text-sm leading-[18px] font-semibold -tracking-[1px]">
                            {label}
                          </Text>

                          <Stack gap={5}>
                            {/* eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call */}
                            {value?.map(
                              // @ts-expect-error type error
                              (item, index) => (
                                <Box
                                  key={`vehicle-checklist-value-${index}`}
                                  className="text-dark2 w-fit rounded-[30px] bg-[#F4F4F4] px-2.5 py-2 text-[10px] leading-[13px] font-medium -tracking-[0.5px]"
                                >
                                  {item}
                                </Box>
                              ),
                            )}
                          </Stack>
                        </Stack>
                      ),
                    )}
                  </SimpleGrid>
                </>
              )}
            </Stack></>
        }

      </>
    </Modal>
  );
};

export default ViewWalkinDetailsModal;

