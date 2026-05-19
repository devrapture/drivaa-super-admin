/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import Empty from "@/components/common/empty";
import fuelTankIcon from "@/public/icon/fuel tank.svg";
import type { GetUserApiResponse } from "@/types/common";
import { Box, Group, SimpleGrid, Stack, Text } from "@mantine/core";
import { format } from "date-fns";
import Image, { type StaticImageData } from "next/image";
import numeral from "numeral";
import StatsCardNoise from "../stats-card-noise";

interface Props {
    stats?: GetUserApiResponse["data"]["fuel_tracks"];
}

const FuelTrackerTab = ({ stats }: Props) => {
    if (!stats?.entries?.data?.length) return <Empty />;
    return (
        <Stack gap={43}>
            <SimpleGrid className="grid-cols-4 gap-x-9">
                <StatsCardNoise
                    title="Total Amount"
                    value={
                        stats?.total_spend
                            ? `₦ ${numeral(stats?.total_spend).format("0,0")}`
                            : "-"
                    }
                    className="bg-primary"
                />
                <StatsCardNoise
                    title="Total Litres"
                    value={`${stats?.total_liters ? numeral(stats?.total_liters).format("0,0.00") : "-"}`}
                    className="bg-[#FFB054]"
                />
                <StatsCardNoise
                    title="Average Price per LTRs"
                    value={
                        stats?.avg_price_per_liter
                            ? `₦ ${numeral(stats?.avg_price_per_liter).format("0,0")}`
                            : "-"
                    }
                    className="bg-[#FF5555]"
                />
                <StatsCardNoise
                    title="Average Consumption"
                    value={`${stats?.avg_consumption_l_per_100km ?? "-"}`}
                    className="bg-[#134CA2]"
                />
            </SimpleGrid>
            <Box className="border-t-2 border-[#DEE7F8] pt-12">
                <SimpleGrid className="sm:grid-cols-2 sm:gap-[25px] xl:grid-cols-3">
                    {stats?.entries?.data?.map((record, index) => (
                        <Group
                            key={`fuel-purchase-${index}`}
                            className="justify-between border border-[#E2E5E9] px-5 py-2.5 sm:p-5"
                        >
                            <Group className="gap-x-3">
                                <Image src={fuelTankIcon as StaticImageData} alt="" />
                                <Stack gap={2}>
                                    <Text className="text-dark1 text-base leading-[22px] font-medium -tracking-[0.7px]">
                                        {record?.liters} Ltrs
                                    </Text>
                                    <Text className="text-dark3 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                                        ₦ {numeral(record?.price_total).format("0,0")}
                                    </Text>
                                </Stack>
                            </Group>
                            <Text className="text-dark1 text-sm leading-[18px] font-medium -tracking-[1px]">
                                {format(new Date(record?.purchased_at), "do MMMM yyyy")}
                            </Text>
                        </Group>
                    ))}
                </SimpleGrid>
            </Box>
        </Stack>
    );
};

export default FuelTrackerTab;
