# KEYWORD-RESEARCH — 软件优先 SEO/GEO/AEO 关键词策略

## 1. 关键词分层（P0–P3 为编辑优先级，searchVolume 未核验统一为 null）
- **P0 核心品牌与行业词**：翻墙软件、翻墙软件推荐、翻墙软件大全、代理软件、代理客户端、VPN软件、VPN推荐、官方软件下载、光速云
- **P1 平台与主流客户端词**：Windows翻墙软件、Mac代理软件、安卓翻墙软件、iPhone翻墙软件、Linux代理软件、OpenWrt代理客户端、Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、FlClash、机场推荐、机场价格对比
- **P2 对比与故障排查词**：Clash与v2rayN区别、Clash与Mihomo区别、Shadowrocket与Stash区别、Clash Verge Rev打不开、订阅导入失败、TUN模式异常、退出软件后无法上网
- **P3 长尾与扩展专题词**：AI短剧制作、AI角色一致性、免费网络检测工具、各品牌历史套餐价格

## 2. 防止关键词内耗（Cannibalization Guard）
1. 统一以 `/software/{slug}/` 承载客户端介绍、官方入口、版本状态与基础设置；不拆分薄弱的每软件独立下载页。
2. 机场品牌一牌一页 `/brands/{slug}/`，不拆分空白的官网页、优惠码页与注册跳板页。
3. 跨库重复 AI 工具（ChatGPT、Claude、Gemini、DeepSeek、Runway 等）复用主实体 ID，短剧页通过角色关联链接回主档案或专题章节，严格区分产品、模型与地区版本（如即梦 ≠ Seedance、Flow ≠ Veo、剪映 ≠ CapCut）。
