import { Group, Stack, Text } from "@mantine/core";
import type { ReactNode } from "react";

type Props = {
  label: string;
  value?: string | null;
  icon: ReactNode;
  className?: string;
};

const StatsItem = ({ label, value, icon, className }: Props) => {
  return (
    <Group className={className}>
      {icon}
      <Stack gap={4}>
        <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
          {label}
        </Text>
        <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
          {value}
        </Text>
      </Stack>
    </Group>
  );
};

export default StatsItem;
