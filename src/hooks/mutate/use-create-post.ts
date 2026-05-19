import { toast } from "@/components/ui/toast";
import apis from "@/services/api-services";
import type { CreatePostResponse, ErrorResponse } from "@/types/common";
import type { AxiosError } from "axios";
import { createMutation } from "react-query-kit";

export const useCreatePost = (cb?: VoidFunction) => {
    const createPostMutation = createMutation<
        CreatePostResponse,
        FormData,
        AxiosError<ErrorResponse>
    >({
        mutationFn: async (variables: FormData) => {
            const res = await apis.blog.createPost(variables);
            return res.data;
        },
        onSuccess: async (data) => {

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
            invalidateQuery: "get-posts",
        },
    });

    return createPostMutation();
}


export const useUpdatePost = (cb?: VoidFunction) => {
    const updatePostMutation = createMutation<
        CreatePostResponse,
        FormData,
        AxiosError<ErrorResponse>
    >({
        mutationFn: async (variables: FormData) => {
            const res = await apis.blog.updatePost(variables);
            return res.data;
        },
        onSuccess: async (data) => {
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
            invalidateQuery: "get-posts",
        },
    });

    return updatePostMutation();
}

export const useArchivePost = (cb?: VoidFunction) => {
    const archivePostMutation = createMutation<
        CreatePostResponse,
        FormData,
        AxiosError<ErrorResponse>
    >({
        mutationFn: async (variables: FormData) => {
            const res = await apis.blog.archivePost(variables);
            return res.data;
        },
        onSuccess: async (data) => {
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
            invalidateQuery: "get-posts",
        },
    });

    return archivePostMutation();
}