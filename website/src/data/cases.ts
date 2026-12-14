export type CaseStudy = {
  title: string;
  industry: string;
  summary: string;
  result: string;
  /** 图片占位说明，替换案例图时对照此字段。 */
  imageHint: string;
};

export const cases: CaseStudy[] = [
  {
    title: "汽车零部件外观检测",
    industry: "汽车零部件",
    summary: "在终检工位接入视觉质检，按批次保存缺陷记录，替代部分人工目检并保留复检依据。",
    result: "检测记录可按批次调阅",
    imageHint: "汽车零部件检测产线",
  },
  {
    title: "电子装配节拍协同",
    industry: "电子制造",
    summary: "将扫码、工位状态与停机原因接入产线智控，班组长可在看板查看当班节拍与异常工位。",
    result: "异常停机原因可归类统计",
    imageHint: "电子装配产线工位",
  },
  {
    title: "装备制造设备运维",
    industry: "装备制造",
    summary: "为关键加工设备建立健康档案，结合报警履历安排保养，减少因突发故障导致的交付延误。",
    result: "保养计划按设备状态提示",
    imageHint: "加工设备运维现场",
  },
];
