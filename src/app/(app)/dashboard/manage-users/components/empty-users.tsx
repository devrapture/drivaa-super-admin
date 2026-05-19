import team from "@/public/images/team.svg";
import { Paper, Stack, Text } from "@mantine/core";
import type { StaticImageData } from "next/image";
import Image from "next/image";

const EmptyUsers = () => {
    return (
        <Paper className="py-[204px]">
            <Stack gap={27} align="center">
                <Image src={team as StaticImageData} alt="team" />
                <Stack gap={10} align="center">
                    <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                        No Users Yet!
                    </Text>
                    <Text className="mx-auto max-w-[464px] text-center">
                        Your user list is empty. Onboard users to start managing their
                        accounts and activities.
                    </Text>
                </Stack>
            </Stack>
        </Paper>
    );
};

export default EmptyUsers;
