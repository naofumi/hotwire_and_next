import "@/styles/globals.css";
import "@/styles/a11y-light.css";
import type {AppProps} from "next/app";
import {fontVariableClassName} from "@/lib/fonts";

export default function App({ Component, pageProps }: AppProps) {
    return (
      <div className={`${fontVariableClassName} min-h-full font-sans antialiased`}>
        <Component {...pageProps} />
      </div>
    );
}
