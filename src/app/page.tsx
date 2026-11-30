import React from "react";
import HomeClient from "@/components/HomeClient";

export const metadata = {
  title: "MITRIXO: Enterprise Software House and SaaS Product Studio",
  description:
    "MITRIXO engineers custom SaaS platforms, IoT middleware, desktop utilities, and interactive visual products. Incorporating Mitry Visuals creative studio.",
  openGraph: {
    title: "MITRIXO: Enterprise Software House and SaaS Product Studio",
    description:
      "MITRIXO engineers custom SaaS platforms, IoT middleware, desktop utilities, and interactive visual products.",
    url: "https://mitrixo.com",
    siteName: "MITRIXO",
    locale: "en_US",
    type: "website",
  },
};

export default function Home() {
  return <HomeClient />;
}
