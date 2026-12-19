import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: { default: "Raktosetu, find a blood donor near you", template: "%s | Raktosetu" },
  description: "Find blood donors by group and location, post donation requests and give blood in Bangladesh.",
};

export const viewport: Viewport = { themeColor: "#a50f30" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
