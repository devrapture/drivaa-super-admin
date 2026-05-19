import ButtonSignout from "@/components/ui/button/button.signout";
import { dashboardNavLinks } from "@/lib/nav-links";
import { Drawer, em, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import Link from "next/link";
import { useEffect } from "react";

type Props = {
    opened: boolean;
    close: () => void;
    navLinks: {
        label: string;
        href: string;
        // icon: FC<SVGProps<SVGSVGElement>>;
    }[];
};

const BaseDashboardDrawer = ({ opened, close, navLinks }: Props) => {
    const isMobile = useMediaQuery(`(max-width: ${em(750)})`);

    useEffect(() => {
        if (!isMobile) {
            close();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isMobile]);
    return (
        <Drawer
            opened={opened}
            size={246}
            position="right"
            onClose={close}
            // Smooth animation settings
            transitionProps={{
                transition: "slide-left",
                duration: 300,
                timingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)", // Smooth easing
            }}
            // Enhanced overlay with smooth transition
            overlayProps={{
                style: {
                    backdropFilter: "blur(14px)",
                    backgroundColor: "#32323233",
                    transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                },
            }}
            closeButtonProps={{
                style: {
                    outline: "none",
                    transition: "all 0.2s ease",
                },
            }}
            classNames={{
                body: "pb-[26px]",
                content: "animate-drawer-content",
            }}
            styles={{
                content: {
                    // Smooth shadow transition
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    transition: "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                },
            }}
        >
            {/* Staggered animation for nav links */}
            <Stack gap={20} className="mb-[49px]">
                {navLinks.map((link, index) => (
                    <Link
                        key={`dashboard-nav-links-${index}`}
                        href={link.href}
                        onClick={close}
                        className="border-primary text-primary hover:bg-primary/5 flex h-[46px] items-center gap-x-[15px] rounded-[5px] pl-4 text-sm leading-[18px] font-medium -tracking-[1px] transition-all duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
                        style={{
                            // Staggered entrance animation
                            animation: opened
                                ? `slideInRight 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.05}s both`
                                : "none",
                        }}
                    >
                        {/* <link.icon className="text-primary transition-transform duration-200 ease-out" /> */}
                        <Text inherit className="transition-all duration-200 ease-out">
                            {link.label}
                        </Text>
                    </Link>
                ))}
            </Stack>

            <div
                style={{
                    animation: opened
                        ? `slideInRight 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${dashboardNavLinks.length * 0.05 + 0.1}s both`
                        : "none",
                }}
            >
                <ButtonSignout />
            </div>

            <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Smooth micro-interactions */
        .animate-drawer-content {
          animation: fadeIn 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        /* Enhanced hover effects for better UX */
        .hover\\:bg-primary\\/5:hover {
          background-color: rgba(var(--primary-rgb), 0.05);
        }

        /* Smooth focus states */
        .focus\\:outline-primary:focus {
          outline: 2px solid var(--primary);
          outline-offset: 2px;
        }
      `}</style>
        </Drawer>
    );
};

export default BaseDashboardDrawer;
