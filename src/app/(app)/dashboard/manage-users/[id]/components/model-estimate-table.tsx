import { cn } from "@/lib/utils";
import type { Estimate } from "@/types/common";
import { Box, Table } from "@mantine/core";
import numeral from "numeral";
import {
    estimateTabHeadingsSummary,
    type EstimateTabHeadingsSummary,
} from "./extras";

type Props = {
    estimate?: Estimate;
};

const ModelEstimateTable = ({ estimate }: Props) => {
    const rows = estimate?.estimate_items?.map((item, index) => (
        <Table.Tr key={`estimate-table-row-${index}`}>
            <Table.Td className="text-sm leading-5 font-normal -tracking-[1px] text-[#5C5C5C]">
                {item?.name}
            </Table.Td>
            <Table.Td className="text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                {item?.quantity}
            </Table.Td>
            {/* "no-print": hideAmounts, */}
            <Table.Td
                className={cn(
                    "text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]",
                )}
            >
                {item?.discount}
            </Table.Td>
            <Table.Td
                className={cn(
                    "text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]",
                )}
            >
                ₦ {numeral(Number(item?.price) / Number(item?.quantity)).format("0,0")}
            </Table.Td>
            <Table.Td
                className={cn(
                    "text-dark1 text-lg leading-[25px] font-semibold -tracking-[0.7px]",
                )}
            >
                ₦ {numeral(Number(item?.price)).format("0,0")}
            </Table.Td>
        </Table.Tr>
    ));
    return (
        <Box className="mt-[55px] rounded-t-[15px] overflow-hidden">
            <Table
                className="border border-[#E5E7EB]"
                highlightOnHover
                classNames={{
                    thead: "bg-primary text-white h-[62px]",
                }}
            >
                <Table.Thead>
                    <Table.Tr>
                        {(estimateTabHeadingsSummary as EstimateTabHeadingsSummary[]).map(
                            (heading: EstimateTabHeadingsSummary, index) => (
                                <Table.Th key={`estimate-table-heading-${index}`}>
                                    {heading}
                                </Table.Th>
                            ),
                        )}
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
            </Table>
        </Box>
    );
};

export default ModelEstimateTable;
