"use client";
import ButtonSignout from "@/components/ui/button/button.signout";
import { dashboardNavLinks } from "@/lib/nav-links";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Divider, Flex, ScrollArea, Stack, Text } from "@mantine/core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

const DashboardNavigation = () => {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === routes.dashboard.root
      ? pathname === routes.dashboard.root
      : pathname.startsWith(href);
  return (
    <ScrollArea className="mt-[62px]">
      <Flex className="h-full flex-col px-2.5">
        <Stack gap={15} className="mb-[49px]">
          {dashboardNavLinks.map((link, index) => (
            <Fragment key={`dashboard-nav-links-${index}`}>
              {link.label.toLowerCase() === "settings" && <Divider my="20px" />}

              <Link
                key={`dashboard-nav-links-${index}`}
                href={link.href}
                className={cn(
                  "border-primary hover:text-primary flex h-[46px] items-center gap-x-[15px] rounded-[5px] pl-[13px] text-sm leading-[18px] font-medium -tracking-[1px] text-[#063D90] hover:bg-[#E0E9F8]",
                  {
                    "text-primary border-l-4 bg-[#E0E9F8]": isActive(link.href),
                  },
                )}
              >
                <link.icon className="text-primary" />
                <Text inherit>{link.label}</Text>
              </Link>
            </Fragment>
          ))}
        </Stack>
        <ButtonSignout />
      </Flex>
    </ScrollArea>
  );
};

export default DashboardNavigation;
