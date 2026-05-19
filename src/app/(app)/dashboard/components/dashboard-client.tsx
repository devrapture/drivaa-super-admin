"use client";
import WrappedCarRearSolidIcon from "@/components/icons/wrapped-car-rear-solid-icon";
import WrappedClipboardIcon from "@/components/icons/wrapped-clipboard-icon";
import WrappedDocumentIcon from "@/components/icons/wrapped-document-icon";
import WrappedHelmetIcon from "@/components/icons/wrapped-helmet-icon";
import WrappedMoneyTransferIcon from "@/components/icons/wrapped-money-transfer-icon";
import WrappedPersonWalkingIcon from "@/components/icons/wrapped-person-walking-icon";
import WrappedScrewDriverIcon from "@/components/icons/wrapped-screw-driver-icon";
import WrappedUserGroupIcon from "@/components/icons/wrapped-user-group-icon";
import WrappedWallet from "@/components/icons/wrapped-wallet";
import AnimateComponent from "@/components/ui/animate-component";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import { useGetDashboardStats } from "@/hooks/query/use-dashboard";
import { SimpleGrid, Stack, Title } from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import numeral from "numeral";
import OverviewSkeletonLoader from "./overview-skeleton-loader";
import StatsCard from "./stats-card";

const DashboardClient = () => {
  const mounted = useMounted();
  const { data, isLoading } = useGetDashboardStats();
  return (
    <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
      <Stack className="pt-[38px]">
        <Title className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
          Dashboard
        </Title>
        <SkeletonWrapper isLoading={isLoading} Loader={OverviewSkeletonLoader}>
          <SimpleGrid className="grid-cols-2 md:grid-cols-3">
            <StatsCard
              icon={<WrappedHelmetIcon />}
              label="Total of Garages"
              value={numeral(data?.total_garages).format("0,0")}
            />
            <StatsCard
              icon={<WrappedUserGroupIcon />}
              label="Total of  Users"
              value={numeral(data?.total_users).format("0,0")}
            />
            <StatsCard
              icon={<WrappedClipboardIcon />}
              label="Number of Bookings"
              value={numeral(data?.total_bookings).format("0,0")}
            />
            <StatsCard
              icon={<WrappedScrewDriverIcon />}
              label="Number of Repairs"
              value={numeral(data?.total_repairs).format("0,0")}
            />
            <StatsCard
              icon={<WrappedPersonWalkingIcon />}
              label="Number of Walk-ins"
              value={numeral(data?.total_walkins).format("0,0")}
            />
            <StatsCard
              icon={<WrappedCarRearSolidIcon />}
              label="Total of Vehicles"
              value={numeral(data?.total_vehicles).format("0,0")}
            />
            <StatsCard
              icon={<WrappedMoneyTransferIcon />}
              label="Total Transactions"
              value={`₦ ${numeral(data?.total_transactions).format("0,0")}`}
            />
            <StatsCard
              icon={<WrappedWallet />}
              label="Estimates Overview"
              value={`₦ ${numeral(data?.total_estimates_amount).format("0,0")}`}
            />
            <StatsCard
              icon={<WrappedDocumentIcon />}
              label="Total Vehicle Documents"
              value={numeral(data?.total_documents).format("0,0")}
            />
          </SimpleGrid>
        </SkeletonWrapper>
      </Stack>
    </AnimateComponent>
  );
};

export default DashboardClient;
