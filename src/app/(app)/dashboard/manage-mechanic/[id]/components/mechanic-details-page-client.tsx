"use client";
import CenteredLoader from "@/components/common/centered-loader";
import BadgeIcon from "@/components/icons/badge-icon";
import CheckCircleIcon from "@/components/icons/check-circle-icon";
import DownloadIcon from "@/components/icons/download-icon";
import EmailIcon from "@/components/icons/email-icon";
import { EyeLight } from "@/components/icons/eye";
import GraduationCapIcon from "@/components/icons/graduation-cap-icon";
import LocationIcon from "@/components/icons/location-icon";
import PhoneIcon from "@/components/icons/phone-icon";
import ScheduleIcon from "@/components/icons/schedule-icon";
import StarIcon from "@/components/icons/star-icon";
import WrappedVerificationDocumentIcon from "@/components/icons/wrapped-verification-document-icon";
import AnimateComponent from "@/components/ui/animate-component";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import {
  useApproveMechanic,
  useRejectMechanic,
} from "@/hooks/mutate/use-mechanic";
import { useGetMechanicById } from "@/hooks/query/use-mechanic";
import { routes } from "@/lib/routes";
import {
  ActionIcon,
  Avatar,
  Box,
  Button,
  Group,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import { format, parseISO } from "date-fns";
import { redirect, useParams } from "next/navigation";
import pluralize from "pluralize";
import type React from "react";
import { statusStyles } from "../../components/extras";


type MechanicActionType = "approved" | "rejected" | "pending";

const MECHANIC_ACTION: Record<
  MechanicActionType,
  {
    buttonText: string;
    className: string;
  }
> = {
  approved: {
    buttonText: "Reject",
    className: "bg-[#FF3333]",
  },
  pending: {
    buttonText: "Reject",
    className: "bg-[#FF3333]",
  },
  rejected: {
    buttonText: "Approve",
    className: "bg-[#00C247]",
  },
};

const getMechanicAction = (action: MechanicActionType) =>
  MECHANIC_ACTION[action];

const MechanicDetailsPageClient = () => {
  const mounted = useMounted();
  const { id } = useParams();

  const {
    data: mechanic,
    isLoading,
    isError,
  } = useGetMechanicById({ variables: { id: id as string } });

  const status = mechanic?.status?.toLowerCase();
  const { mutate: approve, isPending: isApproving } = useApproveMechanic(
    id as string,
  );
  const { mutate: reject, isPending: isRejecting } = useRejectMechanic(
    id as string,
  );

  const mechanicActionType: MechanicActionType =
    status === "approved" || status === "rejected" || status === "pending"
      ? status
      : "pending";

  const handleAction = () => {
    if (status === "approved") {
      reject({ id: Number(id) });
    } else {
      approve({ id: Number(id) });
    }
  };

  const verificationDocuments = [
    {
      title: mechanic?.id_type ?? "ID Document",
      subtitle: "Front of document",
      url: mechanic?.id_front,
      fileName: `${mechanic?.id_type ?? "id-document"}-front`,
    },
    {
      title: mechanic?.id_type ?? "ID Document",
      subtitle: "Back of document",
      url: mechanic?.id_back,
      fileName: `${mechanic?.id_type ?? "id-document"}-back`,
    },
    {
      title: mechanic?.user?.name ?? "Mechanic Selfie",
      subtitle: "Selfie Photo",
      url: mechanic?.selfie,
      fileName: `${mechanic?.user?.name ?? "mechanic"}-selfie`,
    },
  ].filter(
    (
      document,
    ): document is {
      title: string;
      subtitle: string;
      url: string;
      fileName: string;
    } => Boolean(document.url),
  );

  const handleViewDocument = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleDownloadDocument = (url: string, fileName: string) => {
    const link = document.createElement("a");
    const extension = url.split(".").pop()?.split("?")[0];

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.download = extension ? `${fileName}.${extension}` : fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mechanicStatusClass =
    statusStyles[mechanic?.status?.toLowerCase() ?? ""] ?? statusStyles.pending;

  if (!isLoading && isError) {
    return redirect(routes.dashboard.manageMechanic);
  }
  return (
    <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
      <SkeletonWrapper Loader={<CenteredLoader />} {...{ isLoading }}>
        <Box pt={47} pb={148}>
          <Group justify="space-between">
            <PageBreadcrumb
              prevLink={routes.dashboard.manageMechanic}
              currentLabel="Manage Mechanic"
              prevLabel="Mechanic Details"
            />
            <Group>
              <Button
                loading={isApproving || isRejecting}
                onClick={handleAction}
                className={getMechanicAction(mechanicActionType)?.className}
              >
                {getMechanicAction(mechanicActionType)?.buttonText}
              </Button>
            </Group>
          </Group>

          <Stack gap={29} mt={22}>
            <Paper radius={10} className="px-[22px] py-[33px]">
              <Stack gap={23}>
                <Group justify="space-between" align="flex-start">
                  <Group align="center" gap={11}>
                    <Avatar radius="xl" size={50} src={mechanic?.user?.avatar}>
                      DM
                    </Avatar>
                    <Group gap={12} align="center">
                      <Text className="text-dark1 text-2xl leading-[29px] font-bold -tracking-[0.03em]">
                        {mechanic?.user?.name}
                      </Text>
                      <Box
                        className={`rounded-full p-[5px] text-[10px] leading-[13px] font-medium -tracking-[0.6px] capitalize ${mechanicStatusClass}`}
                      >
                        {mechanic?.status}
                      </Box>
                    </Group>
                  </Group>

                  <Group gap={10} align="center" className="pt-1">
                    <GraduationCapIcon />
                    <Text className="text-dark2 text-sm leading-5 font-normal -tracking-[1px]">
                      {mechanic?.certifications}
                    </Text>
                  </Group>
                </Group>

                <Group gap={38}>
                  <InfoItem
                    icon={<StarIcon />}
                    label={`${mechanic?.reviews_count} ${pluralize("Review", mechanic?.reviews_count ?? 0)}`}
                  />
                  <InfoItem
                    icon={<CheckCircleIcon />}
                    label={`${mechanic?.success_rate}% Jobs Completed`}
                  />
                  <InfoItem
                    icon={<BadgeIcon />}
                    label={`${mechanic?.experience_years} ${pluralize("year", Number(mechanic?.experience_years ?? 0))} of experience`}
                  />
                  {mechanic?.user?.dob && (
                    <InfoItem
                      icon={<ScheduleIcon />}
                      label={
                        mechanic?.user?.dob
                          ? format(parseISO(mechanic.user.dob), "do MMMM yyyy")
                          : "-"
                      }
                    />
                  )}
                </Group>

                <Group gap={15} wrap="wrap">
                  {mechanic?.user?.phone && (
                    <InfoItem
                      icon={<PhoneIcon />}
                      label={mechanic?.user?.phone ?? "-"}
                    />
                  )}
                  {mechanic?.user?.email && (
                    <InfoItem
                      icon={<EmailIcon />}
                      label={mechanic?.user?.email ?? "-"}
                    />
                  )}
                  {mechanic?.user?.address && (
                    <InfoItem
                      icon={<LocationIcon className="text-[#00C247]" />}
                      label={mechanic?.user?.address ?? "-"}
                    />
                  )}
                </Group>
              </Stack>
            </Paper>

            <Paper radius={10} className="py-[25px] pr-[154px] pl-[25px]">
              <Stack gap={16}>
                <Text className="text-dark1 text-base font-semibold">
                  kind of services
                </Text>
                <Group wrap="wrap" className="gap-x-3 gap-y-[5px]">
                  {mechanic?.services?.map((service, index) => (
                    <Box
                      key={`mechanic-service-${index}`}
                      className="text-dark2 rounded-[30px] border border-[#D8D8D8] bg-[#F1F1F1] px-2.5 py-3 text-xs leading-[15px] font-medium -tracking-[0.6px]"
                    >
                      {service?.name}
                    </Box>
                  ))}
                </Group>
              </Stack>
            </Paper>

            <Paper radius={10} className="p-[25px]">
              <Stack gap={16}>
                <Text className="text-dark1 text-base leading-[22px] font-semibold -tracking-[0.7px]">
                  Verification Documents
                </Text>

                <Stack gap={14}>
                  {verificationDocuments.map((document, index) => (
                    <Paper
                      key={`${document.fileName}-${index}`}
                      radius={9}
                      className="border border-[#D8D8D8] p-[14px]"
                    >
                      <Group justify="space-between" align="center">
                        <Group gap={14} align="center">
                          <WrappedVerificationDocumentIcon />
                          <Stack gap={0}>
                            <Text className="text-dark1 text-sm leading-[18px] font-semibold -tracking-[1px]">
                              {document.title}
                            </Text>
                            <Text className="text-dark2 text-xs leading-[18px] font-medium -tracking-[0.6px]">
                              {document.subtitle}
                            </Text>
                          </Stack>
                        </Group>

                        <Group gap={8} align="center">
                          <ActionIcon
                            variant="subtle"
                            color="#134CA2"
                            aria-label={`View ${document.subtitle}`}
                            onClick={() => handleViewDocument(document.url)}
                          >
                            <EyeLight className="h-5 w-5 text-[#134CA2]" />
                          </ActionIcon>
                          <ActionIcon
                            variant="subtle"
                            color="gray"
                            aria-label={`Download ${document.subtitle}`}
                            onClick={() =>
                              handleDownloadDocument(
                                document.url,
                                document.fileName,
                              )
                            }
                          >
                            <DownloadIcon />
                          </ActionIcon>
                        </Group>
                      </Group>
                    </Paper>
                  ))}
                </Stack>
              </Stack>
            </Paper>
          </Stack>
        </Box>
      </SkeletonWrapper>
    </AnimateComponent>
  );
};

export default MechanicDetailsPageClient;

const InfoItem = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <Group
    gap={8}
    align="center"
    className="text-dark2 text-sm leading-[18px] font-medium"
  >
    <Box className="flex h-5 w-5 items-center justify-center">{icon}</Box>
    <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
      {label}
    </Text>
  </Group>
);
