import type z from "zod";
import { object, string } from "zod";

export const loginSchema = object({
  email: string({
    required_error: "Email is required",
  }).email("Invalid email"),
  password: string({
    required_error: "Password is required",
  })
    .trim()
    .nonempty("Password is required"),
})

export type LoginFormValues = z.infer<typeof loginSchema>;

export const sendOtpSchema = object({
  email: string({
    required_error: "Email is required",
  }).email("Invalid email"),
});

export type SendOtpFormValues = z.infer<typeof sendOtpSchema>;

export const otpSchema = object({
  email: string({
    required_error: "Email is required",
  }).email("Invalid email"),
  otp: string({
    required_error: "Otp is required",
  })
    .min(4, "Otp must be 4 digits")
    .max(4, "Otp must be 4 digits"),
});

export type VerifyOtpFormValues = z.infer<typeof otpSchema>;

export const changePasswordSchema = object({
  // email: string({
  //   required_error: "Email is required",
  // }).email("Invalid email"),
  old_password: string({
    required_error: "Old password is required",
  })
    .trim()
    .nonempty("Old password is required"),
  new_password: string({
    required_error: "New password is required",
  })
    .trim()
    .nonempty("Confirm password is required"),
});

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export interface ChangePasswordRequest extends ChangePasswordFormValues {
  email: string;
}
