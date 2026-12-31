/** 站点基础信息。公司名称、地址与域名来自用户提供的资料。电话、邮箱与工作时间仍为展示占位。 */
export const siteConfig = {
  name: "川泰能源",
  wordmark: "川泰能源科技",
  nameEn: "",
  legalName: "陕西川泰能源科技开发有限公司",
  tagline: "油田压裂、分层注水、注采联动与井下测试产品",
  description:
    "陕西川泰能源科技开发有限公司提供无级全通径压裂智能滑套、智能分层注水双系列产品、智能注采联动整体解决方案、油田试井测调仪器系列与系列高精度电子压力计。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://chuantai-tech.com",
  domain: "chuantai-tech.com",
  phone: "400-800-0000",
  phoneHref: "tel:4008000000",
  email: "contact@chuantai.example",
  address: "陕西省西安市高新区锦业路69号创业研发园A区9号10102-2室",
  hours: "工作日 09:00–18:00",
};

export const navItems = [
  { href: "/", label: "首页" },
  { href: "/about/", label: "关于我们" },
  { href: "/products/", label: "产品服务" },
  { href: "/news/", label: "新闻动态" },
  { href: "/contact/", label: "联系我们" },
] as const;
