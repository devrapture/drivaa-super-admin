import CenteredLoader from "@/components/common/centered-loader";
import type { Metadata } from "next";
import { Suspense } from "react";
import OtpVerificationClient from "./components/otp-verification-client";

export const metadata: Metadata = {
    title: "Verify OTP",
};

const OtpPage = () => {
    return (
        <Suspense fallback={<CenteredLoader />}>
            <OtpVerificationClient />
        </Suspense>
    );
};

export default OtpPage;
