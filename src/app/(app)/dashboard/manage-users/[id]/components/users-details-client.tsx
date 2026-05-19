"use client";
import CenteredLoader from "@/components/common/centered-loader";
import { CalenderIcon } from "@/components/icons/calender-icon";
import EmailIcon from "@/components/icons/email-icon";
import LocationIcon from "@/components/icons/location-icon";
import PhoneIcon from "@/components/icons/phone-icon";
import AnimateComponent from "@/components/ui/animate-component";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import SkeletonWrapper from "@/components/ui/skeleton-wrapper";
import { useGetUserById } from "@/hooks/query/use-users";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  Avatar,
  Badge,
  Button,
  Group,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure, useMounted } from "@mantine/hooks";
import { format, parseISO } from "date-fns";
import { redirect, useParams } from "next/navigation";
import { getUserStatus } from "../../components/extras";
import UserDetailsTabSection from "./user-details-tab-section";
import UserActionModal from "./modal/user-action-modal";

const UsersDetailsClient = () => {
  const mounted = useMounted();
  const [opened, { open, close }] = useDisclosure(false);
  const { id } = useParams();
  const { data, isError, isLoading } = useGetUserById({
    variables: { id: id as string },
  });
  console.log(data);
  if (!isLoading && isError) {
    return redirect(routes.dashboard.manageUsers);
  }
  return (
    <>
      <UserActionModal {...{ opened, onClose: close, user: data?.user }} />
      <AnimateComponent mounted={mounted} transition="fade-left" duration={500}>
        <SkeletonWrapper Loader={<CenteredLoader />} {...{ isLoading }}>
          <Stack className="gap-y-[22px] pt-[47px]">
            <Group className="justify-between">
              <PageBreadcrumb
                prevLink={routes.dashboard.manageUsers}
                currentLabel="Garage Details"
                prevLabel="User’s Details"
              />
              <Group>
                <Button>Send Message</Button>
                <Button
                  onClick={open}
                  className={cn({
                    "bg-[#FF3333]": data?.user?.status === "active",
                    "bg-[#00C247]": data?.user?.status === "suspended",
                  })}
                >
                  {data?.user?.status === "active" ? "Suspend" : "Activate"}
                </Button>
              </Group>
            </Group>
            <Stack gap={23}>
              <Paper radius={10} className="px-[22px] py-8">
                <Stack gap={23}>
                  <Group className="justify-between">
                    <Group gap={44}>
                      <Group gap={10}>
                        <Avatar src={data?.user?.avatar} size={40} />
                        <Text className="text-dark2 text-lg leading-[25px] font-medium -tracking-[0.7px]">
                          {data?.user?.name}
                        </Text>
                      </Group>
                      {data?.user?.status && (
                        <Badge
                          className={cn(
                            "px-[11px] py-[5px] text-[10px] leading-[13px] font-medium -tracking-[0.6px]",
                            getUserStatus(data?.user?.status)?.className,
                          )}
                        >
                          {data?.user?.status}
                        </Badge>
                      )}
                    </Group>
                    {data?.user?.created_at && (
                      <Group gap={8}>
                        <CalenderIcon className="text-[#FFB054]" />
                        <Stack gap={4}>
                          <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                            Date Joined
                          </Text>
                          <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                            {format(
                              parseISO(data?.user?.created_at),
                              "do MMMM yyyy",
                            )}
                          </Text>
                        </Stack>
                      </Group>
                    )}
                  </Group>

                  <Group className="justify-between">
                    {data?.user?.address && (
                      <Group gap={12}>
                        <LocationIcon className="text-[#00C247]" />
                        <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                          {data?.user?.address}
                        </Text>
                      </Group>
                    )}

                    <Group gap={8}>
                      {data?.user?.city && (
                        <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                          City:{" "}
                          <Text
                            span
                            className="text-sm font-normal -tracking-[1px]"
                          >
                            {data?.user?.city}
                          </Text>
                        </Text>
                      )}
                      {data?.user?.state && (
                        <Text className="text-secondary-500 text-lg leading-[25px] font-semibold -tracking-[0.7px]">
                          State:{" "}
                          <Text
                            span
                            className="text-sm font-normal -tracking-[1px]"
                          >
                            {data?.user?.state}
                          </Text>
                        </Text>
                      )}
                    </Group>
                  </Group>

                  <Group className="justify-between">
                    <Group gap={15}>
                      {data?.user?.phone && (
                        <Group gap={4}>
                          <PhoneIcon />
                          <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                            {data?.user?.phone}
                          </Text>
                        </Group>
                      )}
                      <Group gap={4}>
                        <EmailIcon />
                        <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                          {data?.user?.email}
                        </Text>
                      </Group>
                    </Group>
                    {/* <Group gap={8}>
                    <Text className="text-dark1 text-xs leading-[15px] font-normal -tracking-[0.6px]">
                      Last Seen
                    </Text>
                    <Text className="text-dark2 text-sm leading-[18px] font-medium -tracking-[1px]">
                      10/10/2025
                    </Text>
                  </Group> */}
                  </Group>
                </Stack>
              </Paper>
              <UserDetailsTabSection {...{data}}/>
            </Stack>
          </Stack>
        </SkeletonWrapper>
      </AnimateComponent>
    </>
  );
};

export default UsersDetailsClient;
