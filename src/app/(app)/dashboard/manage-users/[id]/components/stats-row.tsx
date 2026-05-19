import { Group, Text } from "@mantine/core";
import numeral from "numeral";

interface Props {
  label: string;
  value?: number | string | null;
}

export function StatRow({ label, value }: Props) {
  const displayValue = value ? `NGN ${numeral(value).format("0,0")}` : "-";

  return (
    <Group className="justify-between text-base leading-[22px] -tracking-[0.7px]">
      <Text className="text-dark2 font-medium">{label}</Text>
      <Text className="text-dark1 font-semibold">{displayValue}</Text>
    </Group>
  );
}
