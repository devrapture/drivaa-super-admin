import { cn } from "@/lib/utils";
import { Paper, Stack, Text } from "@mantine/core";

type Props = {
  title: string;
  value: string;
  className?: string;
};

const StatsCardNoise = ({ title, value, className }: Props) => {
  return (
    <Paper
      radius={10}
      className={cn(
        "bg-[url('/images/Noise.svg')] bg-cover bg-no-repeat py-6 pl-[33px] text-white",
        className,
      )}
    >
      <Stack gap={8} className="relative z-10">
        <Text className="text-xs leading-[15px] font-normal -tracking-[0.6px]">
          {title}
        </Text>
        <Text className="text-2xl leading-[29px] font-bold -tracking-[0.007em]">
          {value}
        </Text>
      </Stack>
    </Paper>
  );
};

export default StatsCardNoise;
