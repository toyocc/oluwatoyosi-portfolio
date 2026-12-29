import type { Metadata } from "next";
import { PageStub } from "@/components/page-stub";

export const metadata: Metadata = { title: "Contact - Toyosi Falodun" };

export default function ContactPage() {
  return (
    <PageStub
      title="Contact"
      note="A proper contact page is on the way. For now, reach me at toyosifalodun0@gmail.com."
    />
  );
}
