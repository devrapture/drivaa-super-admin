import noDateImg from "@/public/images/No Data Illustration.svg";
import { Button, Flex, Paper, Text } from "@mantine/core";
import Image, { type StaticImageData } from "next/image";

type Props = {
  open: () => void;
};

const EmptyAnnouncement = ({ open }: Props) => {
  return (
    <Paper className="py-[136px]">
      <Flex className="flex-col items-center">
        <Image
          src={noDateImg as StaticImageData}
          alt="no-data-illustration"
          width={200}
          height={200}
        />
        <Text className="text-dark1 mt-[27px] mb-2.5 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
          No Announcement yet!
        </Text>
        <Text className="text-dark2 text-sm leading-5 font-normal -tracking-[1px]">
          Create customised announcement and messages here.
        </Text>
        <Button
          onClick={open}
          variant="outline"
          className="text-primary mt-10 h-[45px] w-[120px]"
        >
          Compose
        </Button>
      </Flex>
    </Paper>
  );
};

export default EmptyAnnouncement;
