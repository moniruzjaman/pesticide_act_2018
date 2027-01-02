import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ডিলার-শপ সিমুলেটর",
  description: "লেবেল যাচাই, মজুত ও মেয়াদ, কৃষকের সঙ্গে দায়িত্বশীল যোগাযোগ এবং নৈতিক নথি ব্যবস্থাপনা নিয়ে বিনামূল্যের স্বাধীন অনুশীলন।",
  alternates: { canonical: "/learning/dealer-simulator" },
  openGraph: {
    title: "ডিলার-শপ সিমুলেটর | বালাইনাশক জ্ঞান ও দক্ষতা কেন্দ্র",
    description: "চারটি বাস্তবধর্মী পরিস্থিতিতে নিরাপদ ও দায়িত্বশীল দোকান ব্যবস্থাপনা অনুশীলন করুন। স্বাধীন শিক্ষামূলক রিসোর্স।",
    url: "/learning/dealer-simulator",
    images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, type: "image/png", alt: "বালাইনাশক আইন ও স্বাধীন শেখার কেন্দ্র" }],
  },
};
export default function DealerSimulatorLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
