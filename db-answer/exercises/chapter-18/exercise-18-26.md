---
title: 习题 18.26　时间戳排序下回滚事务必须赋予新时间戳的原因
short_title: 18.26 时间戳排序下回滚事务必须赋予新时间戳的原因
---

[第 18 章题目目录](../chapter-18.md)

## 题目

当一个事务在时间戳排序（timestamp ordering）协议下回滚时，它会被赋予一个新的时间戳。为什么它不能简单地保持其老的时间戳？

::::{dropdown} 查看参考答案与解析

在时间戳排序协议中，数据项 $Q$ 上记录的 $\text{R-timestamp}(Q)$ 和 $\text{W-timestamp}(Q)$ 只会**单调递增**（不会被缩小或回退）。

假设事务 $T_i$ 因为访问数据项 $Q$ 时时间戳检查失败而被回滚，例如：
- $T_i$ 试图执行 `read(Q)`，但 $\text{TS}(T_i) < \text{W-timestamp}(Q)$；或者
- $T_i$ 试图执行 `write(Q)`，但 $\text{TS}(T_i) < \text{R-timestamp}(Q)$ 或 $\text{TS}(T_i) < \text{W-timestamp}(Q)$。

如果 $T_i$ 重启后**继续保持原来的老时间戳** $\text{TS}(T_i)$：
- 由于 $\text{R-timestamp}(Q)$ 和 $\text{W-timestamp}(Q)$ 只增不减，当 $T_i$ 重新执行到对 $Q$ 的同一操作时，不等式 $\text{TS}(T_i) < \text{W-timestamp}(Q)$（或 $\text{TS}(T_i) < \text{R-timestamp}(Q)$）**依然必然成立**！
- 因此 $T_i$ 将再次失败、再次回滚，陷入**无限循环的永久回滚（必定饿死）**，永远无法成功提交。

通过为重启后的 $T_i$ 赋予一个**全新的、更大的时间戳**，可以使其时间戳大于此前引起冲突的 $\text{R-timestamp}(Q)$ 和 $\text{W-timestamp}(Q)$，从而有机会顺利通过时间戳检查并完成执行。

::::

**来源**　《数据库系统概念（原书第 7 版·本科教学版）》习题 14.29（对应原书第 7 版习题 18.26，参考答案由 AI 生成）
