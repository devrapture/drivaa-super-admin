import type { IconProps } from "@/types/common";

const EmailIcon = (props: IconProps) => {
    return (
        <svg
            width="21"
            height="20"
            viewBox="0 0 21 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M18.8334 4.99967C18.8334 4.08301 18.0834 3.33301 17.1667 3.33301H3.83341C2.91675 3.33301 2.16675 4.08301 2.16675 4.99967M18.8334 4.99967V14.9997C18.8334 15.9163 18.0834 16.6663 17.1667 16.6663H3.83341C2.91675 16.6663 2.16675 15.9163 2.16675 14.9997V4.99967M18.8334 4.99967L10.5001 10.833L2.16675 4.99967"
                stroke="#5C5C5C"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default EmailIcon;
