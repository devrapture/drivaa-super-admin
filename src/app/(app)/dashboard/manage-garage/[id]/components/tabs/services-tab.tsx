import Empty from "@/components/common/empty";
import type { GarageFetchResponseById } from "@/types/common";
import { Box, Stack, Text } from "@mantine/core";

type Props = {
  services?: GarageFetchResponseById["data"]["garage_services"];
};

const ServicesTab = ({ services }: Props) => {
  if (!services?.length) return <Empty />;
  return (
    <>
      <Box className="bg-[#EFF5FF] py-[14px] pl-5">
        <Text className="text-primary text-base leading-[22px] font-semibold -tracking-[0.7px]">
          Service Offered
        </Text>
      </Box>
      <Stack className="divide-y divide-[#EFEFF4]">
        {services?.map((service, index) => (
          <Text
            key={`service-${index}`}
            className="text-dark1 pt-[11px] pb-4 pl-4 text-base leading-[22px] font-medium -tracking-[0.7px]"
          >
            {service?.name}
          </Text>
        ))}
      </Stack>
    </>
  );
};

export default ServicesTab;

