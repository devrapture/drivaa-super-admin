import type z from "zod";
import { object, string } from "zod";

export const createAnnouncementSchema = object({
    destination: string({
        required_error: "Channel is required"
    }).trim().nonempty('Channel is required'),
    receivers: string({
        required_error: "Receivers is required"
    }).trim().nonempty('Receivers is required'),
    title: string({
        required_error: "Title is required"
    }).trim().nonempty('Title is required'),
    message: string({
        required_error: "Message is required"
    }).trim().nonempty('Message is required')
})

export type CreateAnnouncementFormValues = z.infer<typeof createAnnouncementSchema>