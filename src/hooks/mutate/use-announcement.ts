import { toast } from "@/components/ui/toast";
import apis from "@/services/api-services";
import type { AnnouncementApiResponse, DeactivateAnnouncementRequest, DeactivateAnnouncementResponse, ErrorResponse } from "@/types/common";
import type { AxiosError } from "axios";
import { createMutation } from "react-query-kit";

export const useCreateAnnouncement = (cb?: VoidFunction) => {
  const createAnnouncementMutation = createMutation<
    AnnouncementApiResponse,
    FormData,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: FormData) => {
      const res = await apis.announcement.createAnnouncement(variables);
      return res.data;
    },
    onSuccess: (data) => {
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
    meta: {
      invalidateQuery: "get-announcements",
    },
  });

  return createAnnouncementMutation();
};


export const useDeactivateAnnouncement = (cb?: VoidFunction) => {
  const deactivateAnnouncementMutation = createMutation<
    DeactivateAnnouncementResponse,
    DeactivateAnnouncementRequest,
    AxiosError<ErrorResponse>
  >({
    mutationFn: async (variables: DeactivateAnnouncementRequest) => {
      const res = await apis.announcement.deactivateAnnouncement(variables);
      return res.data;
    },
    onSuccess: (data) => {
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
    meta: {
      invalidateQuery: "get-announcements",
    },
  });

  return deactivateAnnouncementMutation();
};