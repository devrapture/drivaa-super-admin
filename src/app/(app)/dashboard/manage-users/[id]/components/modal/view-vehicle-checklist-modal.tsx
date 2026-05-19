/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Box, Modal, SimpleGrid, Stack, Text } from "@mantine/core";

type Props = {
  opened: boolean;
  onClose: () => void;
  checklist: string;
};

const ViewVehicleChecklistModal = ({ opened, onClose, checklist }: Props) => {
  if (!checklist) {
    return null;
  }
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const checklistData = JSON.parse(checklist ?? "{}");
  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="lg"
      classNames={{
        body: "pb-5",
      }}
      title="Checklist"
    >
      <SimpleGrid className="grid-cols-2 lg:grid-cols-3">
        {checklistData?.map(
          (
            { label, value }: { label: string; value: string[] },
            idx: number,
          ) => (
            <Stack gap={10} key={`vehicle-checklist-${idx}`}>
              <Text className="text-dark1 text-sm leading-[18px] font-semibold -tracking-[1px]">
                {label}
              </Text>

              <Stack gap={5}>
                {value?.map((item, index) => (
                  <Box
                    key={`vehicle-checklist-value-${index}`}
                    className="text-dark2 w-fit rounded-[30px] bg-[#F4F4F4] px-2.5 py-2 text-[10px] leading-[13px] font-medium -tracking-[0.5px]"
                  >
                    {item}
                  </Box>
                ))}
              </Stack>
            </Stack>
          ),
        )}
      </SimpleGrid>
    </Modal>
  );
};

export default ViewVehicleChecklistModal;

