"use client";
import AnimateComponent from "@/components/ui/animate-component";
import TableWrapper from "@/components/ui/table-wrapper";
import { useGetGarages } from "@/hooks/query/use-garage";
import { Button, Group, Paper, Stack, Text } from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import AddGarageModal from "./add-garage-modal";
import GarageTable from "./garage-table";
import NoGarage from "./no-garage";

const ManageGaragePageClient = () => {
  const mounted = useMounted();
  const [opened, { open, close }] = useDisclosure(false);
  const { data: garages, isLoading } = useGetGarages();
  return (
    <>
      <AddGarageModal {...{ opened, onClose: close }} />
      <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
        <Stack className="mb-[30px] gap-y-[17px] pt-[38px]">
          <Group className="justify-between">
            <Stack gap={8}>
              <Text className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                Garages Management
              </Text>
              <Text className="text-dark2 text-lg leading-[25px] font-normal -tracking-[0.7px]">
                Manage and monitor all registered garages
              </Text>
            </Stack>
            <Button onClick={open} className="w-[200px]">
              Add Garage
            </Button>
          </Group>
          <Paper className="bg-white">
            <Text className="text-dark2 ml-6 py-[21px] text-base leading-[22px] font-normal -tracking-[0.7px]">
              Complete list of registered garages
            </Text>
            <TableWrapper
              isLoading={isLoading}
              data={garages}
              emptyComponent={<NoGarage />}
              table={(data) => <GarageTable data={data} />}
              skeletonCol={6}
              skeletonRow={10}
            />
          </Paper>
        </Stack>
      </AnimateComponent>
    </>
  );
};

export default ManageGaragePageClient;


