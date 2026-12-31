export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductFeature = {
  title: string;
  detail: string;
};

export type ProductBlock = {
  name: string;
  summary: string;
  features: ProductFeature[];
  specs: ProductSpec[];
  scenes: string[];
  image?: string;
  imageAlt?: string;
  /** 无可用宣传页图片时的占位说明。 */
  imageHint: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  points: string[];
  image?: string;
  imageAlt?: string;
  imageHint: string;
  blocks: ProductBlock[];
};

/** 产品介绍摘自五份宣传页，未补充宣传页以外的参数或表述。 */
export const products: Product[] = [
  {
    slug: "fracturing-sleeve",
    name: "无级全通径压裂智能滑套",
    tagline: "RFID标签球控制 · 全通径无级分段 · 射孔压裂一体化",
    summary:
      "针对深层、超深层、致密油气、页岩油气等复杂储层压裂改造需求开发的新一代智能压裂核心工具，结合RFID无线标签球识别技术，实现射孔压裂一体化作业（无需单独射孔）、无级分段精准压裂，彻底解决传统压裂技术施工工序繁琐、储层改造不充分、压裂后管柱通径受限影响后期作业等行业痛点，大幅提升压裂施工效率与储层改造效果，降低综合作业成本。",
    points: ["全通径无缩径设计", "RFID智能无线控制", "无级分段不限级数", "射孔压裂一体化"],
    image: "/images/products/fracturing-sleeve.png",
    imageAlt: "无级全通径压裂智能滑套结构图",
    imageHint: "无级全通径压裂智能滑套",
    blocks: [
      {
        name: "无级全通径压裂智能滑套",
        summary:
          "针对深层、超深层、致密油气、页岩油气等复杂储层压裂改造需求开发的新一代智能压裂核心工具，结合RFID无线标签球识别技术，实现射孔压裂一体化作业（无需单独射孔）、无级分段精准压裂。",
        features: [
          {
            title: "全通径无缩径设计",
            detail: "压裂完成后保持与套管一致的全通径，无任何内径缩径，不影响后期修井、测试、生产等作业",
          },
          {
            title: "RFID智能无线控制",
            detail: "通过RFID标签球无线识别控制滑套开关，无需机械投球、无需电缆作业，动作精准可靠",
          },
          {
            title: "无级分段不限级数",
            detail: "不受传统投球滑套级数限制，可实现任意段数无级精准分段压裂，满足体积压裂需求",
          },
          {
            title: "射孔压裂一体化",
            detail: "一趟管柱完成全部层段压裂，无需单独射孔作业，大幅缩短施工周期，降低作业风险",
          },
          {
            title: "耐高温高压性能",
            detail: "采用金属+橡胶组合密封，可适配120℃/150℃/180℃高温、70MPa/105MPa高压深层超深层储层",
          },
          {
            title: "综合作业成本低",
            detail: "减少施工工序与作业时间，降低压裂液、支撑剂消耗，单井作业成本显著降低",
          },
        ],
        specs: [
          { label: "适用套管规格", value: "5-1/2\"、7\" 等常规套管，可定制" },
          { label: "工作温度", value: "120℃ / 150℃ / 180℃ 可定制" },
          { label: "工作压力", value: "70MPa / 105MPa 可定制" },
          { label: "内通径", value: "全通径，与套管内径一致，无缩径" },
          { label: "控制方式", value: "RFID标签球无线识别控制" },
          { label: "分段能力", value: "无级限制，支持任意段数压裂" },
        ],
        scenes: [
          "深层、超深层油气藏分段压裂改造",
          "页岩气、致密油气水平井体积压裂",
          "常规油气藏增产改造分段压裂",
          "大位移井、复杂井况条件下压裂作业",
        ],
        image: "/images/products/fracturing-sleeve.png",
        imageAlt: "无级全通径压裂智能滑套结构图",
        imageHint: "无级全通径压裂智能滑套结构图",
      },
    ],
  },
  {
    slug: "layered-water-injection",
    name: "智能分层注水双系列产品",
    tagline: "缆控双模分注 · 声波无缆分注 | 适配不同井况，实现精准分层配注",
    summary:
      "两款产品均面向油田分层注水需求开发，实现分层流量、压力、温度实时监测与自动配水，解决传统分注测调效率低、精度差问题；两款产品通信方式、结构设计、适用场景不同，可根据井况条件灵活选择，满足直井、斜井、水平井、高温高压井、老井改造等不同分注场景需求。",
    points: ["缆控双模智能分注系统", "声波传输无缆智能分注系统", "分层流量、压力、温度实时监测", "自动配水"],
    image: "/images/products/acoustic-water-injection.png",
    imageAlt: "声波传输无缆智能分注系统结构图",
    imageHint: "智能分层注水产品",
    blocks: [
      {
        name: "缆控双模智能分注系统",
        summary: "电缆智能直读测调与偏心投捞水嘴双重保障，支持各层流量、压力、温度实时监测与远程自动测调。",
        features: [
          {
            title: "双模控制备份",
            detail: "电缆智能直读测调+偏心投捞水嘴双重保障，解决电缆老化、水嘴卡滞问题",
          },
          {
            title: "外贴式超声计量",
            detail: "非接触式流量测量，不堵塞、无压损，抗结垢、抗砂卡，测量精度高",
          },
          {
            title: "实时在线监测",
            detail: "单芯载波通信，实时监测各层流量/压力/温度，支持远程自动测调、在线验封",
          },
          {
            title: "水嘴可投捞更换",
            detail: "水嘴组件可投捞更换，无需起管柱，延长工具使用寿命，降低维护成本",
          },
        ],
        specs: [
          { label: "最大外径", value: "Φ114mm" },
          { label: "工作压力", value: "60MPa" },
          { label: "工作温度", value: "125℃" },
          { label: "流量范围", value: "5~150m³/d" },
          { label: "测量精度", value: "±2%FS" },
          { label: "压力精度", value: "±0.1%FS" },
          { label: "温度精度", value: "±1℃" },
          { label: "主体材质", value: "42CrMo，水嘴可投捞更换" },
        ],
        scenes: [
          "高温高压深井、出砂结垢井长期分注",
          "要求长期实时监测、远程控制的注水井",
          "新建井、注采联动配套注水井",
        ],
        // 宣传页中该系统配图为 EMF。转换后只剩标注文字，工具图未能还原，因此保留占位。
        imageHint: "缆控双模智能分注系统结构图（宣传页为 EMF，未能完整还原）",
      },
      {
        name: "声波传输无缆智能分注系统",
        summary: "声波沿油管双向传输，无需电缆，井下电池供电，一趟管柱完成全井分注。",
        features: [
          {
            title: "无缆声波通信",
            detail: "超磁致伸缩换能器，声波沿油管双向传输，无需电缆，施工简单",
          },
          {
            title: "双重通信备份",
            detail: "声波通信为主，备用压力脉冲通信，通信可靠，传输距离1200~1500m",
          },
          {
            title: "长寿命电池供电",
            detail: "井下电池供电，工作寿命≥3年，无需地面供电，维护成本低",
          },
          {
            title: "一趟管柱作业",
            detail: "无需电缆作业、无需投捞测调，一趟管柱完成全井分注，作业效率高",
          },
        ],
        specs: [
          { label: "最大外径", value: "Φ114mm" },
          { label: "工作压力", value: "60MPa" },
          { label: "工作温度", value: "125℃" },
          { label: "流量范围", value: "5~100m³/d" },
          { label: "测量精度", value: "±2%FS" },
          { label: "通信距离", value: "水井≥1200m，油井≥1500m" },
          { label: "井下工作寿命", value: "≥3年，电池供电" },
        ],
        scenes: [
          "无法进行电缆作业的复杂井况、大斜度井",
          "老井改造、低成本分注、带压作业井",
          "细分层精细注水、偏远井分注",
        ],
        image: "/images/products/acoustic-water-injection.png",
        imageAlt: "声波传输无缆智能分注系统结构图",
        imageHint: "声波传输无缆智能分注系统结构图",
      },
    ],
  },
  {
    slug: "injection-production",
    name: "智能注采联动整体解决方案",
    tagline: "有缆智能分注 + 有缆智能分采 + 大数据智能决策 · 注采一体稳油控水",
    summary:
      "整套方案由井下有缆智能分注系统、有缆智能分采系统和地面大数据注采联动平台三部分组成，通过钢管电缆实现井下与地面双向实时通信，突破传统“精细分注、笼统采油”的技术瓶颈，实现注水井分层精准配注、采油井分层精细配产、注采井组大数据智能优化闭环控制，自动识别水流优势通道、生成最优注采方案，实现区块整体稳油控水、提高采收率，已在长庆、华北、新疆、延长等国内多个油田现场应用验证。",
    points: ["有缆智能分注系统", "有缆智能分采系统", "注采联动智能平台", "注采一体稳油控水"],
    // Source: https://commons.wikimedia.org/wiki/File:BHP-Shenzi_deepwater_offshore_production_platform_(51115227966).jpg
    // Public domain BSEE photo. Resized from the original.
    image: "/images/products/offshore-platform.jpg",
    imageAlt: "海上石油平台",
    imageHint: "海上石油平台现场照片",
    blocks: [
      {
        name: "有缆智能分注系统（注水端）",
        summary: "为联动平台提供注水端实时动态数据，实现“注够水、注好水”。",
        features: [
          { title: "电缆直读双向通信", detail: "实时监测各层流量、压力、温度" },
          { title: "远程自动测调、在线验封", detail: "实现分层精准配注" },
          { title: "井况适配", detail: "支持直井/斜井/水平井/海上油田，耐温150℃耐压80MPa" },
          { title: "注水端数据", detail: "为联动平台提供注水端实时动态数据，实现“注够水、注好水”" },
        ],
        specs: [
          { label: "通信方式", value: "电缆直读双向通信" },
          { label: "耐温耐压", value: "耐温150℃，耐压80MPa" },
          { label: "适用井型", value: "直井、斜井、水平井、海上油田" },
        ],
        scenes: ["注水井分层精准配注", "注采联动配套注水井"],
        // Source: https://commons.wikimedia.org/wiki/File:BHP-Shenzi_deepwater_offshore_production_platform_(51115227966).jpg
        image: "/images/products/offshore-platform.jpg",
        imageAlt: "海上石油平台",
        imageHint: "海上石油平台现场照片",
      },
      {
        name: "有缆智能分采系统（采油端）",
        summary: "为联动平台提供采油端实时生产数据，实现“精细采、控含水”。",
        features: [
          { title: "分层测控", detail: "分层测控解决层间干扰，实时监测各层压力/温度/产液/含水" },
          { title: "远程控制油嘴开度", detail: "实现精细配产、稳油控水、智能找堵水" },
          { title: "含水测量与防砂", detail: "支持微波法全量程含水测量，防砂设计适应出砂井" },
          { title: "采油端数据", detail: "为联动平台提供采油端实时生产数据，实现“精细采、控含水”" },
        ],
        specs: [{ label: "监测参数", value: "各层压力、温度、产液、含水" }],
        scenes: ["采油井分层精细配产", "稳油控水、智能找堵水"],
        imageHint: "有缆智能分采系统（宣传页未单独提供该系统图片）",
      },
      {
        name: "注采联动智能平台（决策端）",
        summary: "大数据算法计算井间连通系数，自动识别水流优势通道，并下发控制指令。",
        features: [
          { title: "井间连通分析", detail: "大数据算法计算井间连通系数，自动识别水流优势通道" },
          { title: "方案优选", detail: "智能模拟数十万种注采方案，自动优选最优配注配产参数" },
          { title: "闭环控制", detail: "自动下发控制指令到井下分注/分采设备，形成闭环控制" },
          { title: "效果评价", detail: "定量评价注水效果，预测产油产水，指导调剖堵水措施" },
        ],
        specs: [
          { label: "区块整体产油", value: "提升5%以上" },
          { label: "注水量", value: "降低4%" },
          { label: "分采井单井产油", value: "最高提升27.9%" },
        ],
        scenes: [
          "老油田高含水期稳油控水，提高水驱采收率",
          "注采井组整体优化，解决层间矛盾、水窜问题",
          "精细水驱开发油田，数字化、智能化油田建设",
          "稠油、低渗等复杂油藏注采参数动态优化",
        ],
        imageHint: "注采联动智能平台（宣传页未单独提供平台界面图）",
      },
    ],
  },
  {
    slug: "well-testing-tools",
    name: "油田试井测调仪器系列",
    tagline: "五参数超声测井 · 同心智能测调 · 偏心流量测调 | 覆盖注水井测井、测调全场景",
    summary:
      "系列产品覆盖注水井注入剖面测井、分层流量测调全作业流程，包含五参数超声组合测井仪、同心智能测调系统、偏心流量测调系统三类产品，分别满足吸水剖面测试、同心分注测调、偏心分注测调不同作业需求，测量精度高、作业效率高、适配性强，可满足陆地及海上油田不同井况测井测调作业。",
    points: ["五参数超声测井仪", "同心智能测调系统", "偏心流量测调系统"],
    image: "/images/products/ultrasonic-logging.png",
    imageAlt: "五参数超声测井仪",
    imageHint: "油田试井测调仪器",
    blocks: [
      {
        name: "五参数超声测井仪",
        summary: "注水井注入剖面测井专用仪器，一次下井同步获取五项参数，超声流量无运动部件，可靠性高，适应高温高压深井。",
        features: [
          { title: "五参数同测", detail: "磁定位、伽马、井温、压力、流量一次完成" },
          { title: "超声计量", detail: "无机械部件，不卡堵，测量精度高重复性好" },
          { title: "高温高压", detail: "耐温155℃，耐压80MPa，适配陆地及海上井" },
          { title: "曼码传输", detail: "单芯电缆供电通信，抗干扰能力强" },
        ],
        specs: [
          { label: "外径", value: "Φ38mm" },
          { label: "耐温", value: "-40~155℃" },
          { label: "耐压", value: "≤80MPa" },
          { label: "流量范围", value: "1~300m³/d" },
          { label: "流量精度", value: "≤±2%" },
          { label: "压力精度", value: "≤0.5%" },
          { label: "温度精度", value: "±2℃" },
        ],
        scenes: ["注水井吸水剖面测试", "深井、超深井、海上测井", "验封、找漏、分层测试"],
        image: "/images/products/ultrasonic-logging.png",
        imageAlt: "五参数超声测井仪",
        imageHint: "五参数超声测井仪",
      },
      {
        name: "同心智能测调系统",
        summary: "与同心配水器配套使用，一次下井完成多层流量测试与调配，导向对接成功率高，测调效率高，适应大斜度井。",
        features: [
          { title: "同心导向对接", detail: "一次对接成功率≥98%，无需反复调整" },
          { title: "边测边调", detail: "实时监测流量压力，同步调节水嘴开度" },
          { title: "高效作业", detail: "一次下井完成全井测调，作业时间缩短60%" },
          { title: "大斜度适配", detail: "适应井斜≤60°，通过性好不卡井" },
        ],
        specs: [
          { label: "外径", value: "Φ38/42mm" },
          { label: "耐温", value: "125/150℃" },
          { label: "耐压", value: "60/80MPa" },
          { label: "流量范围", value: "5~300m³/d" },
          { label: "调节精度", value: "±2%FS" },
          { label: "单层测调", value: "≤5分钟，支持存储/直读模式" },
        ],
        scenes: ["同心分注井流量测调", "大斜度井、定向井、水平井", "新建井高效测调、验封"],
        image: "/images/products/concentric-adjustment.png",
        imageAlt: "同心智能测调系统",
        imageHint: "同心智能测调系统",
      },
      {
        name: "偏心流量测调系统",
        summary: "与常规偏心配水器配套使用，技术成熟应用广泛，支持水嘴投捞更换，操作简单成本低，适配老井改造。",
        features: [
          { title: "技术成熟", detail: "与常规偏心配水器完全兼容，现场应用广" },
          { title: "投捞可调", detail: "支持水嘴投捞更换，单层调节不影响其他层" },
          { title: "成本低廉", detail: "结构简单易维护，作业成本低，无需动管柱" },
          { title: "模式灵活", detail: "支持直读实时测调，也可存储式测量" },
        ],
        specs: [
          { label: "外径", value: "Φ38/44mm" },
          { label: "耐温", value: "125℃" },
          { label: "耐压", value: "60MPa" },
          { label: "流量范围", value: "5~500m³/d" },
          { label: "调节精度", value: "±3%FS" },
          { label: "投捞成功率", value: "≥95%，适配常规偏心管柱" },
        ],
        scenes: ["常规偏心分注井测调", "老井分注改造、常规直井", "低成本分注日常测调、验封"],
        imageHint: "偏心流量测调系统（宣传页未提供该产品图片）",
      },
    ],
  },
  {
    slug: "electronic-pressure-gauges",
    name: "系列高精度电子压力计",
    tagline: "全规格覆盖 · 高温高压 · 高可靠长寿命 | 全系列井下压力温度测试解决方案",
    summary:
      "YL系列电子压力计是我司面向油田井下压力温度测试开发的全系列化产品，覆盖不同直径、不同温压等级、不同存储容量、不同工作模式，可满足直读测井、存储试井、井下长期监测、高温高压深井测试、小井眼测试等全场景压力温度测试需求。产品测量精度高、长期稳定性好、抗恶劣环境能力强，已在国内各大油田及海上油田广泛应用，可根据客户需求定制特殊规格产品，提供完整的井下压力测试解决方案。",
    points: ["全规格系列覆盖", "高精度高稳定性", "多工作模式支持", "定制化服务能力"],
    imageHint: "系列高精度电子压力计（宣传页未提供产品图片）",
    blocks: [
      {
        name: "YL系列电子压力计",
        summary:
          "面向油田井下压力温度测试开发的全系列化产品，覆盖不同直径、不同温压等级、不同存储容量、不同工作模式。",
        features: [
          {
            title: "全规格系列覆盖",
            detail:
              "提供Φ16~Φ38mm多种直径，耐温85℃~200℃、耐压40MPa~150MPa全等级产品，常规型号现货供应，特殊参数可定制",
          },
          {
            title: "高精度高稳定性",
            detail: "压力测量精度最高0.02%FS，温度精度±0.2℃，零点漂移小，长期工作稳定性好，测试数据可靠",
          },
          {
            title: "高可靠工业设计",
            detail: "全金属密封结构，抗冲击、抗振动、耐腐蚀，适应井下高温高压高腐蚀恶劣环境，无故障工作时间长",
          },
          {
            title: "大容量低功耗",
            detail: "存储容量最高1000万组数据，低功耗设计电池寿命最长可达3年，采样间隔1ms~24h可编程设置",
          },
          {
            title: "多工作模式支持",
            detail: "支持存储式、电缆直读式、无线传输等多种工作模式，适配不同作业工艺，满足不同测试场景需求",
          },
          {
            title: "定制化服务能力",
            detail: "可根据客户特殊需求定制小直径、超高温、超高压、超长工作时间等特殊规格产品，提供完整测试方案",
          },
        ],
        specs: [
          { label: "仪器外径", value: "Φ16mm / Φ19mm / Φ22mm / Φ25mm / Φ32mm / Φ36mm / Φ38mm 全系列可选" },
          { label: "工作温度", value: "-40℃ ~ +85℃ / +125℃ / +150℃ / +175℃ / +200℃ 多温级可选" },
          { label: "工作压力", value: "0~40MPa / 60MPa / 80MPa / 100MPa / 125MPa / 150MPa 多量程可选" },
          { label: "压力精度", value: "最高0.02%FS，常规0.05%FS" },
          { label: "温度精度", value: "±0.2℃ ~ ±0.5℃" },
          { label: "存储容量", value: "100万组 ~ 1000万组可选" },
          { label: "电池工作时间", value: "30天 ~ 3年，低功耗设计，采样间隔可编程" },
        ],
        scenes: [
          "常规油水井压力温度测试、稳定试井、压力恢复/压降测试",
          "高温高压深井、超深井、海上油气井压力监测",
          "小井眼、特殊管柱井、侧钻井压力测试",
          "井下长期压力监测、产能试井、干扰试井、脉冲试井",
          "压裂、酸化、注水等措施作业过程压力监测",
        ],
        imageHint: "系列高精度电子压力计（宣传页未提供产品图片）",
      },
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((item) => item.slug === slug);
}
