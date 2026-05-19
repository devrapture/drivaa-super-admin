import { Flex, Paper, Stack, Text } from "@mantine/core";
import type { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  value?: number | string;
  label: string;
};

const StatsCard = ({ icon, value, label }: Props) => {
  return (
    <Paper className="p-6">
      <Flex className="flex-col gap-y-6 lg:flex-row lg:items-center lg:gap-x-6">
        {icon}
        <Stack>
          <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.007em]">
            {value}
          </Text>
          <Text className="text-dark3 text-sm font-medium -tracking-[1px]">
            {label}
          </Text>
        </Stack>
      </Flex>
    </Paper>
  );
};

export default StatsCard;
