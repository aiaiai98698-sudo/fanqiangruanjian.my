# SEO / GEO / AEO 审计总览（含 V2.0 预防性审计复测记录）

- **审计对象**：`翻墙软件`（`https://fanqiangruanjian.my`）
- **最新构建日期**：2026-12-15
- **默认索引策略**：`process.env.INDEXABLE !== 'false'`（默认 `indexable: true`；传 `INDEXABLE=false` 即时切换全站 `noindex, nofollow` + `Disallow: /`）

## 核心验证指标与复测结论

| 审计维度 | 执行命令 / 工具 | 结果 | 实测详情 |
|---|---|---|---|
| V2.0 预防性全站审计（只读基线 -> 授权修复 -> 独立复测） | V2.0 全站扫描 + [Preventive_SEO_Audit_Report.md](reports/Preventive_SEO_Audit_Report.md) | **PASS（100.0 / 100 已测，覆盖率 91.2%）** | 4 项 `P2` 全部闭环修复（`0` 跨级标题、`0` 404 canonical、`0` 不可达页、`0` FAQ 重复套话）；`0 P0 / 0 P1` |
| 技术 SEO / Schema / Robots / Sitemap | `npm run audit:seo` | **PASS** | `136` 页零错误 / 零警告，`134` 条规范 URL 入库 `sitemap.xml`，`133` 页 `FAQPage` JSON-LD 与 DOM `<h3>` 逐字同步 |
| 内容卫生与防泄漏扫描 | `npm run audit:content` | **PASS** | `136` 页 `0` 未解析 `**`、`0` 重复 `<h2>`、`0` 机器本地路径、图片与组件宽高全声明 |
| 支柱与 P0 实体内容深度校验 | `npm run audit:pillars` & `npm run audit:entities` | **PASS** | `37` 个专题支柱页 `8,200–9,323` 汉字；`29` 个 P0 对比与实体页 `4,421–7,506` 汉字 |
| 计算器与商业/隐私逻辑校验 | `npm run test:logic` | **PASS** | 光速云推广码 `keqgvT5Y` / `AMM`、Roxi、15 家固定排序及本地纯前端校验通过 |
| Pagefind 中文全文搜索 | `npm run build` + `npm run test:browser` | **PASS** | 索引 `134` 个页面 / `79,343` 纯正文词（`zh-cn`），`16/16` 核心测试词全部命中 |
| Playwright 10 视口 E2E & 扩展 34 路由 | `npm run test:browser` + V2.0 Playwright 巡检 | **PASS** | `320px–1920px` 全通过、`max CLS = 0`、`0` 横向溢出、真 `HTTP 404`、5 核心页禁用 JS 静态直出完整可读 |
| IndexNow 干跑验证 | `npm run indexnow:dry` | **PASS** | `134` 条规范 URL 载荷已就绪，严格零外部推送 |
| 线上生产响应 / GSC / Bing / CrUX | `CI-08` / `GA-05` / `UX-06` | **BLOCKED / NOT_RUN** | 尚未执行生产部署，待正式上线后开展线上实测 |

## 相关非公开详细审计产物
- [Preventive_SEO_Audit_Report.md](reports/Preventive_SEO_Audit_Report.md)
- [site-url-inventory.csv](reports/site-url-inventory.csv)
- [site-content-depth-audit.csv](reports/site-content-depth-audit.csv)
- [preventive-seo-findings.json](reports/preventive-seo-findings.json)
- [preventive-seo-progress.json](reports/preventive-seo-progress.json)
