import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Contact",
  "Get in touch with Mostafa Saleh about a project, a role or a collaboration.",
  "/contact"
);

export default function ContactLayout({ children, }: { children: React.ReactNode }) {
    return <section className="flex justify-center items-center w-full bg-background">{children}</section>
}