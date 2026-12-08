import { PolicyPageView } from "@/components/store/PolicyPageView";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How local browser storage is used on this frontend demonstration storefront.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PolicyPageView slug="privacy" />;
}
