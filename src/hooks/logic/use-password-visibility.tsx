import { EyeBlocked, EyeLight } from "@/components/icons/eye";
import { useDisclosure } from "@mantine/hooks";

export const usePasswordVisibility = () => {
  const [opened, { toggle }] = useDisclosure(false);

  return {
    type: opened ? "text" : "password",
    toggle,
    Icon: opened ? EyeLight : EyeBlocked,
  };
};
