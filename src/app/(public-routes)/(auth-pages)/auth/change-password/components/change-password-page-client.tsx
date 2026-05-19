"use client";
import AnimateComponent from "@/components/ui/animate-component";
import { usePasswordVisibility } from "@/hooks/logic/use-password-visibility";
import { useChangePassword } from "@/hooks/mutate/use-auth";
import { routes } from "@/lib/routes";
import pamtechLogo from "@/public/logo/pamtech-logo.svg";
import {
    changePasswordSchema,
    type ChangePasswordRequest
} from "@/validator/auth";
import {
    ActionIcon,
    Box,
    Button,
    Stack,
    Text,
    TextInput,
    Title
} from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { useMounted } from "@mantine/hooks";
import Image, { type StaticImageData } from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

const ChangePasswordPageClient = () => {
    const router = useRouter();
    const mounted = useMounted();
    const oldPasswordVisibility = usePasswordVisibility();
    const newPasswordVisibility = usePasswordVisibility();
    const searchParams = useSearchParams();
    const emailParams = searchParams.get("email");

    if (!emailParams) {
        router.push(routes.auth.login);
    }

    const initialValues = {
        email: emailParams!,
        new_password: "",
        old_password: "",
    };
    const form = useForm({
        initialValues,
        validate: zodResolver(changePasswordSchema),
    });
    const { mutate, isPending } = useChangePassword();
    const handleSubmit = (values: ChangePasswordRequest) => {
        mutate(values);
    };

    return (
        <AnimateComponent
            mounted={mounted}
            transition="fade-left"
            duration={500}
            timingFunction="cubic-bezier(0.4, 0, 0.2, 1)"
        >
            <Box className="mt-[22px] w-full sm:pb-10 md:w-4/5 xl:mt-[128px] xl:w-[420px]">
                <Image
                    src={pamtechLogo as StaticImageData}
                    alt="pamtech logo"
                    className="mx-auto block"
                />
                <Title
                    order={4}
                    className="mt-[66px] text-center xl:mt-[34px] xl:text-[32px]"
                >
                    Create a Password
                </Title>
                <Text className="text-dark1 mt-[14px] text-center text-base leading-[22px] font-normal -tracking-[0.7px] xl:mt-2">
                    Your new password must be different from previously used passwords
                </Text>
                <form onSubmit={form.onSubmit(handleSubmit)} className="mt-[86px]">
                    <Stack className="gap-y-[17px]">
                        <TextInput
                            label="Confirm Password"
                            placeholder="Confirm a new password"
                            type={oldPasswordVisibility.type}
                            rightSection={
                                <ActionIcon
                                    variant="transparent"
                                    onClick={oldPasswordVisibility.toggle}
                                >
                                    <oldPasswordVisibility.Icon className="text-dark2" />
                                </ActionIcon>
                            }
                            {...form.getInputProps("old_password")}
                        />

                        <TextInput
                            label="Create Password"
                            placeholder="Create a new password"
                            type={newPasswordVisibility.type}
                            rightSection={
                                <ActionIcon
                                    variant="transparent"
                                    onClick={newPasswordVisibility.toggle}
                                >
                                    <newPasswordVisibility.Icon className="text-[#333]" />
                                </ActionIcon>
                            }
                            {...form.getInputProps("new_password")}
                        />
                    </Stack>
                    <Button
                        type="submit"
                        className="mt-[34px]"
                        loading={isPending}
                        fullWidth
                    >
                        Create Password
                    </Button>
                </form>
            </Box>
        </AnimateComponent>
    );
};

export default ChangePasswordPageClient;
