import type { Metadata } from "next";
import ChangePasswordPageClient from "./components/change-password-page-client";
import { Suspense } from "react";
import CenteredLoader from "@/components/common/centered-loader";

export const metadata: Metadata = {
  title: "Change Password",
};

const ChangePasswordPage = () => {
  return (
    <Suspense fallback={<CenteredLoader />}>
      <ChangePasswordPageClient />;
    </Suspense>
  );
};

export default ChangePasswordPage;
