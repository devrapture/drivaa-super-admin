import { object, string } from "zod";

export const updatePasswordSchema = object({
    old_password: string({
        required_error: "Current Password is required",
    })
        .trim()
        .nonempty("Current Password is required")
        .min(8, "Password must be at least 8 characters long"),
    new_password: string({
        required_error: "New password is required",
    })
        .trim()
        .nonempty("New password is required")
        .min(8, "Password must be at least 8 characters long"),
    confirm_password: string({
        required_error: "Confirm password is required",
    })
        .trim()
        .nonempty("Confirm password is required")
        .min(8, "Password must be at least 8 characters long"),
})
    .required({})
    .refine((data) => data.new_password === data.confirm_password, {
        message: "Passwords don't match",
        path: ["confirm_password"],
    });
