import { routes } from "@/lib/routes";
import logoOutIcon from "@/public/icon/logo-out.svg";
import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { signOut } from "next-auth/react";
import type { StaticImageData } from "next/image";
import Image from "next/image";

interface Props {
    opened: boolean;
    onClose: () => void;
}

const LogoutConfirmationModal = ({ opened, onClose }: Props) => {
    return (
        <Modal
            radius={15}
            {...{ opened, onClose }}
            classNames={{
                body: "pb-[46px]",
            }}
        >
            <Image src={logoOutIcon as StaticImageData} alt="" className="mx-auto" />
            <Stack gap={16} mt={24}>
                <Text className="text-center text-base leading-[29px] font-bold -tracking-[0.03em] text-[#FF3333] sm:text-2xl">
                    Are you sure you want to log out?
                </Text>
                <Text className="text-dark2 text-center leading-[22px] font-medium -tracking-[0.7px]">
                    You’ll need to sign in again to access your account.
                </Text>
            </Stack>
            <Group className="mt-8 justify-center">
                <Button
                    onClick={() =>
                        signOut({
                            callbackUrl: routes.auth.login,
                        })
                    }
                    className="bg-[#FF3333]"
                >
                    Yes, Logout
                </Button>
                <Button onClick={onClose} className="text-dark1 bg-[#D8D8D8]">
                    No, cancel
                </Button>
            </Group>
        </Modal>
    );
};

export default LogoutConfirmationModal;
