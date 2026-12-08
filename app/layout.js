import "./globals.css";
import { IncidentProvider } from "../context/IncidentContext";

export const metadata = {
  title: "DisasterWatch | Emergency Intelligence",
  description: "AI-assisted disaster monitoring and early alert prototype."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <IncidentProvider>{children}</IncidentProvider>
      </body>
    </html>
  );
}
