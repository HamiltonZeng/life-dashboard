# 人生面板 · Life Dashboard

## v0.5 本机 Docker 版

在 `v0.3/` 目录执行 `node scripts/init.mjs` 和 `docker compose -f compose.local.yaml up -d --build --wait`。浏览器访问 [本机人生面板](http://127.0.0.1:18385/)。登录口令由初始化脚本生成，保存在本机 `v0.3/.secrets/development.env` 的 `LOCAL_LOGIN_SECRET` 项。

首页集中处理今日任务、手动记录、提交回执与固定趋势。手机底部的「回顾」可进入报告、数值和成就。运行目录沿用 `v0.3/`，应用版本为 `0.5.0`，备份格式继续使用 v3。

- [前端界面设计稿（桌面、手机与交互状态）](design/v0.5/前端界面设计稿.md)
- [Stitch 视觉改版与双版本交付](log/v0.5/Stitch视觉改版与双版本交付_2026-12-04.md)
- [开发与运维交接](design/v0.5/开发与运维交接.md)
- [离线验收与基线对照](log/v0.5/验收结果.json)
- [参赛演讲 PPT](design/competition/人生面板-参赛演讲.pptx)（[演讲与答辩交接](design/competition/参赛演讲交接.md)）

## 规划与历史进展

- [v0.3 功能冒烟与 PR #3 核验](log/v0.3/合并核验与功能冒烟_2026-11-25.md)
- [v0.3 修复与开发日志](log/v0.3/修复与版本调整_2026-11-27.md)
- [v0.3 缺陷清单](log/v0.3/现阶段Bug与处理清单_2026-11-27.md)
- [v0.4 Harness 开发规划](design/v0.4/Harness开发规划.md)
- [v0.5 前端升级方案](design/v0.5/前端升级方案.md)

## v0.2 候选版

本机 Docker、单用户生活记录工具：用记录事实驱动任务进度、数值趋势、成就和代币账本。v0.2 候选支持个人资料、首页固定与极简模式、每日/周常/月常任务，以及带发生时间和来源的个人观测。

- [功能介绍与启动](v0.2/README.md)
- [v0.2 发布说明](v0.2/RELEASE_NOTES.md)
- [第三阶段验收与部署边界](v0.2/docs/v02-phase3/README.md)
- [v0.1 历史介绍](v0.1/README.md)

默认 AI 和 3D 形象保持禁用；AI 输入只保存本机草稿。代码候选发布与 18080 主环境升级分别执行，预览数据不会替换主库。
