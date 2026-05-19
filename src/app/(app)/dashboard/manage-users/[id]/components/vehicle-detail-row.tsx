import { Group, Text } from "@mantine/core";
import numeral from "numeral";

type Props = {
    label: string;
    value: string;
};

const VehicleDetailRow = ({ label, value }: Props) => {
    return (
        <Group className="justify-between">
            <Text className="text-secondary-400 text-sm font-normal -tracking-[1px] lg:text-base lg:leading-[22px]">
                {label}
            </Text>
            <Text className="text-secondary-500 text-base leading-[22px] font-semibold -tracking-[0.7px] capitalize lg:text-lg lg:leading-[25px]">
                {label?.toLowerCase() === "mileage"
                    ? `${numeral(value).format("0,0")} miles`
                    : value}
            </Text>
        </Group>
    );
};

export default VehicleDetailRow;
