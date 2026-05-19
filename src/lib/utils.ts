import { toast } from "@/components/ui/toast";
import type { EstimateItem } from "@/types/common";
import type { FileRejection, FileWithPath } from "@mantine/dropzone";
import clsx, { type ClassValue } from "clsx";
import type { Dispatch, SetStateAction } from "react";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const createQueryString = (name: string, value: string) => {
  const params = new URLSearchParams();
  params.set(name, value);

  return params.toString();
};

export const dynamicQueryEndpoint = (
  params: Record<string, unknown>,
): string => {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      // eslint-disable-next-line @typescript-eslint/no-base-to-string
      queryParams.append(key, String(value));
    }
  });

  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : "";
};

export const MAX_SIZE_BYTES = 2048 * 1024;

export const handleUploadFile = async (
  file: FileWithPath | null,
  cb: Dispatch<SetStateAction<FileWithPath | null>>,
) => {
  if (!file) return;
  cb(file);
};

export const handleDropzoneReject = (rejections: FileRejection[]) => {
  rejections.forEach(({ file, errors }) => {
    errors.forEach((e) => {
      if (e.code === "file-invalid-type") {
        toast({
          variant: "error",
          message: `Invalid file type: ${file.name}`,
        });
      }
      if (e.code === "file-too-large") {
        toast({
          variant: "error",
          message: `File is too large: ${file.name}`,
        });
      }
    });
  });
};

export type JobOrderStatus = "arrived" | "inprogress" | "delivered";

const JOB_ORDER_STATUS: Record<
  JobOrderStatus,
  { name: string; style: string }
> = {
  arrived: {
    name: "Arrived",
    style: "text-[#FFB054] bg-[#FFB0541A]",
  },
  inprogress: {
    name: "In-progress",
    style: "text-[#004CE8] bg-[#004CE81A]",
  },
  delivered: {
    name: "Delivered",
    style: "text-[#00C247] bg-[#00C2471A]",
  },
};

export const getJobOrderStatus = (status: JobOrderStatus) =>
  JOB_ORDER_STATUS[status];

export type RepairStatus =
  | "inprogress"
  | "pending"
  | "completed"
  | "delivered"
  | "cancelled";

const REPAIR_STATUS: Record<
  RepairStatus,
  {
    name: string;
    style: string;
  }
> = {
  pending: {
    name: "Pending",
    style: "bg-[#FFB0541A] text-[#FFB054]",
  },
  inprogress: {
    name: "In-progress",
    style: "bg-[#004CE81A] text-[#004CE8]",
  },
  completed: {
    name: "Completed",
    style: "bg-[#00C2471A] text-[#00C247]",
  },
  delivered: {
    name: "Delivered",
    style: "bg-[#00C2471A] text-[#00C247]",
  },
  cancelled: {
    name: "Cancelled",
    style: "bg-[#FF00001A] text-[#FF0000]",
  },
};

export const getRepairStatus = (status: RepairStatus) => REPAIR_STATUS[status];

export const calculateVat = (items: EstimateItem[], vat?: number) => {
  if (!vat) return;
  const vatRate = Number(vat / 100);
  let totalVat = 0;
  const itemsWithVat = items?.map((item) => {
    let vat = 0;
    if (item?.type?.toLowerCase() === "labour") {
      const subTotal = Number(item?.price) * Number(item?.quantity);
      vat = subTotal * vatRate;
      totalVat += vat;
    }
  });
  return totalVat;
};


export const reactQuillFormat = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "link",
  "color",
  "image",
  "background",
  "align",
  "size",
  "font",
];

export const reactQuillModules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [{ size: [] }],
    //   [{ font: [] }],
    [{ align: ["right", "center", "justify"] }],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    //   [{ color: ["red", "#785412"] }],
    //   [{ background: ["red", "#785412"] }],
  ],
};