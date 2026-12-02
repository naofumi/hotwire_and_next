import {Noto_Sans_JP, Outfit} from "next/font/google"

/** Latin geometric display for the English brand line */
export const fontDisplay = Outfit({
  subsets: ["latin"],
  variable: "--font-family-display",
  display: "swap",
})

/** JP gothic body with Latin coverage for commentary and UI */
export const fontBody = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-family-body",
  display: "swap",
})

export const fontVariableClassName = `${fontDisplay.variable} ${fontBody.variable}`
