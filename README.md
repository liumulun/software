# 川泰能源企业官网

站点代码位于 `website/`。这是陕西川泰能源科技开发有限公司的中文企业官网，使用 Next.js App Router、TypeScript、Tailwind CSS 与 shadcn/ui，并配置为静态导出，便于部署到静态托管。产品介绍摘自产品宣传页。

## 环境要求

- Node.js 20 或更高版本
- npm

## 本地运行

```bash
cd website
npm install
cp .env.example .env.local
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 环境变量

复制 `website/.env.example` 为 `website/.env.local`（本地）或 `website/.env.production`（构建）。

| 变量 | 说明 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 站点正式地址，用于 canonical、Open Graph 与 sitemap。未设置时使用 `https://chuantai-tech.com`。 |
| `NEXT_PUBLIC_FORM_ENDPOINT` | 联系表单的第三方提交地址。表单以 `POST` 发送 JSON，字段为 `name`、`company`、`phone`、`email`、`topic`、`message`、`source`。接口需允许浏览器跨域请求。未配置时，表单仍会做前端校验，提交时提示接口尚未配置。 |

`NEXT_PUBLIC_` 变量会在构建时写入静态文件。修改后需要重新执行构建。

## 构建、导出与部署

静态导出由 `website/next.config.ts` 中的 `output: 'export'` 完成。执行构建后，产物位于 `website/out/`。

```bash
cd website
npm install
npm run build
```

打包静态产物：

```bash
cd website
npm run pack:static
```

该命令会先构建，再生成 `website/chuantai-web-static.tar.gz`，压缩包根目录即为站点文件。

也可以在构建后手动打包：

```bash
cd website
tar -czf chuantai-web-static.tar.gz -C out .
# 或
cd website/out && zip -r ../chuantai-web-static.zip .
```

本地预览导出结果：

```bash
cd website
npx --yes serve out
```

部署到 Nginx 时，将 `out/` 目录内容同步到站点根目录，并让未知路径回退到 `404.html`。配置了 `trailingSlash: true`，页面以目录形式输出，例如 `about/index.html`。

```bash
rsync -av --delete website/out/ user@host:/var/www/chuantai/
```

部署到对象存储或其它静态托管时，上传 `website/out/` 中的全部文件，并保持目录结构。

静态导出后不使用 `next start`。

## 上线前替换

- 公司地址已写入 `website/src/lib/site.ts`。电话与邮箱仍为占位，确认后替换
- 图片占位组件见 `website/src/components/image-placeholder.tsx`，正式图片可放入 `website/public/images/`
- 网站标识为 `website/public/images/brand/logo-mark.png`，分享图为 `website/public/images/brand/og.png`
- 高德地图 iframe 占位与替换说明见 `website/src/components/amap-embed.tsx`
- 公司介绍、案例与新闻为展示文案，发布前请换成确认后的内容

## 页面

- `/` 首页
- `/about/` 关于我们
- `/products/` 产品服务
- `/news/` 新闻动态
- `/news/[slug]/` 新闻详情
- `/contact/` 联系我们
- `/privacy/` 隐私政策
- 未匹配路径显示 404 页面
