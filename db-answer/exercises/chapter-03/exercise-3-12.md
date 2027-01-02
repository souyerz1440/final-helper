---
title: 习题 3.12　大学模式综合数据修改与外键级联删除
short_title: 3.12 大学模式综合数据修改与外键级联删除
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写 SQL 语句执行以下操作：

a. 创建一门新课程 `"CS-001"`，课程名称为 `"Weekly Seminar"`，学分为 0。

b. 为该课程在 2017 年秋季学期（`Fall 2017`）创建一个课程段，`sec_id` 为 `1`，上课地点暂未确定。

c. 让 `Comp. Sci.` 系的每一位学生都选修上述课程段。

d. 删除学号（`ID`）为 `'12345'` 的学生在上述课程段中的选课记录。

e. 删除课程 `CS-001`。如果在未先删除该课程的课程段（`section`）的情况下直接运行此 `DELETE` 语句，会发生什么？

f. 删除所有对应于课程名称（`title`）中包含单词 `"advanced"`（匹配时忽略大小写）的任意课程段的 `takes` 元组。

::::{dropdown} 查看参考答案与解析

**a.** 创建新课程 `"CS-001"`：

```sql
INSERT INTO course (course_id, title, dept_name, credits)
VALUES ('CS-001', 'Weekly Seminar', 'Comp. Sci.', 0);
```

说明：题目未显式指定 `dept_name`，可根据课程编号前缀合理设为 `'Comp. Sci.'`（或置为 `NULL`）。此外需注意，教材官网 `db-book.com` 提供的建表 DDL 中对 `course.credits` 定义了 `CHECK (credits > 0)` 约束；若在启用了该检查约束的数据库中执行，插入 0 学分会因违反 `CHECK` 约束而报错（需放宽为 `credits >= 0` 方可执行）。

**b.** 创建 2017 年秋季学期课程段（地点暂未确定，`building`、`room_number`、`time_slot_id` 默认取 `NULL`）：

```sql
INSERT INTO section (course_id, sec_id, semester, year)
VALUES ('CS-001', '1', 'Fall', 2017);
```

**c.** 让 `Comp. Sci.` 系的每位学生选修上述课程段（`grade` 默认取 `NULL`）：

```sql
INSERT INTO takes (ID, course_id, sec_id, semester, year)
SELECT ID, 'CS-001', '1', 'Fall', 2017
FROM student
WHERE dept_name = 'Comp. Sci.';
```

**d.** 删除学号为 `'12345'` 的学生在该课程段的选课记录：

```sql
DELETE FROM takes
WHERE ID = '12345'
  AND course_id = 'CS-001'
  AND sec_id = '1'
  AND semester = 'Fall'
  AND year = 2017;
```

**e.** 删除课程 `CS-001`：

```sql
DELETE FROM course
WHERE course_id = 'CS-001';
```

**未先删除课程段直接运行的结果**：这取决于 `section` 表外键 `course_id` 的参照动作定义：

- 在教材官网 `db-book.com` 的大学模式 DDL 中，`section` 表定义了：
  ```sql
  FOREIGN KEY (course_id) REFERENCES course (course_id) ON DELETE CASCADE
  ```
  同时 `takes` 与 `teaches` 引用 `section` 也带有 `ON DELETE CASCADE`。因此，直接删除 `course` 中的 `CS-001` 会**级联删除** `section` 中所有 `CS-001` 的课程段，并进一步级联删除 `takes` 和 `teaches` 中引用这些课程段的记录。
- 如果建表时未声明 `ON DELETE CASCADE`（默认 `NO ACTION` / `RESTRICT`），则该 `DELETE` 语句会因违反外键参照完整性约束而**执行失败并报错**。

**f.** 删除课程名称包含 `"advanced"`（忽略大小写）的所有课程段对应的 `takes` 元组：

```sql
DELETE FROM takes
WHERE course_id IN (
    SELECT course_id
    FROM course
    WHERE LOWER(title) LIKE '%advanced%'
);
```

:::{note} 答案复核与订正
1. 社区解答（`dsc-answers`）在 (a) 中未指出官方大学模式 DDL 的 `CHECK (credits > 0)` 约束可能与 `credits = 0` 冲突，已在解析中补充说明。
2. 社区解答在 (d) 中使用了行值构造器 `(course_id, sec_id, semester, year) = ('CS-001', '1', 'Fall', 2017)`，部分 DBMS（如 SQL Server）不支持该语法；订正为兼容性更好的显式 `AND` 条件。
3. 社区解答在 (e) 中仅讨论了 `ON DELETE CASCADE` 的情况，且未提及进一步级联到 `takes`/`teaches` 以及未声明级联时报错的情形，已补充完整。
:::

::::

**来源**　社区解答（`dsc-answers`）
