import type z from "zod";
import { object, string } from "zod";

export const createPostSchema = object({
    title: string({
        required_error: "Title is required",
    })
        .trim()
        .nonempty("Title is required"),
    category: string({
        required_error: "Category is required",
    })
        .trim()
        .nonempty("Category is required"),
    // content: string({
    //     required_error: "Content is required",
    // })
    //     .trim()
    //     .nonempty("Content is required"),
    author: string({
        required_error: "Author is required",
    })
        .trim()
        .nonempty("Author is required"),

});

export type CreatePostFormValues = z.infer<typeof createPostSchema>;