import Image from "next/image";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  src?: string;
  alt?: string;
  hint: string;
  className?: string;
  fit?: "contain" | "cover";
};

/** 有宣传页图片时展示原图；没有可还原图片时保留占位。 */
export function ProductImage({ src, alt, hint, className, fit = "contain" }: ProductImageProps) {
  if (!src) {
    return <ImagePlaceholder label={hint} className={className} />;
  }

  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-[#eef3f8]", className)}>
      <Image
        src={src}
        alt={alt || hint}
        width={1200}
        height={800}
        className={cn("h-full w-full", fit === "cover" ? "object-cover" : "object-contain p-4")}
      />
    </div>
  );
}
