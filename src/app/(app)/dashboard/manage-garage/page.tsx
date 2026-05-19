import type { Metadata } from "next";
import ManageGaragePageClient from "./components/manage-garage-page-client";

export const metadata: Metadata = {
    title: "Manage Garage",
};

const ManageGaragePage = () => {
    return <ManageGaragePageClient />;
};

export default ManageGaragePage;
