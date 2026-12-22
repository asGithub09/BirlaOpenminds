"use client";

import dynamic from "next/dynamic";

const VoicesOfTrust = dynamic(
  () => import("./VoicesOfTrust"),
  {
    ssr: false,
    loading: () => (
      <section
        aria-label="Loading testimonials"
        aria-busy="true"
        style={{ minHeight: 420 }}
      />
    ),
  }
);

export default function VoicesOfTrustClient() {
  return <VoicesOfTrust />;
}
