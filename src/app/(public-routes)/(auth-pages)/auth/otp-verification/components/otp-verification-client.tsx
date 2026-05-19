"use client";

import AnimateComponent from "@/components/ui/animate-component";
import { useVerifyOtp } from "@/hooks/mutate/use-auth";
import { routes } from "@/lib/routes";
import pamtechLogo from "@/public/logo/pamtech-logo.svg";
import { otpSchema, type VerifyOtpFormValues } from "@/validator/auth";
import { Box, Button, Flex, PinInput, Text, Title } from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { useMounted } from "@mantine/hooks";
import Image, { type StaticImageData } from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

const OtpVerificationClient = () => {
  const router = useRouter();
  const mounted = useMounted();
  const searchParams = useSearchParams();
  const emailParams = searchParams.get("email");
  const redirectParams = searchParams.get("redirect");
  const tokenParams = searchParams.get("token");

  const params = new URLSearchParams({
    email: emailParams!,
    token: tokenParams!,
  });

  if (!emailParams || !redirectParams) {
    router.push(routes.auth.login);
  }

  const { mutate, isPending } = useVerifyOtp(
    `${redirectParams}?${params.toString()}`,
  );
  const initialValues: VerifyOtpFormValues = {
    email: emailParams!,
    otp: "",
  };

  const form = useForm({
    initialValues,
    validate: zodResolver(otpSchema),
  });

  const handleSubmit = (values: VerifyOtpFormValues) => {
    mutate(values);
  };
  return (
    <div className="sm:min-h-[445px] md:h-fit">
      <AnimateComponent
        mounted={mounted}
        transition="fade-left"
        duration={500}
        timingFunction="cubic-bezier(0.4, 0, 0.2, 1)"
      >
        <Box className="mt-[22px] w-full sm:mt-[58px] sm:pb-10 md:w-4/5 xl:mt-[155px] xl:w-[420px]">
          <Image
            src={pamtechLogo as StaticImageData}
            alt="pamtech logo"
            className="mx-auto block"
          />

          <Title
            order={4}
            className="mt-[123px] text-center sm:mt-[52px] xl:text-[32px]"
          >
            OTP Code
          </Title>
          <form className="sm:pb-10" onSubmit={form.onSubmit(handleSubmit)}>
            <Flex className="mt-[11px] flex-col items-center gap-y-[57px] text-center xl:gap-y-[98px]">
              <Text className="text-dark1 text-sm leading-[18px] font-medium">
                A 4 digits code has been sent to your email{" "}
                <Text
                  inherit
                  span
                  className="text-primary font-semibold italic"
                >
                  {emailParams}
                </Text>{" "}
                to verify account.{" "}

              </Text>
              <PinInput
                radius={10}
                // @ts-expect-error unknown error
                size={60}
                inputMode="numeric"
                placeholder=""
                aria-label="One time code"
                {...form.getInputProps("otp")}
              />
            </Flex>
            <Box className="justify-center xl:flex">
              <Button
                type="submit"
                loading={isPending}
                className="mt-[51px] w-full xl:mt-[30px] xl:w-[276px]"
              >
                Verify
              </Button>
            </Box>
          </form>
        </Box>
      </AnimateComponent>
    </div>
  );
};

export default OtpVerificationClient;
