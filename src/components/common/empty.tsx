import noData from "@/public/images/No Data Illustration.svg";
import { Box, Stack, Text } from "@mantine/core";
import Image, { type StaticImageData } from "next/image";

const Empty = () => {
    return (
        <Box className="grid h-[400px] w-full place-items-center">
            <Stack>
                <Image src={noData as StaticImageData} alt="" />
                <Text className="text-dark2 text-center text-sm leading-5 font-normal -tracking-[1px]">
                    Nothing found here
                </Text>
            </Stack>
        </Box>
    );
};

export default Empty;
