---
title: 习题 3.5　使用 CASE 表达式划分成绩等级
short_title: 3.5 使用 CASE 表达式划分成绩等级
---

[第 3 章题目目录](../chapter-03.md)

## 题目

假设有一个关系 `marks(ID, score)`，我们希望根据分数为学生评定等级：若 $\text{score} < 40$，等级为 `F`；若 $40 \le \text{score} < 60$，等级为 `C`；若 $60 \le \text{score} < 80$，等级为 `B`；若 $80 \le \text{score}$，等级为 `A`。请编写 SQL 查询完成以下任务：

a. 根据 `marks` 关系，显示每位学生的等级。

b. 找出获得各个等级的学生人数。

::::{dropdown} 查看参考答案与解析

**a.** 显示每位学生的等级：

```sql
SELECT ID,
       CASE
           WHEN score < 40 THEN 'F'
           WHEN score < 60 THEN 'C'
           WHEN score < 80 THEN 'B'
           WHEN score >= 80 THEN 'A'
       END AS grade
FROM marks;
```

说明：`CASE` 表达式按 `WHEN` 子句的先后顺序依次求值。采用 `WHEN score >= 80 THEN 'A'`（而非 `ELSE 'A'`）可以确保当 `score` 为 `NULL` 时，等级也为 `NULL`，而不会错误地被归类为 `'A'`。

**b.** 找出获得各个等级的学生人数：

```sql
WITH grades AS (
    SELECT ID,
           CASE
               WHEN score < 40 THEN 'F'
               WHEN score < 60 THEN 'C'
               WHEN score < 80 THEN 'B'
               WHEN score >= 80 THEN 'A'
           END AS grade
    FROM marks
)
SELECT grade, COUNT(ID) AS student_count
FROM grades
GROUP BY grade;
```

也可以不使用 `WITH` 子句，直接将 `grades` 作为 `FROM` 子句中的嵌套子查询。

:::{note} 答案复核与订正
官方解答（`3.pdf`）与社区解答（`dsc-answers`）在 `CASE` 表达式的最后一个分支使用了 `ELSE 'A'`。若 `marks` 表中存在 `score` 为 `NULL` 的记录，前三个比较条件均求值为 `UNKNOWN`，最终会落入 `ELSE 'A'` 分支而被错误地评为 `A`。将其改为 `WHEN score >= 80 THEN 'A'` 后，非空分数行为完全一致，且 `NULL` 分数会正确返回 `NULL`。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
