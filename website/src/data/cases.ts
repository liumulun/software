export type CaseStudy = {
  title: string;
  industry: string;
  summary: string;
  result: string;
  image?: string;
  imageAlt?: string;
  /** 图片占位说明，替换案例图时对照此字段。 */
  imageHint: string;
};

/** 应用说明摘自《智能注采联动整体解决方案》宣传页，未补充其他油田项目细节。 */
export const cases: CaseStudy[] = [
  {
    title: "多个油田现场应用验证",
    industry: "注采联动",
    summary: "智能注采联动整体解决方案已在长庆、华北、新疆、延长等国内多个油田现场应用验证。",
    result: "已在多个油田应用验证",
    // Source: https://commons.wikimedia.org/wiki/File:BHP-Shenzi_deepwater_offshore_production_platform_(51115227966).jpg
    image: "/images/products/offshore-platform.jpg",
    imageAlt: "海上石油平台",
    imageHint: "智能注采联动现场应用",
  },
  {
    title: "区块整体注采优化",
    industry: "水驱开发",
    summary: "算法模拟数十万种注采方案自动寻优，用于区块整体稳油控水。",
    result: "区块整体产油提升5%以上，注水量降低4%",
    imageHint: "区块注采优化应用图（宣传页未单独提供）",
  },
  {
    title: "分采井产油效果",
    industry: "分层采油",
    summary: "分采系统用于分层精细配产，并有效控制含水率上升。",
    result: "分采井单井产油最高提升27.9%",
    imageHint: "分采井应用图（宣传页未单独提供）",
  },
];
