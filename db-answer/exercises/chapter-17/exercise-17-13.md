---
title: 习题 17.13　事务执行的状态序列与转换原因
short_title: 17.13 事务执行的状态序列与转换原因
---

[第 17 章题目目录](../chapter-17.md)

## 题目

在一个事务的执行期间会经过几种状态，直到它最后提交（commit）或中止（abort）。请列出一个事务可能经过的所有可能的状态序列，并解释每种状态转换可能出现的原因。

::::{dropdown} 查看参考答案与解析

教材将事务划分为五种状态：**活动的（active）**、**部分提交的（partially committed）**、**失败的（failed）**、**中止的（aborted）** 和 **提交的（committed）**。

### 一、所有可能的状态序列

一个事务从开始执行到最终结束，只可能经过以下 **3 种**状态序列：

1. **正常提交**：
   $$\text{active} \longrightarrow \text{partially committed} \longrightarrow \text{committed}$$

2. **执行期间失败并中止**：
   $$\text{active} \longrightarrow \text{failed} \longrightarrow \text{aborted}$$

3. **部分提交后失败并中止**：
   $$\text{active} \longrightarrow \text{partially committed} \longrightarrow \text{failed} \longrightarrow \text{aborted}$$

---

### 二、各状态转换的原因

- **$\text{active} \to \text{partially committed}$**：
  事务顺利执行完最后一条语句后进入部分提交状态。此时事务的计算已完成，但其产生的更新可能仍停留在内存缓冲区中，尚未全部持久化到磁盘/稳定存储器。
- **$\text{partially committed} \to \text{committed}$**：
  系统已将足够的信息（尤其是提交日志记录）写入稳定存储器，确保即使随后发生系统故障也能保证该事务的更新不会丢失，事务正式提交。
- **$\text{active} \to \text{failed}$**：
  事务在正常执行过程中发现无法继续执行，例如发生逻辑错误（除零、违反完整性约束）、用户主动取消、或因死锁/并发控制冲突被系统选中中止。
- **$\text{partially committed} \to \text{failed}$**：
  事务虽已执行完最后一条语句，但在真正提交前发生硬件故障、系统崩溃，或延迟的完整性约束检查/有效性验证失败，导致其无法完成持久化提交。
- **$\text{failed} \to \text{aborted}$**：
  恢复管理器将失败事务对数据库所做的所有修改全部回滚（撤销），将数据库恢复到事务开始前的状态后，事务进入中止状态。此后系统可选择重启该事务或直接终止它。

::::

**来源**　《数据库系统概念（原书第 7 版·本科教学版）》习题 13.13（对应原书第 7 版习题 17.13，参考答案由 AI 生成）
