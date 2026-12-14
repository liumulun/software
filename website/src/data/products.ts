export type Product = {
  slug: string;
  name: string;
  summary: string;
  points: string[];
  /** 图片占位说明，替换正式图片时对照此字段命名文件。 */
  imageHint: string;
};

export const products: Product[] = [
  {
    slug: "line-control",
    name: "产线智控系统",
    summary: "对接现有 PLC、扫码与工位终端，统一采集节拍、停机与工艺参数，支持按产线逐步上线。",
    points: ["工位状态实时看板", "工艺参数留痕", "异常停机归类"],
    imageHint: "产线智控系统界面或现场工位照片",
  },
  {
    slug: "vision-inspection",
    name: "工业视觉质检",
    summary: "面向外观、装配完整性与标识核对，输出可追溯的检测记录，便于质量复盘与客户审核。",
    points: ["缺陷分类记录", "批次追溯", "与产线节拍匹配"],
    imageHint: "视觉检测工位或缺陷样例图",
  },
  {
    slug: "predictive-maintenance",
    name: "设备预测性维护",
    summary: "结合运行时长、振动与报警履历，提示需要关注的设备，减少突发停机对交付的影响。",
    points: ["设备健康档案", "保养计划提醒", "故障履历检索"],
    imageHint: "设备状态看板或车间设备照片",
  },
  {
    slug: "factory-data",
    name: "工厂数据平台",
    summary: "把产线、质量与设备数据汇总到同一视图，供生产、质量与管理层按权限查看。",
    points: ["多产线汇总", "报表导出", "角色权限"],
    imageHint: "工厂数据平台界面截图",
  },
];

export const services = [
  {
    title: "现场调研与方案",
    description: "梳理现有设备接口、网络条件与质量要求，给出分阶段实施范围。",
  },
  {
    title: "部署与联调",
    description: "在不停产或短暂停线窗口完成安装、联调与操作培训。",
  },
  {
    title: "运维与迭代",
    description: "提供约定响应时效的远程与现场支持，并按产线变化调整配置。",
  },
];
