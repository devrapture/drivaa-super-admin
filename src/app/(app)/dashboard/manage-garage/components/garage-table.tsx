import { cn } from "@/lib/utils";
import type { GarageFetchResponse } from "@/types/common";
import {
  ActionIcon,
  Avatar,
  Badge,
  Flex,
  Menu,
  Stack,
  Table,
  Text,
} from "@mantine/core";
import { garageHeading, getGarageStatus } from "./extras";
import { DotsIcon } from "@/components/icons/dots-icon";
import Link from "next/link";
import { routes } from "@/lib/routes";

type Props = {
  data: GarageFetchResponse["data"];
};

const GarageTable = ({ data }: Props) => {
  const rows = data.map((garage) => (
    <tr key={garage.id}>
      <td className="border-b border-gray-200 px-6 py-4">
        <Flex className="items-center gap-x-1">
          <Avatar src={garage?.logo} size={40} />
          <Stack gap={5}>
            <Text className="text-dark2 text-base font-medium -tracking-[0.7px]">
              {garage?.name}
            </Text>
            <Text className="font-medium text-dark2 -tracking-[1px] text-sm leading-[18px]">
              ID: {garage?.id}
            </Text>
          </Stack>
        </Flex>
      </td>
      <td className="border-b border-gray-200 px-6 py-4 text-left text-sm font-medium text-gray-900">
        {garage?.email}
      </td>
      <td className="border-b border-gray-200 px-6 py-4 text-left text-sm font-medium text-gray-900">
        {garage?.address}
      </td>
      <td className="border-b border-gray-200 px-6 py-4 text-left text-sm font-medium text-gray-900">
        {garage?.services?.length}
      </td>
      <td className="border-b border-gray-200 px-6 py-4 text-left text-sm font-medium text-gray-900">
        <Badge
          className={cn(
            "h-10 text-sm leading-[18px] font-medium -tracking-[1px]",
            getGarageStatus(garage?.status)?.style,
          )}
        >
          {getGarageStatus(garage?.status)?.name}
        </Badge>
      </td>
      <td>
        <Menu trigger="hover">
          <Menu.Target>
            <ActionIcon variant="transparent">
              <DotsIcon />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item>
              <Link href={routes.dashboard.manageGarageById(garage?.id)}>
                View Garage
              </Link>
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </td>
    </tr>
  ));
  return (
    <>
      <Table.ScrollContainer minWidth={0} maxHeight={450}>
        <Table
          highlightOnHover
          stickyHeader
          classNames={{
            th: "bg-[#EFF5FF] text-primary font-semibold h-[67px]",
          }}
        >
          <Table.Thead>
            <Table.Tr>
              {garageHeading.map((heading, index) => (
                <Table.Th key={`garage-table-heading-${index}`}>
                  {heading}
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </>
  );
};

export default GarageTable;

