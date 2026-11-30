# terracotta-classic

Claude 经典配色的会话主题(桌面端与移动端 App 生效)。

- 日间:Pampas 象牙底 `#F0EEE6`、纸白卡片 `#FAF9F5`、墨黑文字 `#141413`
- 夜间:暖炭灰 `#1F1E1D` / `#262624` / `#30302E`、象牙白文字 `#FAF9F5`
- 强调色:陶土橙 `#D97757`,危险/成功/警告保留红绿琥珀但向暖色调偏
- 用户气泡:日间 `#E8E5D8`,夜间 `#141413`

会话开始时通过 `$.theme.set` 设置一次;终端和编辑器不绘制主题。

用量条等实心填充沿用 App 原版配色:平时蓝色,快到上限时红色。

## 安装

在 Claude Code 会话的输入框里输入:

```
/plugin install terracotta-classic --marketplace 95cheney-boop/terracotta-classic
```

提示添加插件市场时输入 `y`,然后选择安装范围(选"用户级"可在所有对话里生效)。

在命令行里:

```bash
claude plugin install terracotta-classic --marketplace 95cheney-boop/terracotta-classic
```

需要 Claude Code 2.1.319 或更新版本。
