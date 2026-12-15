import { Fraunces, Instrument_Sans } from "next/font/google";

/** Headings: editorial serif with soft terminals and an optical-size axis. */
export const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

/** Body and UI. */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});
