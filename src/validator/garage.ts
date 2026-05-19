import type z from "zod";
import { object, string } from "zod";

export const addGarageSchema = object({
    name: string({
        required_error: "Garage name is required",
    })
        .trim()
        .nonempty("Garage name is required"),
    description: string({
        required_error: "Description is required",
    })
        .trim()
        .nonempty("Description is required"),

    email: string({
        required_error: "Email is required",
    }).email("Invalid email"),
    phone: string({
        required_error: "Phone number is required",
    })
        .trim()
        .nonempty("Phone number is required"),
    address: string({
        required_error: "Address is required",
    })
        .trim()
        .nonempty("Address is required"),
    city: string({
        required_error: "City is required",
    })
        .trim()
        .nonempty("City is required"),
    state: string({
        required_error: "State is required",
    })
        .trim()
        .nonempty("State is required"),
    website: string().url("Invalid url").trim().optional(),
    latitude: string({
        required_error: "Latitude is required",
    })
        .min(1, "Latitude is required")
        .transform((val) => parseFloat(val)),
    longitude: string({
        required_error: "Longitude is required",
    })
        .min(1, "Longitude is required")
        .transform((val) => parseFloat(val)),
});

export type AddGarageFormValues = z.infer<typeof addGarageSchema>;
