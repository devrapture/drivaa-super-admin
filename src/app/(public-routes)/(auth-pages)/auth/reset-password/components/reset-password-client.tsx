"use client";

import AnimateComponent from "@/components/ui/animate-component";
import { useSendOtp } from "@/hooks/mutate/use-auth";
import { routes } from "@/lib/routes";
import pamtechLogo from "@/public/logo/pamtech-logo.svg";
import { sendOtpSchema, type SendOtpFormValues } from "@/validator/auth";
import {
    Box,
    Button,
    Group,
    Stack,
    Text,
    TextInput,
    Title,
} from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { useMounted } from "@mantine/hooks";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

const initialValues = {
    email: "",
};

const ResetPasswordClient = () => {
    const mounted = useMounted();
    const form = useForm({
        initialValues,
        validate: zodResolver(sendOtpSchema),
    });

    const { mutate, isPending } = useSendOtp(form.values.email);

    const handleSubmit = (values: SendOtpFormValues) => {
        mutate(values);
    };
    return (
        <AnimateComponent
            mounted={mounted}
            transition="fade-left"
            duration={500}
            timingFunction="cubic-bezier(0.4, 0, 0.2, 1)"
        >
            <Box className="mt-[22px] w-full sm:pb-10 md:w-4/5 xl:mt-[155px] xl:w-[420px]">
                <Image
                    src={pamtechLogo as StaticImageData}
                    alt="pamtech logo"
                    className="mx-auto block"
                />
                <Title
                    order={4}
                    className="mt-[65px] text-center xl:mt-[49px] xl:text-[32px]"
                >
                    Reset Password
                </Title>
                <Text className="text-dark1 mt-[14px] text-center text-base leading-[22px] font-normal -tracking-[0.7px] xl:mt-2">
                    Don&apos;t worry, We&apos;ll send you reset instructions
                </Text>
                <form
                    onSubmit={form.onSubmit(handleSubmit)}
                    className="mt-[44px] xl:mt-[66px]"
                >
                    <Stack className="gap-y-[49px]">
                        <TextInput
                            label="Email Address"
                            placeholder="Enter your email address"
                            {...form.getInputProps("email")}
                        />
                        <Stack className="gap-y-[22px] xl:gap-y-[27px]">
                            <Button type="submit" loading={isPending} fullWidth>
                                Send
                            </Button>
                            <Group
                                gap={5}
                                className="text-dark2 items-center justify-center text-base leading-[22px] font-normal"
                            >
                                <Text inherit>I remember my password...</Text>
                                <Link
                                    href={routes.auth.login}
                                    className="text-primary text-lg leading-[22px] font-semibold"
                                >
                                    Login
                                </Link>
                            </Group>
                        </Stack>
                    </Stack>
                </form>
            </Box>
        </AnimateComponent>
    );
};

export default ResetPasswordClient;
