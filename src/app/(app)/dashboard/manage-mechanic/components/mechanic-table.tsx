"use client";

import { DotsIcon } from "@/components/icons/dots-icon";
import { EyeLight } from "@/components/icons/eye";
import {
  useApproveMechanic,
  useRejectMechanic,
} from "@/hooks/mutate/use-mechanic";
import { cn } from "@/lib/utils";
import type { GetMechanicsApiResponse } from "@/types/common";
import {
  ActionIcon,
  Avatar,
  Badge,
  Group,
  Menu,
  Table,
  Text,
} from "@mantine/core";
import { format, parseISO } from "date-fns";
import { useRouter } from "next/navigation";
import { mechanicsTableHeading } from "./extras";

type Props = {
  data: GetMechanicsApiResponse["data"]["mechanics"]["data"];
};

const MechanicTable = ({ data }: Props) => {
  const router = useRouter();

  const rows = data?.map((mechanic, index) => (
    <MechanicTableRow
      key={mechanic?.id}
      dataLength={data?.length ?? 0}
      index={index}
      mechanic={mechanic}
      onViewDetails={() =>
        router.push(`/dashboard/manage-mechanic/${mechanic?.id}`)
      }
    />
  ));
  return (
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
            {mechanicsTableHeading.map((heading, index) => (
              <Table.Th
                key={`post-table-heading-${index}`}
                className={cn({
                  "pl-6": index === 0,
                })}
              >
                {heading}
              </Table.Th>
            ))}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
};

export default MechanicTable;

type MechanicRowProps = {
  dataLength: number;
  index: number;
  mechanic: GetMechanicsApiResponse["data"]["mechanics"]["data"][number];
  onViewDetails: VoidFunction;
};

const MechanicTableRow = ({
  dataLength,
  index,
  mechanic,
  onViewDetails,
}: MechanicRowProps) => {
  const { mutate: approveMechanic, isPending: isApproving } =
    useApproveMechanic(String(mechanic?.id ?? ""));
  const { mutate: rejectMechanic, isPending: isRejecting } = useRejectMechanic(
    String(mechanic?.id ?? ""),
  );
  const isApproved = mechanic?.status === "approved";
  const isRejected = mechanic?.status === "rejected";
  const isMutating = isApproving || isRejecting;

  return (
    <tr
      className={cn("border-b border-[#F5F5F5]", {
        "border-0": index === dataLength - 1,
      })}
    >
      <td className="py-4 pl-5">
        <Group>
          {mechanic?.user?.avatar ? (
            <Avatar src={mechanic?.user?.avatar} size={40} />
          ) : null}
          <Text className="text-dark2 text-base leading-[22px] font-medium -tracking-[0.7px]">
            {mechanic?.user?.name}
          </Text>
        </Group>
      </td>
      <td className="text-dark2 text-base leading-[22px] font-medium -tracking-[0.7px]">
        {mechanic?.specialization}
      </td>
      <td>
        <Badge
          className={cn(
            "h-10 text-sm leading-[18px] font-medium -tracking-[1px] capitalize",
            {
              "bg-[#00C2471A] text-[#00C247]": mechanic?.status === "approved",
              "bg-[#FFB05433] text-[#FFB054]": mechanic?.status === "pending",
              "bg-[#FF33331A] text-[#FF3333]": mechanic?.status === "rejected",
            },
          )}
        >
          {mechanic?.status}
        </Badge>
      </td>
      <td className="text-dark2 text-base leading-[22px] font-medium -tracking-[0.7px]">
        {mechanic?.created_at
          ? format(parseISO(mechanic?.created_at), "do MMMM yyyy")
          : "-"}
      </td>
      <td>
        <Menu trigger="hover" shadow="md" width={220}>
          <Menu.Target>
            <ActionIcon variant="transparent" loading={isMutating}>
              <DotsIcon />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown className="rounded-none border-0 p-2">
            <Menu.Item
              leftSection={<AcceptVerificationIcon />}
              className="text-sm leading-[18px] font-medium -tracking-[1px] text-[#00C247]"
              disabled={isApproved || isMutating}
              onClick={() => approveMechanic({ id: Number(mechanic?.id) })}
            >
              Accept Verification
            </Menu.Item>
            <Menu.Item
              leftSection={<RejectVerificationIcon />}
              className="text-sm leading-[18px] font-medium -tracking-[1px] text-[#C00F0C]"
              disabled={isRejected || isMutating}
              onClick={() => rejectMechanic({ id: Number(mechanic?.id) })}
            >
              Reject Verification
            </Menu.Item>
            <Menu.Item
              leftSection={<EyeLight className="text-[#747474]" />}
              className="text-sm leading-[18px] font-medium -tracking-[1px] text-[#4A4A4A]"
              onClick={onViewDetails}
            >
              View Mechanic Details
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </td>
    </tr>
  );
};

const AcceptVerificationIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16.5 9C16.5 4.85786 13.1421 1.5 9 1.5C4.85786 1.5 1.5 4.85786 1.5 9C1.5 13.1421 4.85786 16.5 9 16.5C13.1421 16.5 16.5 13.1421 16.5 9Z"
      stroke="#00C247"
    />
    <path
      d="M6 9.375L7.875 11.25L12 6.75"
      stroke="#00C247"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RejectVerificationIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16.5 9C16.5 4.85786 13.1421 1.5 9 1.5C4.85786 1.5 1.5 4.85786 1.5 9C1.5 13.1421 4.85786 16.5 9 16.5C13.1421 16.5 16.5 13.1421 16.5 9Z"
      stroke="#FF3333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.2496 11.25L6.75 6.75M6.75048 11.25L11.25 6.75"
      stroke="#FF3333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
