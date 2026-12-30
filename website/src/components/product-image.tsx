import Image from "next/image";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  src?: string;
  alt?: string;
  hint: string;
  className?: string;
};

/** 有宣传页图片时展示原图；没有可还原图片时保留占位，并在数据字段 imageHint 中说明原因。 */
export function ProductImage({ src, alt, hint, className }: ProductImageProps) {
  if (!src) {
    return <ImagePlaceholder label={hint} className={className} />;
  }

  return (
    <div className={cn("flex items-center justify-center bg-[#f4f7fb]", className)}>
      <Image
        src={src}
        alt={alt || hint}
        width={1200}
        height={800}
        className="h-full w-full object-contain p-3"
      />
    </div>
  );
}
