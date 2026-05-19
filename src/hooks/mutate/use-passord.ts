import { toast } from "@/components/ui/toast";
import apis from "@/services/api-services";
import type {
    ErrorResponse,
    UpdatePasswordApiResponse,
    UpdatePasswordFormValues,
} from "@/types/common";
import type { AxiosError } from "axios";
import { createMutation } from "react-query-kit";

export const useUpdatePassword = (cb?: () => void) => {
    const updatePasswordMutation = createMutation<
        UpdatePasswordApiResponse,
        UpdatePasswordFormValues,
        AxiosError<ErrorResponse>
    >({
        mutationFn: async (data) => {
            const res = await apis.profile.updatePassword(data);
            return res.data;
        },
        onSuccess: (data) => {
            toast({ variant: "success", message: data.message });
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

    return updatePasswordMutation();
};
