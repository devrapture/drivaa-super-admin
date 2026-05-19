import { toast } from "@/components/ui/toast";
import { routes } from "@/lib/routes";
import apis from "@/services/api-services";
import type {
  ChangePasswordResponse,
  ErrorResponse,
  SendOtpResponse,
  VerifyOtpResponse,
} from "@/types/common";
import type {
  ChangePasswordRequest,
  LoginFormValues,
  SendOtpFormValues,
  VerifyOtpFormValues
} from "@/validator/auth";
import type { AxiosError } from "axios";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createMutation } from "react-query-kit";

export const useLogin = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onLogin = async (values: LoginFormValues) => {
    setIsLoading(true);
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });
    if (!res?.error) {
      setIsLoading(false);
      toast({
        message: "Sign In Successful",
        variant: "success",
      });
      router.push(routes.dashboard.root);
    } else {
      setIsLoading(false);
      toast({
        variant: "error",
        message: res?.code ?? "unable to sign in",
      });
    }
  };

  return {
    isLoading,
    onLogin,
  };
};

export const useSendOtp = (email: string) => {
  const router = useRouter();
  const params = new URLSearchParams({
    email: email,
    redirect: routes.auth.changePassword,
  });
  const sendOtpMutation = createMutation<
    SendOtpResponse,
    SendOtpFormValues,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: SendOtpFormValues) => {
      const res = await apis.auth.sendOtp(variables);
      return res.data;
    },
    onSuccess: (data) => {
      router.push(`${routes.auth.otp}?${params.toString()}`);
      toast({
        variant: "success",
        message: data?.message ?? "OTP sent successfully",
      });
    },
    onError: (error) => {
      toast({
        variant: "error",
        message: error?.response?.data?.message ?? "Something went wrong",
      });
    },
    // meta:{
    //     errorMessage: error?.response?.data?.message ?? "Something went wrong",
    // }
  });

  return sendOtpMutation();
};

export const useVerifyOtp = (redirectUrl: string) => {
  const router = useRouter();
  const verifyOtpMutation = createMutation<
    VerifyOtpResponse,
    VerifyOtpFormValues,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: VerifyOtpFormValues) => {
      const res = await apis.auth.verifyOtp(variables);
      return res.data;
    },
    onSuccess: (data) => {
      router.replace(redirectUrl);
      toast({ variant: "success", message: data.message });
    },
    onError: (error) => {
      toast({
        variant: "error",
        message: error?.response?.data?.message ?? "Something went wrong",
      });
    },
  });
  return verifyOtpMutation();
};

export const useChangePassword = () => {
  const router = useRouter();

  const changePasswordMutation = createMutation<
    ChangePasswordResponse,
    ChangePasswordRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: ChangePasswordRequest) => {
      const res = await apis.auth.createNewPassword(variables);
      return res.data;
    },
    onSuccess: (data) => {
      router.push(routes.auth.login);
      toast({ variant: "success", message: data.message });
    },
    onError: () => {
      toast({ variant: "error", message: "Something went wrong" });
    },
  });
  return changePasswordMutation();
};
