import Empty from "@/components/common/empty";
import type { GetUserApiResponse } from "@/types/common";
import { Avatar, Badge, Group, Paper, SimpleGrid, Stack, Text } from "@mantine/core";
import { format, parseISO } from "date-fns";

type Props = {
    bookings?: GetUserApiResponse["data"]["bookings"];
};

const BookingsTab = ({ bookings }: Props) => {
    if (!bookings?.data?.length) return <Empty />;
    return (
        <Stack gap={20}>
            {bookings?.data?.map((booking) => (
                <Paper
                    key={`booking-${booking?.id}`}
                    radius={15}
                    className="border-dark4 border py-8 pr-[56px] pl-[33px]"
                >
                    <Stack gap={41}>
                        <Group className="justify-between">
                            <Stack gap={10}>
                                <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                                    Garage Information
                                </Text>
                                <Group gap={8}>
                                    <Avatar src={booking?.garage?.logo} size="md" />
                                    <Stack gap={6}>
                                        <Text className="text-dark2 text-sm leading-[18px] font-semibold -tracking-[1px]">
                                            {booking?.garage?.name}
                                        </Text>
                                        <Text className="text-dark3 text-xs leading-[15px] font-normal -tracking-[0.01em]">
                                            {booking?.garage?.address}
                                        </Text>
                                    </Stack>
                                </Group>
                            </Stack>
                            <Group gap={102}>
                                <Stack gap={25}>
                                    <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                                        Vehicle
                                    </Text>
                                    <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                                        {booking?.vehicle?.make} {booking?.vehicle?.model}
                                        {"  "}
                                        <Text
                                            span
                                            className="text-dark3 text-sm leading-5 font-normal -tracking-[1px]"
                                        >
                                            {booking?.vehicle?.vin}
                                        </Text>
                                    </Text>
                                </Stack>
                                <Stack gap={11}>
                                    <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                                        Appointment Date
                                    </Text>
                                    <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                                        {format(
                                            parseISO(booking?.appointment_date),
                                            "do MMMM yyyy",
                                        )}
                                    </Text>
                                </Stack>
                            </Group>
                        </Group>

                        <SimpleGrid className="grid-cols-2">
                        <Stack gap={10}>
                            <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                                Service Required
                            </Text>
                            <Group className="gap-x-2.5 gap-y-[3px]">
                                {booking?.services?.map((service) => (
                                    <Badge
                                        key={`service-${service?.id}`}
                                        radius={30}
                                        className="text-primary h-[21px] bg-[#ECF3FF] text-[10px] leading-[13px] font-medium -tracking-[0.5px]"
                                    >
                                        {service?.name}
                                    </Badge>
                                ))}
                            </Group>
                        </Stack>
                        </SimpleGrid>
                    </Stack>
                </Paper>
            ))}
        </Stack>
    );
};

export default BookingsTab;
