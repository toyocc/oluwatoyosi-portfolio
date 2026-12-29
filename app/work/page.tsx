import type { Metadata } from "next";
import { PageStub } from "@/components/page-stub";

export const metadata: Metadata = { title: "Work - Toyosi Falodun" };

export default function WorkPage() {
  return (
    <PageStub
      title="Work"
      note="Full case studies are being designed next. The selected work on the landing page is the preview."
    />
  );
}
