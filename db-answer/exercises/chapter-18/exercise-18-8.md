---
title: 习题 18.8　时间戳排序协议中 W-timestamp 定义的等价性
short_title: 18.8 时间戳排序协议中 W-timestamp 定义的等价性
---

[第 18 章题目目录](../chapter-18.md)

## 题目

在时间戳排序协议（timestamp-ordering protocol）中，$\text{W-timestamp}(Q)$ 表示**成功执行 `write(Q)` 的所有事务中的最大时间戳**。假设我们将其定义改为：**最近一个成功执行 `write(Q)` 的事务的时间戳**。这种措辞上的改变会产生任何影响吗？请解释你的答案。

::::{dropdown} 查看参考答案与解析

**不会产生任何影响。**

**原因解析**：

在时间戳排序协议的写操作规则中，当事务 $T_i$ 试图执行 `write(Q)` 时：
- 如果 $\text{TS}(T_i) < \text{W-timestamp}(Q)$（或 $\text{TS}(T_i) < \text{R-timestamp}(Q)$），则该写操作被拒绝，事务 $T_i$ 被回滚（在 Thomas 写规则下，若 $\text{TS}(T_i) < \text{W-timestamp}(Q)$ 但 $\text{TS}(T_i) \ge \text{R-timestamp}(Q)$，则该写操作被直接忽略，同样不会实际写入并更新 $\text{W-timestamp}(Q)$）；
- 只有当 $\text{TS}(T_i) \ge \text{W-timestamp}(Q)$（且 $\text{TS}(T_i) \ge \text{R-timestamp}(Q)$）时，`write(Q)` 才会成功执行，此时 $\text{W-timestamp}(Q)$ 被更新为 $\text{TS}(T_i)$。

因此，所有成功执行 `write(Q)` 的事务的时间戳必然构成一个**单调递增序列**。这意味着**最近一个成功写入 $Q$ 的事务，永远就是迄今为止成功写入 $Q$ 的事务中时间戳最大的那一个**。两种定义在数学上完全等价。

::::

**来源**　第 7 版官方练习题解答（`18.pdf`）
