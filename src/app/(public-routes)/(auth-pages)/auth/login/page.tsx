import type { Metadata } from "next";
import LoginClient from "./login-client";

export const metadata: Metadata = {
  title: "Login",
};

const LoginPage = () => {
  return <LoginClient />;
};

export default LoginPage;
