---
title: 习题 3.1　大学模式基础与聚合查询
short_title: 3.1 大学模式基础与聚合查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式（university schema），用 SQL 编写以下查询。（建议在真实数据库中加载教材网站 `db-book.com` 提供的示例数据并实际运行这些查询。）

a. 找出 `Comp. Sci.` 系中所有学分为 3 的课程名称（`title`）。

b. 找出所有曾由名为 `Einstein` 的教师授课的学生的 `ID`；确保结果中没有重复项。

c. 找出所有教师中的最高工资。

d. 找出所有获得最高工资的教师（可能有多位教师工资同为最高）。

e. 找出 2017 年秋季学期（`Fall 2017`）开设的每个课程段（`section`）的选课人数（enrollment）。

f. 找出 2017 年秋季学期所有课程段中的最大选课人数。

g. 找出 2017 年秋季学期选课人数最多的课程段。

::::{dropdown} 查看参考答案与解析

**a.** 找出 `Comp. Sci.` 系中所有学分为 3 的课程名称：

```sql
SELECT title
FROM course
WHERE dept_name = 'Comp. Sci.' AND credits = 3;
```

**b.** 找出所有曾由名为 `Einstein` 的教师授课的学生 `ID`（去重）：

方法一（多表连接）：

```sql
SELECT DISTINCT takes.ID
FROM takes, instructor, teaches
WHERE takes.course_id = teaches.course_id
  AND takes.sec_id = teaches.sec_id
  AND takes.semester = teaches.semester
  AND takes.year = teaches.year
  AND teaches.ID = instructor.ID
  AND instructor.name = 'Einstein';
```

方法二（使用 `IN` 子查询）：

```sql
SELECT DISTINCT ID
FROM takes
WHERE (course_id, sec_id, semester, year) IN (
    SELECT course_id, sec_id, semester, year
    FROM teaches INNER JOIN instructor ON teaches.ID = instructor.ID
    WHERE instructor.name = 'Einstein'
);
```

**c.** 找出所有教师中的最高工资：

```sql
SELECT MAX(salary)
FROM instructor;
```

**d.** 找出所有获得最高工资的教师：

```sql
SELECT ID, name
FROM instructor
WHERE salary = (SELECT MAX(salary) FROM instructor);
```

**e.** 找出 2017 年秋季学期开设的每个课程段的选课人数：

使用标量相关子查询（correlated subquery）可以确保选课人数为 0 的课程段也能出现在结果中：

```sql
SELECT course_id, sec_id,
       (SELECT COUNT(ID)
        FROM takes
        WHERE takes.year = section.year
          AND takes.semester = section.semester
          AND takes.course_id = section.course_id
          AND takes.sec_id = section.sec_id) AS enrollment
FROM section
WHERE semester = 'Fall' AND year = 2017;
```

说明：当子查询结果为空时，聚合函数 `COUNT` 会返回 `0`。若直接对 `section` 与 `takes` 做内连接再按 `(course_id, sec_id)` 分组，则没有学生选修的课程段会丢失；要保留 0 人课程段，除了上述标量相关子查询外，还可以使用第 4 章介绍的外连接（`LEFT OUTER JOIN`）。

**f.** 找出 2017 年秋季学期所有课程段中的最大选课人数：

为了正确处理“2017 年秋季开设了课程段但所有课程段选课人数均为 0”的边界情况，可基于 (e) 中的标量相关子查询来求最大值：

```sql
WITH sec_enrollment AS (
    SELECT course_id, sec_id,
           (SELECT COUNT(ID)
            FROM takes
            WHERE takes.year = section.year
              AND takes.semester = section.semester
              AND takes.course_id = section.course_id
              AND takes.sec_id = section.sec_id) AS enrollment
    FROM section
    WHERE semester = 'Fall' AND year = 2017
)
SELECT MAX(enrollment) AS max_enrollment
FROM sec_enrollment;
```

也可以将子查询直接写在 `FROM` 子句中（注意必须为派生表指定别名）：

```sql
SELECT MAX(enrollment) AS max_enrollment
FROM (
    SELECT COUNT(ID) AS enrollment
    FROM section, takes
    WHERE takes.year = section.year
      AND takes.semester = section.semester
      AND takes.course_id = section.course_id
      AND takes.sec_id = section.sec_id
      AND takes.semester = 'Fall'
      AND takes.year = 2017
    GROUP BY takes.course_id, takes.sec_id
) AS sec_enrollment;
```

注意：第二种写法在没有任何学生选课时，子查询返回空集，导致 `MAX(enrollment)` 返回 `NULL` 而非 `0`；若希望无选课时也返回 `0`，推荐使用第一种基于 `section` 的 `WITH` 写法（或在最外层使用 `COALESCE(MAX(enrollment), 0)`）。

**g.** 找出 2017 年秋季学期选课人数最多的课程段：

```sql
WITH sec_enrollment AS (
    SELECT course_id, sec_id,
           (SELECT COUNT(ID)
            FROM takes
            WHERE takes.year = section.year
              AND takes.semester = section.semester
              AND takes.course_id = section.course_id
              AND takes.sec_id = section.sec_id) AS enrollment
    FROM section
    WHERE semester = 'Fall' AND year = 2017
)
SELECT course_id, sec_id
FROM sec_enrollment
WHERE enrollment = (SELECT MAX(enrollment) FROM sec_enrollment);
```

说明：由于 `takes` 的主码为 `(ID, course_id, sec_id, semester, year)`，同一学生在同一课程段中最多只出现一次，因此 `COUNT(ID)` 与 `COUNT(DISTINCT ID)` 等价。

:::{note} 答案复核与订正
1. 官方解答（`3.pdf`）在 (f) 中将子查询放在 `FROM (...)` 中但**遗漏了派生表别名**（例如 `AS sec_enrollment`），这在标准 SQL、PostgreSQL 和 MySQL 中会报语法错误；订正版本已补全别名，并给出更简洁的 `WITH` 写法。
2. 官方解答与社区解答在 (g) 中均通过 `takes` 分组计算 `sec_enrollment`，这会遗漏选课人数为 0 的课程段（若 2017 年秋季所有课程段选课人数均为 0，结果将变为空集而非输出所有该学期课程段）。订正版本在 (f) 和 (g) 中均采用基于 `section` 的标量相关子查询，完整覆盖 0 选课边界情况。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
