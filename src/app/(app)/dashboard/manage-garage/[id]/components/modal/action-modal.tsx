import {
  useActivateGarage,
  useDeactivateGarage,
} from "@/hooks/mutate/use-garage";
import type { GarageFetchResponseById } from "@/types/common";
import { Box, Button, Group, Modal, Text } from "@mantine/core";
import { useParams } from "next/navigation";
import { getGarageAction } from "../extras";

type Props = {
  opened: boolean;
  onClose: () => void;
  garage?: GarageFetchResponseById["data"]["garage"];
};

const ActionModal = ({ opened, onClose, garage }: Props) => {
  const { id } = useParams();
  const { mutate: activateGarage, isPending: isActivatingGarage } =
    useActivateGarage(id as string, onClose);
  const { mutate: deactivateGarage, isPending: isDeactivatingGarage } =
    useDeactivateGarage(id as string, onClose);

  const status = garage?.status;
  const isActive = status === "active";

  const handleAction = () => {
    if (isActive) {
      deactivateGarage({ id: Number(id) });
    } else {
      activateGarage({ id: Number(id) });
    }
  };
  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="lg"
      classNames={{
        body: "pb-[62px] pt-16 sm:px-10",
      }}
    >
      <Box className="text-center">
        <Text className="text-2xl leading-[29px] font-bold -tracking-[0.03em] text-[#FF0000]">
          {getGarageAction(isActive ? "deactivate" : "activate").title}{" "}
          {garage?.name}?
        </Text>
        <Text className="text-dark2 mt-[23px] mb-[30px] text-base leading-[22px] font-medium -tracking-[0.7px]">
          {getGarageAction(isActive ? "deactivate" : "activate").description}
        </Text>
        <Group className="justify-center">
          <Button
            loading={isActivatingGarage || isDeactivatingGarage}
            onClick={handleAction}
            className={
              getGarageAction(isActive ? "deactivate" : "activate").className
            }
          >
            {getGarageAction(isActive ? "deactivate" : "activate").buttonText}
          </Button>
          <Button
            variant="transparent"
            className="text-primary border-primary border"
            onClick={onClose}
          >
            Cancel
          </Button>
        </Group>
      </Box>
    </Modal>
  );
};

export default ActionModal;

