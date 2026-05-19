import { useUpdatePost } from "@/hooks/mutate/use-create-post";
import type { GetBlogPostsResponse } from "@/types/common";
import {
  Button,
  Group,
  Box,
  Modal,
  Select,
  Stack,
  TextInput,
  Text,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef, useState } from "react";
import { Dropzone, type FileWithPath } from "@mantine/dropzone";
import {
  handleDropzoneReject,
  handleUploadFile,
  MAX_SIZE_BYTES,
} from "@/lib/utils";
import Image from "next/image";
import type QuillType from "quill";
import "quill/dist/quill.snow.css";

type Props = {
  opened: boolean;
  post: GetBlogPostsResponse["data"]["posts"]["data"][number] | null;
  onClose: () => void;
};

type UpdateFormValues = {
  id: string;
  title: string;
  category: string;
  status: "published" | "draft" | "archived";
  content: string;
  author: string;
};

const emptyValues: UpdateFormValues = {
  id: "",
  title: "",
  category: "",
  status: "draft",
  content: "",
  author: "Nobel Okechi",
};

const UpdatePostModal = ({ opened, post, onClose }: Props) => {
  const { mutate: updatePost, isPending: isUpdating } = useUpdatePost(onClose);
  const [logoFile, setLogoFile] = useState<FileWithPath | null>(null);
  const [contentValue, setContentValue] = useState<string>("");

  const form = useForm<UpdateFormValues>({
    initialValues: emptyValues,
    validate: {
      title: (value) => (value.trim() ? null : "Title is required"),
      category: (value) => (value.trim() ? null : "Category is required"),
      content: (value) => (value.trim() ? null : "Content is required"),
      status: (value) => (value ? null : "Status is required"),
    },
  });

  // Keep form synced with selected post
  useEffect(() => {
    if (post) {
      form.setValues({
        id: post.id?.toString() ?? "",
        title: post.title ?? "",
        category: post.category ?? "",
        status: (post.status as UpdateFormValues["status"]) ?? "draft",
        content: post.content ?? "",
        author: post.author ?? "Nobel Okechi",
      });
      setContentValue(post.content ?? "");
      setLogoFile(null);
    } else {
      form.setValues(emptyValues);
      setContentValue("");
      setLogoFile(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post]);

  const handleSubmit = (values: UpdateFormValues) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      }
    });

    if (logoFile) {
      formData.append("logo", logoFile);
    }

    updatePost(formData);
  };

  const handleEditorChange = (content: string) => {
    setContentValue(content);
    form.setFieldValue("content", content);
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="lg"
      centered
      title="Update Post"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput label="Tip Title" {...form.getInputProps("title")} />
          <TextInput label="Category" {...form.getInputProps("category")} />
          <Box>
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Image
            </Text>
            <Box className="h-[200px] rounded-[12px] border border-dashed bg-[#F3F7FB] sm:h-[170px]">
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
                    alt="post image"
                    className="rounded-[12px] object-cover"
                  />
                ) : post?.image ? (
                  <Image
                    src={post.image}
                    fill
                    alt={post.title ?? "post image"}
                    className="rounded-[12px] object-cover"
                  />
                ) : (
                  <Stack className="h-full items-center justify-center text-sm text-gray-600">
                    <Text>Drop image here or click to upload</Text>
                  </Stack>
                )}
              </Dropzone>
            </Box>
          </Box>
          <Select
            label="Status"
            data={[
              { value: "published", label: "Published" },
              { value: "draft", label: "Draft" },
            ]}
            {...form.getInputProps("status")}
          />
          <Box>
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Content
            </Text>
            <QuillEditor value={contentValue} onChange={handleEditorChange} />
          </Box>
          <Group justify="flex-end">
            <Button type="submit" loading={isUpdating} disabled={!post}>
              Update Post
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
};

export default UpdatePostModal;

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

      quillInstance.root.style.height = "200px";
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
