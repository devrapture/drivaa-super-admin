import type { Metadata } from "next";
import AnnouncementsPageClient from "./components/announcements-page-client";

export const metadata: Metadata = {
  title: "Announcements",
};
const AnnouncementsPage = () => {
  return <AnnouncementsPageClient />;
};

export default AnnouncementsPage;
