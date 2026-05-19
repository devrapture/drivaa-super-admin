"use client";
import CenteredLoader from "@/components/common/centered-loader";
import SearchIcon from "@/components/icons/search-icon";
import AnimateComponent from "@/components/ui/animate-component";
import { PaginationCard } from "@/components/ui/pagination";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import TableWrapper from "@/components/ui/table-wrapper";
import { useGetUsers } from "@/hooks/query/use-users";
import { Box, Group, Paper, Stack, Text, TextInput } from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import { useEffect, type ChangeEvent } from "react";
import EmptyUsers from "./empty-users";
import UsersTable from "./users-table";

const ManageUsersClientPage = () => {
  const mounted = useMounted();
  const { data: users, isLoading, updateQuery } = useGetUsers();
  const router = useRouter();
  const [, setSearchParam] = useQueryState("search");
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";

  const handleSearch = async (e: ChangeEvent<HTMLInputElement>) => {
    await setSearchParam(e.currentTarget.value);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`?${params.toString()}`);
    updateQuery("page", newPage);
  };

  useEffect(() => {
    const _pageNumber = Math.max(1, parseInt(page, 10));

    const newParams = new URLSearchParams(searchParams);

    if (isNaN(_pageNumber)) {
      newParams.set("page", "1");
    } else {
      updateQuery("page", _pageNumber);
    }

    router.push(`?${newParams.toString()}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <>
      <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
        <SkeletonWrapper Loader={<CenteredLoader />} {...{ isLoading }}>
          <Stack className="mb-8 gap-y-[17px] pt-[38px]">
            <Group className="justify-between">
              <Stack gap={8}>
                <Text className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                  Users Management
                </Text>
                <Text className="text-dark2 text-lg leading-[25px] font-normal -tracking-[0.7px]">
                  Manage and monitor all users
                </Text>
              </Stack>
              <TextInput
                leftSectionPointerEvents="none"
                leftSection={<SearchIcon />}
                placeholder="Search"
                className="h-[45px] w-[317px]"
                onChange={handleSearch}
              />
            </Group>
            {users?.data.length ? (
              <Paper>
                <Stack gap={21}>
                  <Box className="py-[21px] pr-6 pl-[37px]">
                    <Text className="text-dark2 text-base leading-[22px] font-normal -tracking-[0.7px]">
                      Complete list of registered users
                    </Text>
                  </Box>
                  <TableWrapper
                    isLoading={false}
                    data={users?.data}
                    table={(data) => <UsersTable data={data} />}
                    skeletonCol={5}
                    skeletonRow={10}
                  />
                </Stack>
              </Paper>
            ) : (
              <EmptyUsers />
            )}
          </Stack>
        </SkeletonWrapper>
        <PaginationCard
          page={+page}
          pageSize={users?.per_page ?? 0}
          total={users?.total ?? 0}
          onChange={handlePageChange}
          showPageItem
        />
      </AnimateComponent>
    </>
  );
};

export default ManageUsersClientPage;
