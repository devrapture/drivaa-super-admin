"use client";
import AnimateComponent from "@/components/ui/animate-component";
import { usePasswordVisibility } from "@/hooks/logic/use-password-visibility";
import { useUpdatePassword } from "@/hooks/mutate/use-passord";
import { routes } from "@/lib/routes";
import type { UpdatePasswordFormValues } from "@/types/common";
import { updatePasswordSchema } from "@/validator/profile";
import {
    ActionIcon,
    Button,
    Group,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    TextInput,
} from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { useMounted } from "@mantine/hooks";
import { signOut } from "next-auth/react";

const initialValues = {
    old_password: "",
    new_password: "",
    confirm_password: "",
};

const SettingClientPage = () => {
    const mounted = useMounted();

    const currentPasswordVisibility = usePasswordVisibility();
    const newPasswordVisibility = usePasswordVisibility();
    const confirmPasswordVisibility = usePasswordVisibility();

    const form = useForm({
        initialValues,
        validate: zodResolver(updatePasswordSchema),
    });

    const onFormSubmission = () => {
        form.reset();
        // eslint-disable-next-line @typescript-eslint/no-floating-promises
        signOut({
            callbackUrl: routes.auth.login,
        });
    };

    const { mutate, isPending } = useUpdatePassword(onFormSubmission);

    const handleSubmit = (values: UpdatePasswordFormValues) => {
        mutate(values);
    };

    return (
        <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
            <Stack className="mt-[38px] space-y-[13px]">
                <Text className="text-secondary-500 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                    Settings
                </Text>
                <Paper className="h-[calc(100vh-200px)] rounded-[15px] bg-white px-5 pt-[35px]">
                    <form onSubmit={form.onSubmit(handleSubmit)}>
                        <Stack gap={27}>
                            <Paper className="rounded-4xl border border-[#E2E8F0] px-6 pt-8 pb-20">
                                <SimpleGrid className="grid-cols-2 gap-6">
                                    <TextInput
                                        label="Current Password"
                                        type={currentPasswordVisibility.type}
                                        rightSection={
                                            <ActionIcon
                                                variant="transparent"
                                                onClick={currentPasswordVisibility.toggle}
                                            >
                                                <currentPasswordVisibility.Icon />
                                            </ActionIcon>
                                        }
                                        {...form.getInputProps("old_password")}
                                    />
                                    <div />
                                    <TextInput
                                        label="New Password"
                                        type={newPasswordVisibility.type}
                                        rightSection={
                                            <ActionIcon
                                                variant="transparent"
                                                onClick={newPasswordVisibility.toggle}
                                            >
                                                <newPasswordVisibility.Icon />
                                            </ActionIcon>
                                        }
                                        {...form.getInputProps("new_password")}
                                    />
                                    <TextInput
                                        label="Confirm Password"
                                        type={confirmPasswordVisibility.type}
                                        rightSection={
                                            <ActionIcon
                                                variant="transparent"
                                                onClick={confirmPasswordVisibility.toggle}
                                            >
                                                <confirmPasswordVisibility.Icon />
                                            </ActionIcon>
                                        }
                                        {...form.getInputProps("confirm_password")}
                                    />
                                </SimpleGrid>
                            </Paper>
                            <Group gap={10} className="justify-end">
                                <Button type="submit" loading={isPending}>
                                    Save
                                </Button>
                                {/* <Button
                                    variant="transparent"
                                    className="border-primary text-primary border"
                                >
                                    Cancel
                                </Button> */}
                            </Group>
                        </Stack>
                    </form>
                </Paper>
            </Stack>
        </AnimateComponent>
    );
};

export default SettingClientPage;
