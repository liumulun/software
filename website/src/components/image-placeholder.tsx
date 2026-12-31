import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  /** 占位说明，同时作为无障碍标签。替换正式图片时保留语义化 alt。 */
  label: string;
  className?: string;
  tone?: "light" | "dark";
};

/**
 * 图片占位。替换步骤：
 * 1. 将正式图片放入 public/images/，建议使用 WebP 或 JPG。
 * 2. 用 next/image 替换本组件，例如：
 *    <Image src="/images/hero.jpg" alt="产线现场" width={1200} height={800} className="h-full w-full object-cover" />
 * 3. 静态导出已设置 images.unoptimized，替换后无需改回默认优化。
 */
export function ImagePlaceholder({ label, className, tone = "light" }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex h-full min-h-40 w-full flex-col items-center justify-center gap-2 px-4 text-center",
        tone === "dark" ? "bg-[#122033] text-white/80" : "bg-[#eef2f6] text-body",
        className,
      )}
    >
      <span className="text-sm font-medium">{label}</span>
      <span className={cn("text-xs", tone === "dark" ? "text-white/55" : "text-subtle")}>
        图片占位，待替换
      </span>
    </div>
  );
}
