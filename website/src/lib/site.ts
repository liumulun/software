/** 站点基础信息。电话、地址、邮箱为展示占位，上线前请替换为正式资料。 */
export const siteConfig = {
  name: "传泰智能",
  nameEn: "Chuantai",
  legalName: "传泰智能科技有限公司",
  tagline: "面向制造现场的工业智能与数字化交付",
  description:
    "传泰智能面向离散制造企业，提供产线智控、工业视觉质检、设备预测性维护与工厂数据平台，帮助现场把过程数据变成可执行的生产决策。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.chuantai.example",
  phone: "400-800-0000",
  phoneHref: "tel:4008000000",
  email: "contact@chuantai.example",
  address: "江苏省苏州市工业园区星湖街 328 号",
  hours: "工作日 09:00–18:00",
};

export const navItems = [
  { href: "/", label: "首页" },
  { href: "/about/", label: "关于我们" },
  { href: "/products/", label: "产品服务" },
  { href: "/news/", label: "新闻动态" },
  { href: "/contact/", label: "联系我们" },
] as const;
