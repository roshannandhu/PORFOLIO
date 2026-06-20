import { JetBrains_Mono } from "next/font/google";

// Technical / mono accents (eyebrows, code, stats).
// Display (Clash Display) + body (Satoshi) load via Fontshare <link> in layout.
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
