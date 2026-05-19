"use client";

import AnimateComponent from "@/components/ui/animate-component";
import { usePasswordVisibility } from "@/hooks/logic/use-password-visibility";
import { useLogin } from "@/hooks/mutate/use-auth";
import { routes } from "@/lib/routes";
import pamtechLogo from "@/public/logo/pamtech-logo.svg";
import { loginSchema, type LoginFormValues } from "@/validator/auth";
import {
  ActionIcon,
  Box,
  Button,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { useMounted } from "@mantine/hooks";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

const initialValues = {
  email: "",
  password: "",
};

const LoginClient = () => {
  const mounted = useMounted();
  const { toggle, Icon, type } = usePasswordVisibility();
  const form = useForm({
    initialValues,
    validate: zodResolver(loginSchema),
  });

  const { isLoading, onLogin } = useLogin();

  const handleSubmit = async (values: LoginFormValues) => {
    await onLogin(values);
  };
  return (
    <AnimateComponent
      mounted={mounted}
      transition="fade-left"
      duration={500}
      timingFunction="cubic-bezier(0.4, 0, 0.2, 1)"
    >
      <Box className="mt-[22px] w-full md:w-4/5 xl:mt-[107px] xl:w-[420px]">
        <Image
          src={pamtechLogo as StaticImageData}
          alt="pamtech logo"
          className="mx-auto block"
        />
        <Stack className="mt-[19px] gap-y-5 xl:mt-[21px]">
          <Title order={4} className="text-center xl:text-[32px]">
            Login your account
          </Title>
        </Stack>

        <form
          onSubmit={form.onSubmit(handleSubmit)}
          className="mt-[38px] pb-[109px] sm:pb-10"
        >
          <Stack gap={15}>
            <TextInput
              label="Email Address"
              placeholder="Enter your email address"
              {...form.getInputProps("email")}
            />
            <Stack gap={11}>
              <TextInput
                label="Password"
                type={type}
                placeholder="Enter password"
                rightSection={
                  <ActionIcon variant="transparent" onClick={toggle}>
                    <Icon className="text-[#333]" />
                  </ActionIcon>
                }
                {...form.getInputProps("password")}
              />
              <Link
                href={routes.auth.resetPassword}
                className="text-primary flex justify-end text-base leading-[22px] font-medium -tracking-[0.7px]"
              >
                Reset Password?
              </Link>
            </Stack>
          </Stack>
          <Stack gap={19} className="mt-[58px]">
            <Button type="submit" loading={isLoading}>
              Login
            </Button>
          </Stack>
        </form>
      </Box>
    </AnimateComponent>
  );
};

export default LoginClient;
