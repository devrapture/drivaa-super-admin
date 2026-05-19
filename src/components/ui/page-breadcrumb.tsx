import { Group, Text } from "@mantine/core";
import Link from "next/link";
import { ChevronRightIcon } from "../icons/chevron-right-icon";

type Props = {
  prevLink: string;
  prevLabel: string;
  currentLabel: string;
};

const PageBreadcrumb = ({ prevLink, prevLabel, currentLabel }: Props) => {
  return (
    <Group
      gap={8}
      className="text-dark3 text-lg leading-[25px] font-normal -tracking-[0.7px]"
    >
      <Link href={prevLink}>{prevLabel}</Link>
      <ChevronRightIcon />
      <Text inherit className="text-primary font-semibold">
        {currentLabel}
      </Text>
    </Group>
  );
};

export default PageBreadcrumb;
