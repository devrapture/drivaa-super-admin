import Repeater from "@/components/ui/repeater";
import { Flex, Paper, SimpleGrid, Skeleton, Stack } from "@mantine/core";

const OverviewSkeletonLoader = () => {
    return (
        <SimpleGrid className="gap-y-[15px] lg:grid-cols-3">
            <Repeater count={9}>
                <Paper className="p-6">
                    <Flex className="flex-col gap-y-6 lg:flex-row lg:items-center lg:gap-x-6">
                        {/* icon placeholder */}
                        <Skeleton circle width={40} height={40} />

                        <Stack className="flex-1">
                            {/* value placeholder */}
                            <Skeleton height={28} width="50%" />

                            {/* label placeholder */}
                            <Skeleton height={16} width="70%" />
                        </Stack>
                    </Flex>
                </Paper>
            </Repeater>
        </SimpleGrid>
    )
}

export default OverviewSkeletonLoader