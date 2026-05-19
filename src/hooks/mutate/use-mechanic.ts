import { toast } from "@/components/ui/toast";
import apis from "@/services/api-services";
import type {
  ErrorResponse,
  MechanicVerificationRequest,
  MechanicVerificationResponse,
} from "@/types/common";
import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { createMutation } from "react-query-kit";
import { useGetMechanicById } from "../query/use-mechanic";

export const useApproveMechanic = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const approveMechanicMutation = createMutation<
    MechanicVerificationResponse,
    MechanicVerificationRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: MechanicVerificationRequest) => {
      const res = await apis.mechanic.approveMechanic(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetMechanicById.getKey({ id }),
      });
      await queryClient.invalidateQueries({
        queryKey: ["get-mechanics"],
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

  return approveMechanicMutation();
};

export const useRejectMechanic = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const rejectMechanicMutation = createMutation<
    MechanicVerificationResponse,
    MechanicVerificationRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: MechanicVerificationRequest) => {
      const res = await apis.mechanic.rejectMechanic(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetMechanicById.getKey({ id }),
      });
      await queryClient.invalidateQueries({
        queryKey: ["get-mechanics"],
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

  return rejectMechanicMutation();
};
