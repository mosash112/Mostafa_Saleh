import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Full Stack Projects",
  "Full-stack applications built with React, Next.js, NestJS and .NET, including an online examination platform with an admin dashboard.",
  "/work/full-stack"
);

export default function FullStackLayout({ children, }: { children: React.ReactNode }) {
    return <section className="flex justify-center items-start h-full bg-background">{children}</section>
}