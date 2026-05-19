"use client";
import { DownLineIcon } from "@/components/icons/down-line-icon";
import UploadImageRightSection from "@/components/icons/upload-image-right-section";
import { useCreateAnnouncement } from "@/hooks/mutate/use-announcement";
import {
  createAnnouncementSchema,
  type CreateAnnouncementFormValues,
} from "@/validator/announcement";
import {
  Button,
  FileInput,
  Modal,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { useEffect, useState } from "react";
import { channelOptions, receiverOptions } from "./extra";

type Props = {
  opened: boolean;
  onClose: () => void;
};

const initialValues: CreateAnnouncementFormValues = {
  destination: "",
  message: "",
  receivers: "",
  title: "",
};

const AnnouncementModal = ({ opened, onClose }: Props) => {
  const [image, setImage] = useState<File | null>(null);
  const form = useForm({
    initialValues,
    validate: zodResolver(createAnnouncementSchema),
  });
  const { mutate, isPending } = useCreateAnnouncement(onClose);
  const handleSubmit = async (values: CreateAnnouncementFormValues) => {
    const formData = new FormData();
    // Append all form values to FormData
    Object.entries(values).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      }
    });

    if (image) {
      formData.append("image", image);
    }
    mutate(formData);
  };

  useEffect(() => {
    if (opened) {
      setImage(null);
      form.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);
  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="xl"
      classNames={{
        body: "pb-[42px] pt-[43px] sm:px-10",
      }}
    >
      <Text className="text-center text-2xl leading-[29px] font-bold -tracking-[0.03em] text-[#FF0000]">
        Announcement
      </Text>
      <form
        className="mt-[45px] space-y-[30px]"
        onSubmit={form.onSubmit(handleSubmit)}
      >
        <SimpleGrid className="grid-cols-2">
          <Select
            label={
              <Text className="text-dark1 text-sm leading-[22px] font-semibold -tracking-[1px]">
                Channel
              </Text>
            }
            placeholder="-Select-"
            data={channelOptions}
            rightSection={<DownLineIcon />}
            rightSectionPointerEvents="none"
            {...form.getInputProps("destination")}
          />
          <Select
            label={
              <Text className="text-dark1 text-sm leading-[22px] font-semibold -tracking-[1px]">
                Receiver
              </Text>
            }
            placeholder="-Select-"
            data={receiverOptions}
            rightSection={<DownLineIcon />}
            rightSectionPointerEvents="none"
            {...form.getInputProps("receivers")}
          />
          <TextInput label="Title" {...form.getInputProps("title")} />
          <FileInput
            label="Image"
            rightSection={<UploadImageRightSection />}
            accept="image/jpeg,image/gif,image/png"
            value={image}
            onChange={setImage}
          />
        </SimpleGrid>
        <Textarea
          label="Message"
          placeholder="write here"
          classNames={{
            input: "h-[150px]  pt-4 pl-5",
          }}
          {...form.getInputProps("message")}
        />
        <Button loading={isPending} type="submit" fullWidth className="mt-7">
          Send Announcement
        </Button>
      </form>
    </Modal>
  );
};

export default AnnouncementModal;

