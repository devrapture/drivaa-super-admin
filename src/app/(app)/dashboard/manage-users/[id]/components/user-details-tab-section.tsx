import { TabTransitionPanel } from "@/components/ui/tab-transistion-panel";
import type { GetUserApiResponse } from "@/types/common";
import { Paper, Tabs } from "@mantine/core";
import { useQueryState } from "nuqs";
import { useEffect } from "react";
import {
    isValidUserDetailsTab,
    userDetailsTabList,
    UserDetailsTabType,
} from "./extras";
import BookingsTab from "./tabs/bookings-tab";
import DocumentsTab from "./tabs/documents-tab";
import FuelTrackerTab from "./tabs/fuel-tracker-tab";
import VehiclesTab from "./tabs/vehicles-tab";
import WalkinTab from "./tabs/walkin-tab";
import RepairHistoryTab from "./tabs/repair-history-tab";

interface Props {
    data?: GetUserApiResponse["data"];
}

const UserDetailsTabSection = ({ data }: Props) => {
    const [tabParam, setTabParam] = useQueryState("tab");

    const activeTab = isValidUserDetailsTab(tabParam!)
        ? tabParam
        : UserDetailsTabType.Vehicles;

    const handleTabChange = async (e: string | null) => {
        if (!e) return;
        await setTabParam(e);
    };

    useEffect(() => {
        if (!isValidUserDetailsTab(tabParam!)) {
            // eslint-disable-next-line @typescript-eslint/no-floating-promises
            setTabParam(UserDetailsTabType.Vehicles);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tabParam]);

    return (
        <Paper radius={10} className="pt-[25px] pr-[34px] pb-[41px] pl-[25px]">
            <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="pills"
                classNames={{
                    panel: "pt-[17px]",
                }}
                className="settings-tabs"
            >
                <Tabs.List className="pl-3.5 sm:pl-[30px]">
                    {userDetailsTabList.map((tab, index) => (
                        <Tabs.Tab
                            key={`garageDetailTabList-${index}`}
                            value={tab.value}
                            className="text-base leading-[22px] font-semibold -tracking-[0.7px]"
                        >
                            {tab.label}
                        </Tabs.Tab>
                    ))}
                </Tabs.List>
                <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={UserDetailsTabType.Vehicles}
                >
                    <VehiclesTab vehicles={data?.vehicles} />
                </TabTransitionPanel>

                <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={UserDetailsTabType.FuelTracker}
                >
                    <FuelTrackerTab stats={data?.fuel_tracks} />
                </TabTransitionPanel>

                <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={UserDetailsTabType.Documents}
                >
                    <DocumentsTab documents={data?.documents} />
                </TabTransitionPanel>

                <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={UserDetailsTabType.Bookings}
                >
                    <BookingsTab bookings={data?.bookings} />
                </TabTransitionPanel>

                <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={UserDetailsTabType.Walkin}
                >
                    <WalkinTab walkins={data?.walkins} />
                </TabTransitionPanel>

                <TabTransitionPanel
                    activeTab={activeTab}
                    tabValue={UserDetailsTabType.RepairHistory}
                >
                    <RepairHistoryTab repairHistoryData={data?.repairs} />
                </TabTransitionPanel>
            </Tabs>
        </Paper>
    );
};

export default UserDetailsTabSection;
