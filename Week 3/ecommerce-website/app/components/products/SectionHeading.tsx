import type { SectionHeaderProps } from "@/app/types/product";

export default function SectionHeading({
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>

      {description && (
        <p className="mt-2 text-sm text-gray-500 sm:text-base">{description}</p>
      )}
    </div>
  );
}
