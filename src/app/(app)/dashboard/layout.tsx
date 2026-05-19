import CenteredLoader from "@/components/common/centered-loader";
import BaseDashboardLayout from "@/components/layout/base-dashboard-layout";
import { dashboardNavLinks } from "@/lib/nav-links";
import { Suspense, type PropsWithChildren } from "react";
import UserDashboardNavigation from "./components/dashboard-navigation";

const UserDashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <Suspense fallback={<CenteredLoader />}>
      <BaseDashboardLayout
        navigation={<UserDashboardNavigation />}
        navLinks={dashboardNavLinks}
      >
        {children}
      </BaseDashboardLayout>
    </Suspense>
  );
};

export default UserDashboardLayout;
