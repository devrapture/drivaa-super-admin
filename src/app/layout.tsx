import { siteConfig } from "@/config/site";
import "@/styles/globals.css";
import "@mantine/dropzone/styles.css";
import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import { Toaster } from "sonner";
import { plusJakartaSans } from "@/lib/fonts";
import { type Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import Provider from "@/components/provider";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${plusJakartaSans.className}`}
      {...mantineHtmlProps}
    >
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <NuqsAdapter>
          <Provider>
            <Toaster position="top-center" />
            {children}
          </Provider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
