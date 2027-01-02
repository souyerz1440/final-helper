---
title: 习题 3.30　空值对 AVG 与 SUM/COUNT(*) 的影响
short_title: 3.30 空值对 AVG 与 SUM/COUNT(*) 的影响
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑基于大学数据库模式的如下 SQL 查询：

```sql
SELECT AVG(salary) - (SUM(salary) / COUNT(*))
FROM instructor;
```

由于一组数的平均值定义为所有数之和除以数的个数，我们可能会预期该查询的结果为 0。对于图 2.1 中的示例 `instructor` 关系，结果确实为 0。但存在其他可能的 `instructor` 关系实例，使得该查询的结果**不为 0**。请给出这样一个实例，并解释为什么结果不为 0。

![图 2.1 instructor 关系实例](../assets/ch02/Figure_2.1.png)

::::{dropdown} 查看参考答案与解析

考虑如下包含空值（`NULL`）的 `instructor` 关系实例：

| `ID` | `name` | `dept_name` | `salary` |
| :--- | :--- | :--- | :--- |
| `12121` | `Wu` | `Finance` | `90000` |
| `15151` | `Mozart` | `Music` | `40000` |
| `33456` | `Tesla` | `Elec. Eng.` | `NULL` |

**原因解析**：

在 SQL 中，除 `COUNT(*)` 外，**所有聚合函数（包括 `AVG(salary)` 和 `SUM(salary)`）在计算时都会忽略输入集合中的 `NULL` 值**，而 `COUNT(*)` 会统计关系中的**所有元组**（包括 `salary` 为 `NULL` 的元组）。

因此，对于上述实例：

- `AVG(salary)` 仅对两个非空工资求平均：
  $$\text{AVG(salary)} = \frac{90000 + 40000}{2} = 65000$$
- `SUM(salary) / COUNT(*)` 的分子为非空工资之和，分母却是总行数 3：
  $$\frac{\text{SUM(salary)}}{\text{COUNT(*)}} = \frac{90000 + 40000}{3} \approx 43333.33$$

两者之差为 $65000 - 43333.33 \approx 21666.67 \neq 0$。

**补充说明**：
- 若要使两者恒相等，应将分母改为 `COUNT(salary)`（`COUNT(salary)` 同样忽略 `NULL`）。
- 此外，如果 `instructor` 为空表，`COUNT(*)` 为 0 会触发除零错误；如果所有教师的 `salary` 均为 `NULL`，则 `AVG(salary)` 和 `SUM(salary)` 均为 `NULL`，最终结果为 `NULL`（也不为 0）。

::::

**来源**　社区解答（`dsc-answers`）
