---
title: 习题 18.12　时间戳排序协议中的级联回滚与活锁（饥饿）
short_title: 18.12 时间戳排序协议中的级联回滚与活锁（饥饿）
---

[第 18 章题目目录](../chapter-18.md)

## 题目

考虑时间戳排序协议（timestamp-ordering protocol）以及两个事务：一个事务写入两个数据项 $p$ 和 $q$，另一个事务读取这两个相同的数据项。

请给出一个调度，使得某个 `write` 操作的时间戳检查失败，导致第一个事务被迫重启，进而引发另一个事务的**级联中止（cascading abort）**；并说明这如何导致两个事务都发生**饥饿（starvation）**。（这种两个或多个进程不断执行动作，却由于彼此交互而始终无法完成任务的局面称为**活锁 / livelock**。）

::::{dropdown} 查看参考答案与解析

考虑如下两个事务 $T_1$（写入 $p, q$）和 $T_2$（读取 $p, q$）的并发调度，假设 $\text{TS}(T_1) < \text{TS}(T_2)$，且在调度开始前 $p, q$ 的读写时间戳均小于 $\text{TS}(T_1)$：

| $T_1$ | $T_2$ | 说明（时间戳变化） |
| :--- | :--- | :--- |
| `write(p)` | | 检查通过；$\text{W-timestamp}(p) \leftarrow \text{TS}(T_1)$ |
| | `read(p)` | $\text{TS}(T_2) > \text{W-timestamp}(p)$，检查通过；$\text{R-timestamp}(p) \leftarrow \text{TS}(T_2)$ |
| | `read(q)` | 检查通过；$\text{R-timestamp}(q) \leftarrow \text{TS}(T_2)$ |
| `write(q)` | | $\text{TS}(T_1) < \text{R-timestamp}(q) = \text{TS}(T_2)$，**检查失败！$T_1$ 回滚** |

### 执行与活锁过程解析

1. **写检查失败与 $T_1$ 回滚**：
   当 $T_1$ 执行 `write(q)` 时，时间戳检查发现 $\text{TS}(T_1) < \text{R-timestamp}(q)$（因为 $T_2$ 已经读取了 $q$，使 $\text{R-timestamp}(q) = \text{TS}(T_2) > \text{TS}(T_1)$）。因此 `write(q)` 失败，事务 $T_1$ 必须回滚并重启。
2. **引发 $T_2$ 级联中止**：
   由于 $T_2$ 此前执行 `read(p)` 读取了由尚未提交的 $T_1$ 写入的脏数据 $p$，当 $T_1$ 回滚时，$T_2$ 也必须随之**级联回滚（cascading abort）** 并重启。
3. **导致双方饥饿（活锁）**：
   当 $T_1$ 和 $T_2$ 分别以新的时间戳重新启动时，如果重启后仍然满足 $\text{TS}'(T_1) < \text{TS}'(T_2)$，并且系统调度器恰好再次按上述交错顺序调度它们，则同样的失败与级联回滚会周而复始地无限重复下去。两个事务都在不断工作、重启，却永远无法提交，从而陷入**活锁（livelock）与饥饿（starvation）**。

::::

**来源**　第 7 版官方练习题解答（`18.pdf`）
