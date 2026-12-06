export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mostafa-saleh.vercel.app";

export const siteDescription =
  "Full-stack developer with 2+ years building web applications with React, Next.js, NestJS and .NET 9 (Blazor, EF Core, SignalR).";

const shareImage = {
  url: "/share-image.png",
  width: 1200,
  height: 630,
  alt: "Mostafa Saleh, Full-Stack Developer",
};

export const rootShare = {
  openGraph: {
    type: "website" as const,
    url: "/",
    siteName: "Mostafa Saleh",
    title: "Mostafa Saleh | Full-Stack Developer",
    description: siteDescription,
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Mostafa Saleh | Full-Stack Developer",
    description: siteDescription,
    images: [shareImage.url],
  },
};
