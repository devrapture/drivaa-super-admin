import { Group, Paper, Stack, Text } from "@mantine/core";
import React, { isValidElement, type ReactNode } from "react";

interface Props {
  icon: ReactNode;
  value?: string | number | ReactNode;
  label: string;
}

export function StatCard({ icon, value, label }: Props) {
  return (
    <Paper className="p-6">
      <Group gap={24}>
        {icon}
        <Stack gap={6}>
          {isValidElement(value) ? (
            value
          ) : (
            <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
              {value}
            </Text>
          )}
          <Text className="text-dark3 text-sm leading-[18px] font-medium -tracking-[1px]">
            {label}
          </Text>
        </Stack>
      </Group>
    </Paper>
  );
}
