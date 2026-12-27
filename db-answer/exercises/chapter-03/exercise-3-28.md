---
title: 习题 3.28　查询讲授本系全部课程的教师
short_title: 3.28 查询讲授本系全部课程的教师
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出讲授其所在院系开设的**每一门**课程（即 `course` 关系中所有院系名与该教师院系名相同的课程）的教师姓名和 `ID`。结果按姓名排序。

::::{dropdown} 查看参考答案与解析

```sql
SELECT i.name, i.ID
FROM instructor AS i
WHERE NOT EXISTS (
    (SELECT course_id
     FROM course
     WHERE course.dept_name = i.dept_name)
    EXCEPT
    (SELECT course_id
     FROM teaches
     WHERE teaches.ID = i.ID)
)
ORDER BY i.name ASC;
```

说明：本题通过关系除法（`NOT EXISTS` + `EXCEPT`）表达全称量词：“不存在任何属于教师 `i` 所在院系的课程，不在教师 `i` 讲授过的课程集合中”。若某院系在 `course` 表中没有任何课程，则该院系教师平凡地满足该条件。

::::

**来源**　社区解答（`dsc-answers`）
