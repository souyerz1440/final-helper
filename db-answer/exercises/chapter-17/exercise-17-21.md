---
title: 习题 17.21　谓词读（pred_read）下的幻象现象与无冲突示例
short_title: 17.21 谓词读（pred_read）下的幻象现象与无冲突示例
---

[第 17 章题目目录](../chapter-17.md)

## 题目

假设除了 `read` 和 `write` 操作之外，我们还允许一个操作 `pred_read(r, P)`，它读取关系 $r$ 中满足谓词 $P$ 的所有元组。

a. 请给出一个使用 `pred_read` 操作的调度示例，它展示了**幻象现象（phantom phenomenon）** 并且结果是非可串行化的。

b. 请给出一个调度的示例，其中一个事务在关系 $r$ 上使用 `pred_read` 操作，另一个并发事务从 $r$ 中删除一个元组，但是该调度中**没有**出现幻象冲突。（为此，你需要给出关系 $r$ 的模式，并且显示待删除元组的属性值。）

::::{dropdown} 查看参考答案与解析

设关系模式为 `instructor(ID, name, dept_name, salary)`，以及 `department(dept_name, building, budget)`。

**a. 展示幻象现象且非可串行化的调度示例**

设谓词 $P$ 为 `dept_name = 'Physics'`。考虑如下两个事务的并发调度：

| $T_1$ | $T_2$ |
| :--- | :--- |
| `pred_read(instructor, dept_name = 'Physics')` | |
| | `insert(instructor, ('99999', 'Newton', 'Physics', 90000))` |
| | `write(department['Physics'].budget)` *(增加预算)* |
| | `commit` |
| `read(department['Physics'].budget)` | |
| `commit` | |

- **分析**：
  - $T_2$ 插入的新元组满足 $T_1$ 的查询谓词 $P$（`dept_name = 'Physics'`），但因为 $T_1$ 先执行了 `pred_read`，未能读到该新元组（形成冲突边 $T_1 \to T_2$）；
  - 随后 $T_1$ 读取了 $T_2$ 更新后的 `department['Physics'].budget`（形成冲突边 $T_2 \to T_1$）。
  - $T_1$ 看到的工资集合不包含 `Newton`，却看到了包含 `Newton` 薪资的预算，产生**幻象现象**且该调度不可串行化。

---

**b. 使用 `pred_read` 与并发删除元组、但无幻象冲突的调度示例**

- **关系模式**：`instructor(ID, name, dept_name, salary)`。
- **查询谓词**：$T_1$ 执行 `pred_read(instructor, dept_name = 'Physics')`。
- **待删除元组**：$T_2$ 从 `instructor` 中删除元组 `('15151', 'Mozart', 'Music', 40000)`。

调度如下：

| $T_1$ | $T_2$ |
| :--- | :--- |
| `pred_read(instructor, dept_name = 'Physics')` | |
| | `delete(instructor, ('15151', 'Mozart', 'Music', 40000))` |
| | `commit` |
| `pred_read(instructor, dept_name = 'Physics')` | |
| `commit` | |

- **分析**：
  被 $T_2$ 删除的元组 `('15151', 'Mozart', 'Music', 40000)` 的 `dept_name` 为 `'Music'`，**不满足** $T_1$ 的谓词 `dept_name = 'Physics'`。因此无论 $T_2$ 在 $T_1$ 之前还是之后执行，都不会改变 $T_1$ 的 `pred_read` 查询结果，二者之间**不存在幻象冲突**，该调度是可串行化的。

::::

**来源**　《数据库系统概念（原书第 7 版·本科教学版）》习题 13.21（对应原书第 7 版习题 17.21，参考答案由 AI 生成）
