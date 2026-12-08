import { SkeletonBlock } from "@/components/ui/SkeletonBlock";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6">
      <SkeletonBlock className="h-12 w-2/3" />
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        <SkeletonBlock className="h-72" />
        <SkeletonBlock className="h-72" />
        <SkeletonBlock className="h-72" />
        <SkeletonBlock className="h-72" />
      </div>
    </div>
  );
}
