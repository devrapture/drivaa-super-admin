import { toast } from "@/components/ui/toast";
import apis from "@/services/api-services";
import type {
  ActivateGarageRequest,
  ActivateGarageResponse,
  AddGarageApiResponse,
  ErrorResponse,
} from "@/types/common";
import { useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { createMutation } from "react-query-kit";
import { useGetGarageById, useGetGarages } from "../query/use-garage";

export const useAddGarage = (cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const addGarageMutation = createMutation<
    AddGarageApiResponse,
    FormData,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: FormData) => {
      const res = await apis.garage.addGarage(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetGarages.getKey(),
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

  return addGarageMutation();
};

export const useEditGarage = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const editGarageMutation = createMutation<
    AddGarageApiResponse,
    FormData,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: FormData) => {
      const res = await apis.garage.editGarage(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetGarageById.getKey({ id }),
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

  return editGarageMutation();
};

export const useActivateGarage = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const activateGarageMutation = createMutation<
    ActivateGarageResponse,
    ActivateGarageRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: ActivateGarageRequest) => {
      const res = await apis.garage.activateGarage(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetGarageById.getKey({ id }),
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

  return activateGarageMutation();
};

export const useDeactivateGarage = (id: string, cb?: VoidFunction) => {
  const queryClient = useQueryClient();
  const deactivateGarageMutation = createMutation<
    ActivateGarageResponse,
    ActivateGarageRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: ActivateGarageRequest) => {
      const res = await apis.garage.deactivateGarage(variables);
      return res.data;
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({
        queryKey: useGetGarageById.getKey({ id }),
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

  return deactivateGarageMutation();
};
