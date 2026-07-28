import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Certificate Verification | Techglaz Labs",
  description: "Verify authentic engineering training & internship certificates issued by Techglaz Labs Private Limited.",
};

export default function VerifyCertificatePage() {
  redirect("https://techglaz.com/certificate-verification/");
}
