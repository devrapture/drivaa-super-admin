import LogoutConfirmationModal from "@/components/common/logout-confirmation-modal";
import { RightFromBracketSolidIcon } from "@/components/icons/right-from-bracket-solid-icon";
import { Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

const ButtonSignout = () => {
    const [opened, { open, close }] = useDisclosure(false);
    return (
        <>
            <LogoutConfirmationModal {...{ opened, onClose: close }} />
            <Button
                onClick={open}
                variant="transparent"
                leftSection={<RightFromBracketSolidIcon />}
                className="h-[46px] w-fit text-sm leading-[18px] font-semibold -tracking-[1px] text-[#FF3333]"
            >
                Logout
            </Button>
        </>
    );
};

export default ButtonSignout;
