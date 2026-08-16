import "../styles/globals.scss";

export const metadata = {
  title: "Vihanga Amandi | Portfolio",
  description: "Data Science Undergraduate Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var savedTheme = localStorage.getItem("vihanga-theme");

                  var theme = savedTheme
                    ? savedTheme
                    : window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light";

                  document.documentElement.setAttribute("data-theme", theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}