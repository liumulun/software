# 传泰智能企业官网

本目录是传泰智能（Chuantai）官网源码。完整的运行、环境变量、构建与部署说明见仓库根目录 `README.md`。

```bash
npm install
cp .env.example .env.local
npm run dev
```

构建与打包：

```bash
npm run build
npm run pack:static
```

构建产物位于 `out/`。`NEXT_PUBLIC_FORM_ENDPOINT` 为联系表单的第三方提交地址，说明见根目录 README。
