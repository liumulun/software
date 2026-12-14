export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  body: string[];
  /** 图片占位说明，替换封面时对照此字段。 */
  imageHint: string;
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "factory-data-platform-launch",
    title: "工厂数据平台完成多产线汇总能力更新",
    date: "2026-11-18",
    category: "产品",
    excerpt: "新版本支持按车间查看产量、合格率与设备停机，并可将当日报表导出给生产例会使用。",
    body: [
      "传泰智能完成工厂数据平台的一次功能更新。更新后，同一工厂内的多条产线可以在同一视图中汇总产量、一次合格率与停机时长。",
      "生产主管可以按车间、班次筛选数据，质量人员可以下钻到对应批次的检测记录。报表支持导出，便于例会沟通。",
      "该能力面向已经接入产线智控或视觉质检的客户。尚未接入的产线，可在现场调研后分步纳入。",
    ],
    imageHint: "工厂数据平台多产线汇总界面",
  },
  {
    slug: "vision-inspection-upgrade",
    title: "工业视觉质检增加标识核对与批次留存",
    date: "2026-10-09",
    category: "产品",
    excerpt: "针对装配完整性与标签一致性，检测结果按批次保存，便于后续抽检与客户审核调阅。",
    body: [
      "工业视觉质检模块新增标识核对。系统比对工单要求的型号、批次与标签内容，不一致时在工位提示并写入检测记录。",
      "检测图片与判定结果按批次留存，质量人员可按日期、产线与缺陷类型检索。留存周期可按客户的审核要求配置。",
      "该更新适用于电子装配与零部件外观检测场景。具体相机与光源方案仍需结合现场光照与节拍确认。",
    ],
    imageHint: "视觉质检工位检测画面",
  },
  {
    slug: "service-network-expansion",
    title: "华东区域现场支持安排说明",
    date: "2026-09-02",
    category: "服务",
    excerpt: "面向已交付客户，华东区域提供约定时效内的远程诊断，以及按项目安排的现场巡检。",
    body: [
      "传泰智能调整了华东区域的现场支持安排。已交付客户可通过服务热线提交故障描述，工程师先进行远程诊断。",
      "需要到场处理的问题，按项目约定安排现场支持。例行巡检可与保养计划一并预约。",
      "服务时间以合同约定为准。工作日咨询可通过官网电话或联系表单提交。",
    ],
    imageHint: "现场工程师支持服务场景",
  },
  {
    slug: "predictive-maintenance-notes",
    title: "设备预测性维护的现场数据准备要点",
    date: "2026-07-21",
    category: "实践",
    excerpt: "上线前需要确认设备编号、报警记录与保养台账是否连续，避免健康评估缺少基础数据。",
    body: [
      "设备预测性维护依赖连续的运行记录。实施前，建议先核对设备编号是否唯一，报警记录是否能对应到具体设备。",
      "保养台账如果仍以纸质或分散表格保存，可先导入近十二个月的记录，作为健康档案的初始数据。",
      "数据准备完成后，再按关键设备分批接入。非关键设备可以继续使用现有点检方式，待条件具备后再纳入。",
    ],
    imageHint: "设备台账与健康档案示意",
  },
];

export function getNewsBySlug(slug: string) {
  return newsArticles.find((item) => item.slug === slug);
}

export function getLatestNews(count = 3) {
  return [...newsArticles].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, count);
}
