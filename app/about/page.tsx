import type { Metadata } from "next";
import { PageStub } from "@/components/page-stub";

export const metadata: Metadata = { title: "About - Toyosi Falodun" };

export default function AboutPage() {
  return (
    <PageStub
      title="About"
      note="The full story, principles, and experience timeline are coming to this page next."
    />
  );
}
