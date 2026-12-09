import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import Script from "next/script"; // Yeh import add karo

export const metadata = {
  title: "TransportHub | Goods Transport",
  description: "Book and manage goods transport with TransportHub.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Script tag ko yahan rakho, next/script ke saath */}
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem("theme") || "system";
                  var root = document.documentElement;
                  if (theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
                    root.setAttribute("data-theme", "dark");
                  } else {
                    root.removeAttribute("data-theme");
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}