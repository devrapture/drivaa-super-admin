import CenteredLoader from "@/components/common/centered-loader";
import { useGetARepair } from "@/hooks/query/use-users";
import { Modal } from "@mantine/core";
import { useQueryState } from "nuqs";
import ModelEstimateTable from "../model-estimate-table";

type Props = {
  onClose: () => void;
  opened: boolean;
};

const RepairEstimateModal = ({ onClose, opened }: Props) => {
  const [repairParam] = useQueryState("repair");
  const { data: _repair, isLoading } = useGetARepair({
    variables: { id: repairParam! },
    enabled: !!repairParam,
  });
  const repair = _repair?.[0];
  if (!repair?.estimate && !isLoading) onClose();
  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="xl"
      classNames={{
        body: "pb-5",
      }}
      title="Estimate"
    >
      <>
        {isLoading ? (
          <CenteredLoader />
        ) : (
          // @ts-expect-error type error
          <ModelEstimateTable estimate={repair?.estimate} />
        )}
      </>
    </Modal>
  );
};

export default RepairEstimateModal;
