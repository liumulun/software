import { siteConfig } from "@/lib/site";

/**
 * 高德地图嵌入占位。
 * 替换步骤：
 * 1. 在高德地图网页搜索公司地址：陕西省西安市高新区锦业路69号创业研发园A区9号10102-2室
 * 2. 将下方 iframe 的 src 替换为高德提供的嵌入链接。当前没有经纬度，不要自行补坐标。
 *    可用检索地址作为嵌入查询，例如：
 *    https://uri.amap.com/search?keyword=陕西省西安市高新区锦业路69号创业研发园A区9号10102-2室
 * 3. 按实际位置更新 title，并确认静态站点允许加载 uri.amap.com。
 * 当前 src 使用 about:blank，仅标明地图区域，不能作为正式定位使用。
 */
export function AmapEmbed() {
  const mapQuery = `https://uri.amap.com/search?keyword=${encodeURIComponent(siteConfig.address)}`;

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="relative h-72 md:h-80">
        <iframe
          title={`${siteConfig.legalName} 办公地址地图（占位，待替换为高德地图嵌入）`}
          // 占位 src：上线前替换为高德地图嵌入地址。待替换查询：陕西省西安市高新区锦业路69号创业研发园A区9号10102-2室
          src="about:blank"
          data-map-query={mapQuery}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#eef2f6] px-6 text-center">
          <p className="text-sm font-medium text-ink">高德地图占位</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-body">
            此处预留高德地图 iframe。替换正式嵌入地址后，可移除本层说明。当前展示地址：
            {siteConfig.address}
          </p>
        </div>
      </div>
    </div>
  );
}
