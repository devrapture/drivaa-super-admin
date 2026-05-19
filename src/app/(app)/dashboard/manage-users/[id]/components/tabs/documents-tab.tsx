import Empty from "@/components/common/empty";
import type { GetUserApiResponse } from "@/types/common";
import { Card, Divider, Group, SimpleGrid, Stack, Text } from "@mantine/core";
import CarDocumentDetails from "../car-document-details";

type Props = {
    documents?: GetUserApiResponse["data"]["documents"];
};

const DocumentsTab = ({ documents }: Props) => {

    if (!documents?.length) return <Empty />;

    const isExpiringWithin30Days = (dateString: string) => {
        // Validate format first
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
            return false;
        }

        const expiryDate = new Date(dateString + "T00:00:00"); // Add time to avoid timezone issues

        if (isNaN(expiryDate.getTime())) {
            return false;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0); // Start of today

        const thirtyDaysFromNow = new Date(today);
        thirtyDaysFromNow.setDate(today.getDate() + 30);

        return expiryDate >= today && expiryDate < thirtyDaysFromNow;
    };

    return (
        <SimpleGrid className="grid-cols-2 gap-[30px]">
            {documents?.map((carDocument, index) => (
                <Card
                    key={`car-document-${index}`}
                    radius={10}
                    className="sm:pr-5 sm:pl-[15px] border border-dark4"
                >
                    <Group className="justify-between">
                        <Text className="text-primary text-xl leading-6 font-bold -tracking-[0.007em] xl:text-2xl xl:leading-[29px]">
                            {carDocument?.document_title}
                        </Text>
                    </Group>
                    <Divider my={22} />
                    <Stack gap={30} className="xl:px-[33px]">
                        <Group className="xl:grid xl:grid-cols-2">
                            <CarDocumentDetails
                                label="Vehicle"
                                value={`${carDocument?.vehicle.make} ${carDocument?.vehicle.model}`}
                            />
                            <CarDocumentDetails
                                label="Vehicle Identification Number"
                                value={carDocument?.vehicle.vin}
                            />
                        </Group>
                        <SimpleGrid className="grid-cols-2 gap-y-[30px]">
                            <CarDocumentDetails
                                label="Document Number"
                                value={carDocument?.document_number}
                            />
                            <CarDocumentDetails
                                label="Issuance Date"
                                value={new Date(carDocument?.issuance_date)?.toLocaleDateString(
                                    "en-GB",
                                )}
                            />
                            <CarDocumentDetails
                                label="Expiry  Date"
                                value={new Date(carDocument?.expiry_date)?.toLocaleDateString(
                                    "en-GB",
                                )}
                            />
                            <CarDocumentDetails
                                label="Renewal Agency"
                                value={carDocument?.renewal_agency}
                            />
                        </SimpleGrid>
                    </Stack>

                    {carDocument?.expiry_date &&
                        isExpiringWithin30Days(carDocument?.expiry_date) && (
                            <Text className="mt-[30px] text-center text-xs leading-[15px] font-normal -tracking-[0.6px] text-[#FF0000]">
                                Your document will expire soon. Click on the button to update
                                your information
                            </Text>
                        )}
                </Card>
            ))}
        </SimpleGrid>
    );
};

export default DocumentsTab;
