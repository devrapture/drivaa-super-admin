import { toast } from "@/components/ui/toast";
import apis from "@/services/api-services";
import type {
  ErrorResponse,
  SuspendUserRequest,
  SuspendUserResponse,
} from "@/types/common";
import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { createMutation } from "react-query-kit";
import { useGetUserById } from "../query/use-users";

export const useSuspendUser = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const suspendUserMutation = createMutation<
    SuspendUserResponse,
    SuspendUserRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: SuspendUserRequest) => {
      const res = await apis.user.suspendUser(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetUserById.getKey({ id }),
      });
      toast({
        variant: "success",
        message: data.message,
      });
    },
    onError: (error) => {
      toast({
        variant: "error",
        message: error?.response?.data?.message ?? "Something went wrong",
      });
    },
    onSettled: () => {
      cb?.();
    },
  });
  return suspendUserMutation();
};

export const useActivateUser = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const activateUserMutation = createMutation<
    SuspendUserResponse,
    SuspendUserRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: SuspendUserRequest) => {
      const res = await apis.user.activateUser(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetUserById.getKey({ id }),
      });
      toast({
        variant: "success",
        message: data.message,
      });
    },
    onError: (error) => {
      toast({
        variant: "error",
        message: error?.response?.data?.message ?? "Something went wrong",
      });
    },
    onSettled: () => {
      cb?.();
    },
  });
  return activateUserMutation();
};
