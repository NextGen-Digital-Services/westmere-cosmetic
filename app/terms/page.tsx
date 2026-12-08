import { PolicyPageView } from "@/components/store/PolicyPageView";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Storefront terms and salon appliance usage notices.",
  path: "/terms",
});

export default function TermsPage() {
  return <PolicyPageView slug="terms" />;
}
