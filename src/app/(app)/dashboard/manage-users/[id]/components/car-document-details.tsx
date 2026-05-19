import { Stack, Text } from "@mantine/core";

type Props = {
    label: string;
    value: string | null;
};

const CarDocumentDetails = ({ label, value }: Props) => {
    return (
        <Stack gap={11}>
            <Text className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                {label}
            </Text>
            <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                {value}
            </Text>
        </Stack>
    );
};

export default CarDocumentDetails;
