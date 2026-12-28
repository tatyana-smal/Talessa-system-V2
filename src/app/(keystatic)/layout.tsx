import type { Metadata } from "next";
import { KeystaticApp } from "./KeystaticApp";

export const metadata: Metadata = {
  title: "Talessa admin",
  robots: { index: false, follow: false },
};

/** Окремий кореневий layout адмінки: без стилів, шрифтів, шапки й підвалу сайту. */
export default function AdminLayout() {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
