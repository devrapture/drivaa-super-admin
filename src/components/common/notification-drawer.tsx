// import { useMarkAsRead } from "@/hooks/mutate/use-notification";
// import type { NotificationApiResponse } from "@/types/common";
import { Drawer, em } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect } from "react";

type Props = {
  opened: boolean;
  close: () => void;
  // notifications?: NotificationApiResponse["data"]["notifications"];
};

const NotificationDrawer = ({
  opened,
  close,
  //  notifications
}: Props) => {
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);
  // const { mutate } = useMarkAsRead();
  useEffect(() => {
    if (!isMobile) {
      close();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);
  return (
    <Drawer opened={opened} size={246} position="right" onClose={close}>
      {/* <Stack gap={8}>
                {notifications?.map((notification, index) => (
                    <Box
                        key={`notification-drawer-${index}`}
                        className={cn("cursor-pointer bg-[#FBFBFD] px-3 py-2", {
                            "bg-[#ECF2FF]": !notification.read_at,
                        })}
                        onClick={() => {
                            mutate({ notification_id: notification.id });
                        }}
                    >
                        <Stack gap={8}>
                            <Text className="text-dark3 flex justify-end text-xs leading-[15px] font-medium -tracking-[0.6px]">
                                {format(
                                    parseISO(notification.created_at),
                                    "dd/MM/yyyy, hh:mma",
                                )}
                            </Text>
                            <Stack gap={2}>
                                <Group gap={2}>
                                    <CarFillRedIcon />
                                    <Text className="text-sm leading-[18px] font-semibold -tracking-[1px] text-black capitalize">
                                        {notification.data.type.replace(/_/g, " ")}
                                    </Text>
                                </Group>
                                <Text className="text-dark3 text-sm leading-5 font-normal -tracking-[1px]">
                                    {notification.data.message}
                                </Text>
                            </Stack>
                        </Stack>
                    </Box>
                ))}
            </Stack> */}
    </Drawer>
  );
};

export default NotificationDrawer;
