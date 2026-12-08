import { PolicyPageView } from "@/components/store/PolicyPageView";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Shipping & Returns",
  description: "Shipping rates, free shipping thresholds, and hygiene return guidelines.",
  path: "/shipping-returns",
});

export default function ShippingReturnsPage() {
  return <PolicyPageView slug="shipping-returns" />;
}
