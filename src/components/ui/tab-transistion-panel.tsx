import { Tabs, Transition, type MantineTransition } from "@mantine/core";
import type { PropsWithChildren } from "react";

interface Props {
    activeTab: unknown;
    tabValue: string;
    transition?: MantineTransition;
    duration?: number;
    timingFunction?: string;
}

export const TabTransitionPanel = ({
    activeTab,
    tabValue,
    children,
    transition = "fade-left",
    duration = 400,
    timingFunction = "ease",
}: PropsWithChildren<Props>) => {
    return (
        <Transition
            mounted={activeTab === tabValue}
            transition={transition}
            duration={duration}
            timingFunction={timingFunction}
        >
            {(styles) => (
                <Tabs.Panel style={styles} value={tabValue}>
                    {children}
                </Tabs.Panel>
            )}
        </Transition>
    );
};
