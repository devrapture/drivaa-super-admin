"use client";

import { UploadWrapperIcon } from "@/components/icons/upload-wrapper-icon";
import { toast } from "@/components/ui/toast";
import { useCreatePost } from "@/hooks/mutate/use-create-post";
import {
  handleDropzoneReject,
  handleUploadFile,
  MAX_SIZE_BYTES,
} from "@/lib/utils";
import { createPostSchema, type CreatePostFormValues } from "@/validator/post";
import {
  Box,
  Button,
  Group,
  Modal,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { Dropzone, type FileWithPath } from "@mantine/dropzone";
import { useForm, zodResolver } from "@mantine/form";
import Image from "next/image";
import type QuillType from "quill";
import "quill/dist/quill.snow.css";
import { useEffect, useRef, useState } from "react";

type Props = {
  opened: boolean;
  onClose: () => void;
};

const initialValues = {
  title: "",
  category: "",
  content: "",
  author: "Nobel Okechi",
  status: "",
};

type QuillEditorProps = {
  value: string;
  onChange: (content: string) => void;
  modules?: Record<string, unknown>;
  formats?: string[];
  theme?: string;
};

const QuillEditor = ({
  value,
  onChange,
  modules,
  formats,
  theme,
}: QuillEditorProps) => {
  const editorContainerRef = useRef<HTMLDivElement | null>(null);
  const quillRef = useRef<QuillType | null>(null);

  // Initialize Quill once the container is available
  useEffect(() => {
    let quillInstance: QuillType | null = null;
    let cancelled = false;
    const editorContainer = editorContainerRef.current;

    void (async () => {
      if (!editorContainer || quillRef.current) return;
      const { default: Quill } = await import("quill");
      if (cancelled || !editorContainer) return;

      quillInstance = new Quill(editorContainer, {
        theme: theme ?? "snow",
        modules,
        formats,
      });

      // Set a consistent editor height
      quillInstance.root.style.height = "150px";

      quillInstance.root.innerHTML = value;
      const handleChange = () => onChange(quillInstance!.root.innerHTML);

      quillInstance.on("text-change", handleChange);
      quillRef.current = quillInstance;
    })();

    return () => {
      cancelled = true;
      if (quillInstance) {
        quillInstance.off("text-change");
      }
      if (editorContainer) {
        editorContainer.innerHTML = "";
      }
      quillRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep external value in sync without losing cursor position
  useEffect(() => {
    const quillInstance = quillRef.current;
    if (!quillInstance) return;

    const currentHtml = quillInstance.root.innerHTML;
    if (currentHtml === value) return;

    const selection = quillInstance.getSelection();
    quillInstance.root.innerHTML = value ?? "";
    if (selection) {
      quillInstance.setSelection(selection.index, selection.length, "silent");
    }
  }, [value]);

  return <div ref={editorContainerRef} className="quill" />;
};

const CreateDailyTipModal = ({ opened, onClose }: Props) => {
  const [logoFile, setLogoFile] = useState<FileWithPath | null>(null);
  const [value, setValue] = useState<string>("");
  const [status, setStatus] = useState<"published" | "draft">("published");
  const form = useForm({
    initialValues,
    validate: zodResolver(createPostSchema),
  });
  const { mutate: createPost, isPending } = useCreatePost(onClose);

  const handleEditorChange = (content: string) => {
    setValue(content);
    form.setFieldValue("content", content);
  };

  const isContentEmpty = (html: string) => {
    const textContent = html
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .trim();
    return textContent.length === 0;
  };
  const handleSubmit = async (values: CreatePostFormValues) => {
    if (isContentEmpty(value)) {
      toast({
        message: "Please provide content for the tip",
        variant: "error",
      });
      return;
    }

    const payload = {
      ...values,
      content: value,
      status,
    };

    const formData = new FormData();
    // Append all form values to FormData
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      }
    });

    if (logoFile) {
      formData.append("image", logoFile);
      createPost(formData);
    } else {
      toast({
        message: "Please upload image",
        variant: "error",
      });
      return;
    }
  };
  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="xl"
      classNames={{
        body: "pb-5 pt-16 sm:px-10",
      }}
    >
      <Text className="text-center text-2xl leading-[29px] font-bold -tracking-[0.03em] text-[#FF0000]">
        Create Daily Car Tip
      </Text>

      <form onSubmit={form.onSubmit(handleSubmit)} className="mt-[45px]">
        <SimpleGrid className="mb-[30px] grid-cols-2 gap-x-[18px]">
          <TextInput label="Tip Title" {...form.getInputProps("title")} />
          <TextInput label="Category" {...form.getInputProps("category")} />
        </SimpleGrid>
        <Stack gap={24}>
          <Text className="text-primary text-2xl leading-[29px] font-bold -tracking-[0.03em]">
            Image
          </Text>
          <Box className="h-[200px] rounded-[20px] border border-dashed bg-[#F3F7FB] sm:h-[170px]">
            <Dropzone
              maxSize={MAX_SIZE_BYTES}
              accept={["image/jpeg", "image/png", "image/gif"]}
              onReject={handleDropzoneReject}
              onDrop={(files) =>
                handleUploadFile(files[0] ?? null, setLogoFile)
              }
              className="!h-full !w-full !border-none !bg-transparent"
            >
              {logoFile ? (
                <Image
                  src={URL.createObjectURL(logoFile)}
                  fill
                  alt="garage logo"
                  className="rounded-[20px] object-cover"
                />
              ) : (
                <Stack className="px-[34px] pt-[39px]">
                  <UploadWrapperIcon className="mx-auto" />
                  <Text className="text-dark3 mx-auto max-w-[265px] text-center text-sm font-medium -tracking-[1px]">
                    Upload your photo
                  </Text>
                </Stack>
              )}
            </Dropzone>
          </Box>

          <Box>
            <QuillEditor
              theme="snow"
              value={value}
              onChange={handleEditorChange}
            />
          </Box>
        </Stack>
        <Group gap={12} className="mt-12 justify-end">
          <Button
            type="submit"
            loading={isPending}
            className="bg-[#FF3333]"
            onClick={() => setStatus("published")}
          >
            Publish Tip
          </Button>
          <Button
            loading={isPending}
            type="submit"
            className="text-primary border-primary bg-white"
            onClick={() => setStatus("draft")}
          >
            Save to Draft
          </Button>
        </Group>
      </form>
    </Modal>
  );
};

export default CreateDailyTipModal;
