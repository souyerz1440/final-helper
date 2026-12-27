---
title: 习题 3.29　查询选修音乐课不足五门的历史系学生
short_title: 3.29 查询选修音乐课不足五门的历史系学生
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出所有姓名以字母 `'D'` 开头、且**没有**选修至少五门 `Music` 系课程的 `History` 系学生的姓名和 `ID`。

::::{dropdown} 查看参考答案与解析

```sql
SELECT s.name, s.ID
FROM student AS s
WHERE s.dept_name = 'History'
  AND s.name LIKE 'D%'
  AND (
      SELECT COUNT(DISTINCT takes.course_id)
      FROM takes
      WHERE takes.ID = s.ID
        AND takes.course_id IN (
            SELECT course_id
            FROM course
            WHERE dept_name = 'Music'
        )
  ) < 5;
```

说明：
1. 当某学生一门音乐课都没有选修时，标量相关子查询中的 `COUNT(...)` 返回 `0`，$0 < 5$ 为真，因此未选修音乐课的学生会被正确包含。
2. `COUNT(DISTINCT takes.course_id)` 按**不同音乐课程数**统计；若题意按选修人次统计（含重修同一门音乐课），可改为 `COUNT(*)`。

::::

**来源**　社区解答（`dsc-answers`）
