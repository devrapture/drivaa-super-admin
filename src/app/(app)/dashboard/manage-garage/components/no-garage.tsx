import illustration from "@/public/images/undraw_car-repair_wski 1.svg";
import { Paper, Stack, Text } from "@mantine/core";
import Image, { type StaticImageData } from "next/image";

const NoGarage = () => {
    return (
        <Paper radius={15} className="bg-white py-[210px]">
            <Stack gap={27}>
                <Image src={illustration as StaticImageData} alt="" className="mx-auto" />
                <Stack gap={10} align="center">
                    <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                        No Registered Garages yet!
                    </Text>
                    <Text className="mx-auto max-w-[464px] text-center">
                        No garages have been registered yet. Add a new garage to begin
                        managing its details, services, and performance.
                    </Text>
                </Stack>
            </Stack>
        </Paper>
    )
}

export default NoGarage