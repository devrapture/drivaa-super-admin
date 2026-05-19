"use client";
import { Box, Flex, Paper } from "@mantine/core";
import type { PropsWithChildren } from "react";

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <Box className="relative min-h-screen sm:grid sm:place-items-center">
      <Box className="absolute right-0 left-0 z-10 hidden h-full w-full bg-[#F4F8FF]/90 sm:block" />
      <Box
        className="absolute top-0 left-0 hidden h-full w-full bg-cover bg-center bg-no-repeat sm:block"
        style={{
          backgroundImage: "url('/auth/auth-bg.svg')",
        }}
      />
      <Paper className="relative z-20 min-h-screen w-full max-w-[1200px] shadow-[0px_4px_40px_0px_rgba(150,157,169,0.25)] sm:mx-auto sm:min-h-fit sm:w-4/5 sm:rounded-[30px]">
        <Box className="md:grid md:grid-cols-2 md:gap-x-10 xl:gap-x-[109px]">
          {/* <Image src={bgImage as StaticImageData} alt="bg" className="w-full h-full" /> */}
          <Box className="relative hidden min-h-[calc(100vh-40px)] md:block xl:w-[562px]">
            <video
              className="absolute top-0 left-0 h-full w-full rounded-[30px] object-cover"
              autoPlay
              muted
              loop
            >
              <source
                src="https://res.cloudinary.com/dgm8zpg94/video/upload/v1747522478/Gen-4_Turbo_Shot_1_Wide_Camera_slowly_pushes_in_from_the_garage_entrance_to_frame_both_technicians_and_the_SUV_on_the_lift_Shot_2_Over-the-shoulder_From_behind_Technician_A_who_s_tapping_on_the_rg5n1m.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </Box>
          <Flex className="mx-auto w-[90%] flex-col md:mx-0 md:w-full">
            {children}
          </Flex>
        </Box>
      </Paper>
    </Box>
  );
};

export default AuthLayout;
