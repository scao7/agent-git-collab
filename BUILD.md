# Agent Git Collab Skill — 开源实现任务

## 一句话目标

参考 [Ponytail](https://github.com/DietrichGebert/ponytail)，做一个跨厂商的 GitHub 协作 Skill。Claude Code、Codex、Gemini / Antigravity 像独立开发者一样，通过 Issue、PR、Review 和 Commit 工作；所有项目事实记录在 GitHub，不依赖彼此的聊天上下文。

**不要做框架。** 不做 MCP Server、P2P、云端服务、模型 API 代理、数据库、后台守护进程、中央调度器。使用用户已有的 AI 订阅和 GitHub 授权。项目暂名 `agent-git-collab`，发布前检查名称。

## 实现

1. 先阅读 Ponytail 的 `INSTALL.md`、`skills/`、`hooks/` 和各客户端 plugin manifests。借鉴它的一份核心 Skill + 原生轻量适配方式，不复制不相关的功能；若复用源码，遵守其 MIT 许可并保留声明。
2. 以附带的 `skills/agent-git-collab/SKILL.md` 为唯一核心规范，保持简短。用户先对指定仓库启用，再让 Agent 自己操作 GitHub。角色可切换；同一厂商的多个 Session 用不同逻辑 ID。GitHub 认证沿用本地 `gh` 或已有官方工具，绝不读取或保存凭据。
3. 优先完成 Claude Code 的安装和持续生效：使用官方支持的插件/生命周期事件，在 Session 开始、恢复或上下文压缩后适当提醒加载 Skill。结束当前工作时提醒检查交接和下一任务；不得强制无限循环、打断推理或自动扩大权限。先验证当前版本的事件名称、输出格式和加载时机。Codex 和 Google 的适配在同一核心 Skill 上逐步添加；没有支持的生命周期接口则降级为手动启用。
4. 任务分配只用 Issue/PR 评论与必要的原生 review request。主 Agent 自己决定谁写、谁审查、谁空闲；新任务留在 GitHub，忙碌的 Agent 完成工作后再读取。任务领取以明确分配为主，不能把普通评论当作原子锁。不同 Agent 共用 GitHub 账号时，只能使用逻辑审查身份，不能冒充原生独立批准。
5. 默认在 Session 启动、任务完成和安全检查点检查更新；只有用户授权且官方支持时，使用原生事件通知或空闲安全的 Automation。无支持时等待下一次人工调用。不自建 watcher，不高频唤醒，不保证已经关闭的 Session 自动恢复。额度可选自报，不做额度抓取或跨厂商百分比硬比较。
6. 提供 GitHub 安装说明、启用/关闭/卸载方法、一个完整示例。计划支持 `npx skills add OWNER/REPO`，Claude 插件安装按实际验证的官方语法提供。用户只安装一份 Skill；插件适配仅用于增强持久加载，不能成为核心协议的依赖。

## MVP 验收

在用户批准的测试仓库中完成以下流程：

- Claude 创建 Issue 并分配给 Codex；Codex 读取 Issue、认领、独立分支开发并创建 PR。
- Claude 或 Gemini 独立审查最新 SHA，提出意见；Codex 修复并更新 PR；授权人确认合并。
- 中途关闭某个 Session，重新打开后能够从 GitHub 恢复任务，不依赖旧聊天。
- 新任务到达时，忙碌 Agent 不被打断、不重复领取任务；没有任务则结束检查。
- 安装、启用、关闭后，规则按当前客户端实际能力生效；无网络、无授权或无原生调度时明确降级。
- 无额外后台进程、无秘密写入、无未经授权的合并或付费 API 调用。

先实现 Claude Code 可用的最小版本，再测试 Codex 与 Gemini；分别记录真实版本、测试结果和未支持能力。不要在未实测时声称支持自动唤醒或所有厂商。

## 最小仓库结构

```text
agent-git-collab/
  README.md
  LICENSE
  skills/agent-git-collab/SKILL.md
  .claude-plugin/      # 仅经验证后添加
  hooks/               # 仅必要的原生生命周期适配
  tests/               # 最少的安装、加载和协作验收
```

参考：
- Ponytail: https://github.com/DietrichGebert/ponytail
- Agent Skills 标准: https://agentskills.io/specification
- Skills 安装器: https://github.com/vercel-labs/skills

交付：可安装的开源 Skill、经过验证的 Claude 适配器、简短 README、测试结果。建议 MIT 许可，由仓库所有者确认版权声明。未经用户授权不要创建或公开 GitHub 仓库。
