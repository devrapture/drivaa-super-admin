import Empty from "@/components/common/empty";
import type { GetUserApiResponse } from "@/types/common";
import { Box, Divider, Flex, Stack } from "@mantine/core";
import VehicleDetailRow from "../vehicle-detail-row";

interface Props {
    vehicles?: GetUserApiResponse["data"]["vehicles"];
}

const VehiclesTab = ({ vehicles }: Props) => {
    if (!vehicles?.length) return <Empty />;
    return (
        <Stack gap={22}>
            {vehicles?.map((vehicle) => (
                <Box
                    key={`vehicle-${vehicle?.id}`}
                    className="border-dark4 rounded-[15px] border pt-7 pr-[26px] pb-[31px] pl-[30px]"
                >
                    <Flex className="flex-col gap-x-5 gap-y-[25px] sm:grid-cols-2 sm:flex-row sm:justify-between sm:gap-y-[15px]">
                        <Stack className="flex-1 gap-y-[25px] sm:gap-y-[15px]" gap={25}>
                            <VehicleDetailRow
                                label="Vehicle Identification Number"
                                value={vehicle?.vin}
                            />
                            <VehicleDetailRow label="Make" value={vehicle?.make} />
                            <VehicleDetailRow label="Model" value={vehicle?.model} />
                            <VehicleDetailRow label="Year" value={vehicle?.year} />
                            <VehicleDetailRow label="Color" value={vehicle?.colour} />
                        </Stack>
                        <Divider
                            visibleFrom="sm"
                            orientation="vertical"
                            className="my-auto h-[150px] lg:mx-[56px]"
                        />
                        <Stack className="flex-1 gap-y-[25px] sm:gap-y-[15px]" gap={25}>
                            <VehicleDetailRow
                                label="Energy Type"
                                value={vehicle?.engin_type}
                            />
                            <VehicleDetailRow label="Mileage" value={vehicle?.milage} />
                            <VehicleDetailRow
                                label="Transmission"
                                value={vehicle?.transmission}
                            />
                            <VehicleDetailRow
                                label="Vehicle Plate Number"
                                value={vehicle?.plate_number}
                            />
                            <VehicleDetailRow
                                label="Is Tinted"
                                value={vehicle?.is_tinted ?? "-"}
                            />
                        </Stack>
                    </Flex>
                </Box>
            ))}
        </Stack>
    );
};

export default VehiclesTab;
