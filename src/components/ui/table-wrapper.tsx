import { type ReactNode } from "react";
import { TableSkeleton } from "./table-skeleton";
import DataNotFound from "./data-not-found";

type TableWrapperProps<T> = {
    isLoading: boolean;
    data?: T[];
    table: (data: T[]) => ReactNode;
    skeletonRow: number;
    skeletonCol: number;
    notFoundMessage?: string;
    emptyComponent?: ReactNode;
    allowEmpty?: boolean;
};

const TableWrapper = <T,>({
    isLoading,
    data,
    table,
    skeletonRow,
    skeletonCol,
    notFoundMessage = "No data found",
    emptyComponent,
    allowEmpty = false,
}: TableWrapperProps<T>) => {
    if (isLoading) {
        return <TableSkeleton row={skeletonRow} col={skeletonCol} />;
    }

    if (!data?.length && !allowEmpty) {
        return <>{emptyComponent ?? <DataNotFound message={notFoundMessage} />}</>;
    }

    return table(data ?? []);
};

export default TableWrapper;
