import { DotsIcon } from "@/components/icons/dots-icon";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { GetUsersApiResponse } from "@/types/common";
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
import { format, parseISO } from "date-fns";
import Link from "next/link";
import { useQueryState } from "nuqs";
import { getUserStatus, usersTableHeading } from "./extras";

type Props = {
  data?: GetUsersApiResponse["data"]["data"];
};

const UsersTable = ({ data }: Props) => {
  const [searchParam] = useQueryState("search", {
    defaultValue: "",
  });

  const rows = data
    ?.filter?.((user) =>
      user?.name?.toLowerCase()?.includes(searchParam?.toLowerCase()),
    )
    ?.map((user) => (
      <tr key={user.id} className="border-b border-gray-200">
        <td className="px-6 py-4">
          <Flex className="items-center gap-x-2.5">
            <Avatar src={user?.avatar} size={40} />
            <Stack gap={5}>
              <Text className="text-dark2 text-base leading-[22px] font-medium -tracking-[0.7px]">
                {user?.name}
              </Text>
              <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                {user?.email}
              </Text>
            </Stack>
          </Flex>
        </td>
        <td className="text-dark2 border-b border-gray-200 py-4 text-base font-medium -tracking-[0.7px]">
          {format(parseISO(user?.created_at), "do MMMM yyyy")}
        </td>
        <td className="text-dark2 border-b border-gray-200 py-4 text-base font-medium -tracking-[0.7px]">
          {user?.phone}
        </td>
        <td className="border-b border-gray-200 py-4">
          <Badge
            className={cn(
              "rounded-[200px] px-2 py-[11px] text-sm leading-[18px] font-medium -tracking-[1px]",
              getUserStatus(user?.status)?.className,
            )}
          >
            {user?.status}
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
                <Link href={routes.dashboard.manageUsersById(user?.id)}>
                  View User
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
              {usersTableHeading.map((heading, index) => (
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

export default UsersTable;
