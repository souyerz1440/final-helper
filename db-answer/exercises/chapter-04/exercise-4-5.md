---
title: 习题 4.5　SQL 查询的测试数据集设计
short_title: 4.5 SQL 查询的测试数据集设计
---

[第 4 章题目目录](../chapter-04.md)

## 题目

**测试 SQL 查询**：为了检验一条用自然语言描述的查询是否被正确地写成了 SQL，通常会在多个测试数据库上执行该 SQL 查询，并由人工检查每个测试数据库上的查询结果是否符合自然语言规范的意图。

a. 在 4.1.1 节中，我们看到了一条旨在找出每位教师所讲授课程的错误 SQL 查询；该查询计算了 `instructor`、`teaches` 和 `course` 的自然连接，从而无意中将 `instructor` 和 `course` 的 `dept_name` 属性设为了相等。请给出一个能够捕获这一特定错误的测试数据集示例。

b. 在创建测试数据库时，对于每个外键，在**被参照关系**（referenced relation）中创建在**参照关系**（referencing relation）里没有匹配项的元组非常重要。请使用大学数据库上的一个示例查询说明原因。

c. 在创建测试数据库时，如果外键属性允许为空（只要外键属性不是主键的一部分且未声明为 `NOT NULL`，SQL 允许外键属性取 `NULL` 值），则创建外键属性为 `NULL` 的元组非常重要。请使用大学数据库上的一个示例查询说明原因。

*提示：可使用习题 4.2 中的查询。*

::::{dropdown} 查看参考答案与解析

### (a) 捕获多余 `dept_name` 连接条件的测试数据集

构造一名物理系（`Physics`）教师讲授电子工程系（`Elec. Eng.`）课程的数据集。尽管 `teaches` 中存在合法的授课记录，但在 `instructor NATURAL JOIN teaches NATURAL JOIN course` 中，由于教师所在系与课程所属系不同，该记录会丢失：

```text
instructor = {('12345', 'Gauss', 'Physics', 100000)}
teaches    = {('12345', 'EE321', '1', 'Spring', 2017)}
course     = {('EE321', 'Magnetism', 'Elec. Eng.', 6)}
```

### (b) 在被参照关系中构造无匹配项的元组

习题 4.2(a) 的查询是一个很好的例子：要求列出所有教师的 `ID` 及其授课段数，未授课教师应显示为 `0`。
- 若测试数据库中每一位教师（被参照关系 `instructor`）在 `teaches`（参照关系）中都至少有一条记录，那么即使程序员错误地使用了内连接（`NATURAL JOIN`）而非左外连接（`NATURAL LEFT OUTER JOIN`），或者错误地使用了 `COUNT(*)`，测试结果也会看似正确，从而无法暴露缺陷。
- 类似地，习题 4.2(d) 中也需要在 `department` 中构造没有教师的系。

### (c) 在参照关系中构造外键为 `NULL` 的元组

考虑查询：

```sql
SELECT *
FROM student NATURAL JOIN department;
```

或类似地（若允许外键为空）：

```sql
SELECT *
FROM teaches NATURAL JOIN instructor;
```

如果外键属性（例如 `student.dept_name` 或 `advisor.i_id`）允许为 `NULL`，且测试数据中存在外键为 `NULL` 的元组，使用内连接（`NATURAL JOIN`）会导致这些元组丢失（因为 `NULL = NULL` 为 `UNKNOWN`）。如果因为存在外键约束就没有在测试数据库中构造外键为 `NULL` 的元组，这类查询漏掉空外键记录的错误就无法被检测出来。

:::{note} 答案复核与订正
1. 在 (a) 小题中，官方解答（`4.pdf`）给出的薪水为 `10000`，这在大学数据库标准 DDL（含 `CHECK (salary > 29000)`）中会违反检查约束，社区解答将其调整为 `100000`，本文采用 `100000`。
2. 在 (c) 小题中，官方解答以 `teaches.ID` 为 `NULL` 作为示例；需要指出的是，在标准大学数据库模式中，`teaches.ID` 是主键 `(ID, course_id, sec_id, semester, year)` 的组成部分，因此**实际不可为空**。标准大学模式中真正可为空的外键示例是 `student.dept_name`、`instructor.dept_name` 或 `advisor.i_id`（例如查询学生及其导师时，对 `advisor.i_id` 为 `NULL` 的记录使用内连接会丢失数据）。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
