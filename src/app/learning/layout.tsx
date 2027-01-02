import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বালাইনাশক জ্ঞান ও দক্ষতা কেন্দ্র",
  description: "ডিলার, কৃষক, সম্প্রসারণকর্মী ও শিক্ষার্থীদের জন্য স্বাধীন, স্বেচ্ছামূলক বাংলা শেখার রিসোর্স—১০টি বিষয়, অনুশীলন, কুইজ ও নিরাপত্তা চেকলিস্ট।",
  alternates: { canonical: "/learning" },
  openGraph: {
    title: "বালাইনাশক জ্ঞান ও দক্ষতা কেন্দ্র",
    description: "আইন, লেবেল যাচাই, নিরাপদ ব্যবহার ও হাতে-কলমে শেখার স্বাধীন রিসোর্স।",
    url: "/learning",
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, type: "image/png", alt: "বালাইনাশক আইন—স্বাধীন ফিল্ড গাইড ও শেখার কেন্দ্র" }],
  },
};
export default function LearningLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
