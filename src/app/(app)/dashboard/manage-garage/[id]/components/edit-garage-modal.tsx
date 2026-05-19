import { UploadWrapperIcon } from "@/components/icons/upload-wrapper-icon";
import { useNumberInput } from "@/hooks/logic/use-number-input";
import { useEditGarage } from "@/hooks/mutate/use-garage";
import {
  handleDropzoneReject,
  handleUploadFile,
  MAX_SIZE_BYTES,
} from "@/lib/utils";
import type { GarageFetchResponseById } from "@/types/common";
import { addGarageSchema, type AddGarageFormValues } from "@/validator/garage";
import {
  Box,
  Button,
  Modal,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { Dropzone, type FileWithPath } from "@mantine/dropzone";
import { useForm, zodResolver } from "@mantine/form";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

type Props = {
  opened: boolean;
  onClose: () => void;
  garage?: GarageFetchResponseById["data"]["garage"];
};

const initialValues = {
  name: "",
  description: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  // website: "",
  latitude: "",
  longitude: "",
};

const EditGarageModal = ({ opened, onClose, garage }: Props) => {
  const { id } = useParams();
  const [logoFile, setLogoFile] = useState<FileWithPath | null>(null);
  const form = useForm({
    initialValues,
    validate: zodResolver(addGarageSchema),
    transformValues: (values) => ({
      ...values,
      latitude: values.latitude ? Number(values.latitude) : 0,
      longitude: values.longitude ? Number(values.longitude) : 0,
    }),
  });
  const latitude = useNumberInput(form, "latitude", 4);
  const longitude = useNumberInput(form, "longitude", 4);
  const { mutate: editGarage, isPending } = useEditGarage(
    id as string,
    onClose,
  );
  const handleSubmit = async (values: AddGarageFormValues) => {
    const formData = new FormData();
    // Append all form values to FormData
    Object.entries(values).forEach(([key, value]) => {
      if (key === "logo" && typeof value === "string") return;
      if (value !== null && value !== undefined && value !== "") {
        // @ts-expect-error unknown error
        formData.append(key, value);
      }
    });
    // @ts-expect-error unknown error
    formData.append("id", id);
    if (logoFile instanceof File) {
      formData.append("logo", logoFile);
    }
    editGarage(formData);

  };

  useEffect(() => {
    if (opened) {
      latitude.setDisplay(garage?.latitude?.toString() ?? "");
      longitude.setDisplay(garage?.longitude?.toString() ?? "");
      // @ts-expect-error unknown error
      setLogoFile(garage?.logo);
      form.setValues({
        name: garage?.name,
        description: garage?.description,
        email: garage?.email,
        phone: garage?.phone,
        address: garage?.address,
        city: garage?.city,
        state: garage?.state,
        latitude: garage?.latitude?.toString(),
        longitude: garage?.longitude?.toString(),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);
  return (
    <Modal
      {...{ opened, onClose }}
      radius={15}
      size="lg"
      classNames={{
        body: "pb-5 pt-16 sm:px-10",
      }}
    >
      <Text className="text-center text-2xl leading-[29px] font-bold -tracking-[0.03em] text-[#FF0000]">
        Edit Garage
      </Text>
      <form className="mt-6 space-y-10" onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap={30}>
          <SimpleGrid className="gap-x-5 sm:grid-cols-2">
            <TextInput label="Garage Name" {...form.getInputProps("name")} />
            {/* <TextInput label="Owner Name" /> */}
          </SimpleGrid>
          <Textarea
            label="Business Description"
            placeholder="write here"
            classNames={{
              input: "h-[150px] pt-4 pl-5",
            }}
            {...form.getInputProps("description")}
          />
        </Stack>
        <Stack gap={24}>
          <Title className="text-primary text-2xl leading-[29px] font-bold -tracking-[0.03em]">
            Contact Information
          </Title>
          <Stack gap={30}>
            <SimpleGrid className="gap-x-5 sm:grid-cols-2">
              <TextInput
                label="Email Address"
                {...form.getInputProps("email")}
              />
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <PhoneInput
                  country={"ng"}
                  value={form.values.phone}
                  onChange={(phone) => form.setFieldValue("phone", phone)}
                  inputClass="!w-full !placeholder:text-dark3 !h-[50px] !text-dark1 !focus:border-primary !border !border-[#C2C2C2] !bg-[#F7FAFF] !text-sm !font-medium !placeholder:-tracking-[1px] !focus:bg-[#E8F0FE] !rounded-md"
                  inputProps={{
                    placeholder: "Enter phone number",
                    required: true,
                  }}
                  enableSearch={true}
                  searchPlaceholder="Search country..."
                  preferredCountries={["ng"]}
                />
                {form.errors.phone && (
                  <div className="mt-1 text-xs text-red-500">
                    {form.errors.phone}
                  </div>
                )}
              </div>
            </SimpleGrid>
            <TextInput label="Website (Optional)" />
          </Stack>
        </Stack>
        <Stack gap={24}>
          <Title className="text-primary text-2xl leading-[29px] font-bold -tracking-[0.03em]">
            Location
          </Title>
          <Stack gap={30}>
            <TextInput
              label="Street Address"
              {...form.getInputProps("address")}
            />

            <SimpleGrid className="gap-x-5 sm:grid-cols-2">
              <TextInput label="City" {...form.getInputProps("city")} />
              <TextInput label="State" {...form.getInputProps("state")} />
            </SimpleGrid>

            <SimpleGrid className="gap-x-5 sm:grid-cols-2">
              <TextInput
                label="Latitude"
                {...form.getInputProps("latitude")}
                value={latitude.display}
                onChange={latitude.onChange}
                onBlur={latitude.onBlur}
              />
              <TextInput
                label="Longitude"
                {...form.getInputProps("longitude")}
                value={longitude.display}
                onChange={longitude.onChange}
                onBlur={longitude.onBlur}
              />
            </SimpleGrid>
            <Stack gap={24}>
              <Text className="text-primary text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                Logo Profile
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
                      //   src={URL.createObjectURL(logoFile)}
                      // src={logoFile}
                      src={
                        typeof logoFile === "string"
                          ? logoFile
                          : URL.createObjectURL(logoFile)
                      }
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
            </Stack>
          </Stack>
        </Stack>
        <Button loading={isPending} type="submit" fullWidth>
          Edit Garage
        </Button>
      </form>
    </Modal>
  );
};

export default EditGarageModal;
