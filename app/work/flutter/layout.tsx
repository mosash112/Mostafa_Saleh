import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Flutter Projects",
  "Mobile applications built with Flutter and Dart, including a published educational Android app.",
  "/work/flutter"
);

export default function FlutterLayout({ children, }: { children: React.ReactNode }) {
    return <section className="flex justify-center items-start h-full bg-background">{children}</section>
}