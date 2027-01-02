---
title: 习题 17.20　各隔离级别下的不可串行化调度示例
short_title: 17.20 各隔离级别下的不可串行化调度示例
---

[第 17 章题目目录](../chapter-17.md)

## 题目

对于以下每种隔离性级别，请给出一个满足指定的隔离性级别、但**不是可串行化调度**的示例：

a. 未提交读（`read uncommitted`）

b. 已提交读（`read committed`）

c. 可重复读（`repeatable read`）

::::{dropdown} 查看参考答案与解析

**a. 未提交读（`read uncommitted`）**

允许读取未提交的数据（脏读）。以下调度在 `read uncommitted` 下合法，但不可串行化（且不可恢复）：

| $T_1$ | $T_2$ |
| :--- | :--- |
| `read(A)` | |
| `A := A - 50` | |
| `write(A)` | |
| | `read(A)` *(读到 $T_1$ 未提交的值)* |
| | `A := A + 100` |
| | `write(A)` |
| | `commit` |
| `read(B)` | |
| `B := B + 50` | |
| `write(B)` | |
| `commit` | |

如果再加上 $T_2$ 在 `write(A)` 后读取 $B$（如 `read(B)` 在 $T_1$ 的 `write(B)` 之前），则 $T_1 \to T_2$（因 $A$）且 $T_2 \to T_1$（因 $B$），形成优先图环，明显不可串行化。例如：

| $T_1$ | $T_2$ |
| :--- | :--- |
| `write(A)` | |
| | `read(A)` *(脏读)* |
| | `read(B)` |
| | `commit` |
| `write(B)` | |
| `commit` | |

---

**b. 已提交读（`read committed`）**

只允许读取已提交数据，但不要求同一事务内两次读取同一数据项结果一致（允许不可重复读）。如下调度满足 `read committed`，但不可串行化：

| $T_1$ | $T_2$ |
| :--- | :--- |
| `read(A)` (得 100) | |
| | `read(A)` (得 100) |
| | `write(A)` (写入 200) |
| | `commit` |
| `read(A)` (得 200) | |
| `commit` | |

- 每次读操作都只读取已提交的值，故满足 `read committed`。
- 但 $T_1$ 两次读取 $A$ 得到不同的值（100 与 200），在任何串行调度中都不可能发生（且优先图存在环 $T_1 \to T_2 \to T_1$），故不可串行化。

---

**c. 可重复读（`repeatable read`）**

保证只读已提交数据且对同一元组的重复读取结果一致，但**不防止幻象现象（phantom phenomenon）**（例如在基于元组级锁的实现中，不锁新插入的满足谓词的元组）。如下调度满足 `repeatable read`，但不可串行化：

假设关系 `instructor(ID, name, dept_name, salary)`：

| $T_1$ | $T_2$ |
| :--- | :--- |
| `SELECT SUM(salary) FROM instructor WHERE dept_name = 'Physics'` *(读到当前所有物理系元组)* | |
| | `INSERT INTO instructor VALUES ('99999', 'Newton', 'Physics', 90000)` |
| | `UPDATE department SET budget = budget + 90000 WHERE dept_name = 'Physics'` |
| | `commit` |
| `SELECT budget FROM department WHERE dept_name = 'Physics'` *(读到 $T_2$ 更新后的预算)* | |
| `commit` | |

- $T_1$ 对已读取的每个元组都没有发生不可重复读，满足 `repeatable read`；
- 然而 $T_1$ 在汇总物理系工资时没有看到 $T_2$ 新插入的 `'Newton'`（相当于 $T_1$ 逻辑上先于 $T_2$），却在随后读取了 $T_2$ 更新后的物理系预算（相当于 $T_2$ 逻辑上先于 $T_1$），结果既不等价于 $\langle T_1, T_2 \rangle$ 也不等价于 $\langle T_2, T_1 \rangle$，因此不是可串行化调度。

::::

**来源**　《数据库系统概念（原书第 7 版·本科教学版）》习题 13.20（对应原书第 7 版习题 17.20，参考答案由 AI 生成）
