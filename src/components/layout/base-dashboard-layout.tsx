"use client";
import { useEffect, type PropsWithChildren, type ReactNode } from "react";

// import { useFetchNotification } from "@/hooks/query/use-notification";
import { routes } from "@/lib/routes";
import logoMobile from "@/public/logo/PamTech Logo Full.svg";
import logo from "@/public/logo/PamTech Logo Stacked.svg";
import {
  ActionIcon,
  Avatar,
  Box,
  Container,
  Divider,
  Flex,
  Group,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useSession } from "next-auth/react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import NotificationDrawer from "../common/notification-drawer";
import { DotGridIcon } from "../icons/dot-grid-icon";
import BaseDashboardDrawer from "./base-dashboard-drawer";

type Props = {
  navLinks: {
    label: string;
    href: string;
    // icon: FC<SVGProps<SVGSVGElement>>;
  }[];
  // session: Session | null;
  navigation: ReactNode;
};

const BaseDashboardLayout = ({
  children,
  navLinks,
  // session,
  navigation,
}: PropsWithChildren<Props>) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [
    openedNotification,
    { open: openNotification, close: closeNotification },
  ] = useDisclosure(false);
  const { data } = useSession();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // const { data: notifications } = useFetchNotification();

  // scroll to top on route (pathname) change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, searchParams]);
  return (
    <>
      <BaseDashboardDrawer {...{ opened, close, navLinks }} />
      <NotificationDrawer
        {...{
          opened: openedNotification,
          close: closeNotification,
          // notifications: notifications?.notifications,
        }}
      />
      <Box className="h-full bg-[#F7F7F7]">
        <Flex className="flex-col md:flex-row">
          <Flex
            visibleFrom="md"
            className="sticky top-0 h-screen w-[253px] flex-col border-r border-[#A4B9DA] bg-white pt-[26px] pr-5 pb-[55px] pl-[13px]"
          >
            <Image
              src={logo as StaticImageData}
              alt="pamtech logo"
              className="mx-auto"
            />
            {navigation}
            {/* <UserDashboardNavigation /> */}
          </Flex>
          <Box className="flex-1">
            <Flex className="item-center sticky top-0 z-50 h-[60px] border-b border-[#A4B9DA] bg-white">
              <Container
                fluid
                className="flex h-full w-full items-center justify-between xl:pr-[47px] xl:pl-10"
              >
                <Link href={routes.dashboard.root}>
                  <Image
                    src={logoMobile as StaticImageData}
                    alt="pamtech logo"
                    className="md:hidden"
                  />
                </Link>

                {/* <Text
                  visibleFrom="md"
                  className="text-dark3 text-sm leading-5 font-normal -tracking-[1px]"
                >
                  1 May 2025 | 11:09 AM GMT
                </Text> */}
                <Group className="">
                  <Divider orientation="vertical" visibleFrom="md" />
                  {/* <ActionIcon variant="transparent" onClick={openNotification}>
                                        {notifications?.notifications?.length ? (
                                            <BellIcon className="h-7 w-7" />
                                        ) : (
                                            <NotificationBing className="h-7 w-7" />
                                        )}
                                    </ActionIcon> */}
                  <Link href={routes.dashboard.settings}>
                    <Avatar
                      key={data?.user?.avatar ?? "no-avatar"}
                      size={32}
                      radius="xl"
                      src={data?.user?.avatar}
                      alt="avatar"
                    />
                  </Link>
                  <ActionIcon
                    onClick={open}
                    variant="transparent"
                    hiddenFrom="md"
                  >
                    <DotGridIcon />
                  </ActionIcon>
                </Group>
              </Container>
            </Flex>
            <Container
              fluid
              className="min-h-[calc(100vh-60px)] xl:pr-[47px] xl:pl-10"
            >
              {children}
            </Container>
            {/* <Box component="main" className="min-h-[calc(100vh-55px)] px-5 md:pt-5 md:pl-10">{children}</Box> */}
          </Box>
        </Flex>
      </Box>
    </>
  );
};

export default BaseDashboardLayout;
