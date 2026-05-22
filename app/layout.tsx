import type { Metadata, Viewport } from "next";
import { Figtree, Noto_Sans } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-heading",
});

const notoSans = Noto_Sans({
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://homecare.cppsw.com"),
  title: "HomeMediCare | Dịch vụ chăm sóc sức khỏe tại nhà Hà Nội",
  description:
    "HomeMediCare hỗ trợ chăm sóc sức khỏe tại nhà ở Hà Nội: vỗ rung long đờm, cắt chỉ/thay băng, truyền dịch theo chỉ định và chăm sóc bệnh nhân ung thư. Tư vấn qua Zalo/hotline 0909000999.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HomeMediCare | Chăm sóc sức khỏe tại nhà Hà Nội",
    description:
      "Dịch vụ chăm sóc sức khỏe tại nhà an toàn, tận tâm tại Hà Nội. Liên hệ Zalo/hotline 0909000999.",
    url: "https://homecare.cppsw.com/",
    siteName: "HomeMediCare",
    locale: "vi_VN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${figtree.variable} ${notoSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
