import { useActivateUser, useSuspendUser } from "@/hooks/mutate/use-user";
import type { GetUserApiResponse } from "@/types/common";
import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useParams } from "next/navigation";
import { getUserAction } from "../extras";

type Props = {
  opened: boolean;
  onClose: () => void;
  user?: GetUserApiResponse["data"]["user"];
};

const UserActionModal = ({ opened, onClose, user }: Props) => {
  const { id } = useParams();
  const status = user?.status;
  const isActive = status === "active";
  const { mutate: activateUser, isPending: isActivatingUser } = useActivateUser(
    id as string,
    onClose,
  );
  const { mutate: deactivateUser, isPending: isDeactivatingUser } =
    useSuspendUser(id as string, onClose);

  const handleAction = () => {
    if (isActive) {
      deactivateUser({ id: Number(id) });
    } else {
      activateUser({ id: Number(id) });
    }
  };

  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="lg"
      classNames={{
        body: "pb-[113px] pt-9 sm:px-10",
      }}
    >
      <Stack gap={30}>
        <Stack gap={23} align="center" className="text-center">
          <Text className="text-2xl leading-[29px] font-bold -tracking-[0.03em] text-[#FF0000]">
            {getUserAction(isActive ? "suspend" : "activate").title}{" "}
            {user?.name}?
          </Text>
          <Text className="text-dark2 text-base leading-[22px] font-medium -tracking-[0.7px]">
            {getUserAction(isActive ? "suspend" : "activate").description}
          </Text>
        </Stack>
        <Group className="justify-center">
          <Button
            loading={isActivatingUser || isDeactivatingUser}
            onClick={handleAction}
            className={
              getUserAction(isActive ? "suspend" : "activate").className
            }
          >
            {getUserAction(isActive ? "suspend" : "activate").buttonText}
          </Button>
          <Button
            onClick={onClose}
            variant="transparent"
            className="text-primary border-primary border"
          >
            Cancel
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};

export default UserActionModal;
