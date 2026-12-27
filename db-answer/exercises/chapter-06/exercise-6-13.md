---
title: 习题 6.13　时态变化数据的 E-R 建模与关系模式转换
short_title: 6.13 时态变化数据的 E-R 建模与关系模式转换
---

[第 6 章题目目录](../chapter-06.md)

## 题目

E-R 图通常只对企业在某一时刻的状态进行建模。假设我们希望跟踪**时态变化（temporal changes）**，即数据随时间推移发生的变化。例如，Zhang 可能在 2015 年 9 月至 2019 年 5 月期间是一名学生；Shankar 可能在 2018 年 5 月至 2018 年 12 月期间由教师 Einstein 担任导师，之后又在 2019 年 6 月至 2020 年 1 月期间再次由 Einstein 担任导师。同样，实体或联系的属性值（如 `course` 的 `title` 和 `credits`、`instructor` 的 `salary` 甚至 `name`，以及 `student` 的 `tot_cred`）也可能随时间发生变化。

对时态变化进行建模的一种方法如下：定义一个名为 `valid_time` 的新数据类型，表示一个时间区间或一组时间区间。然后为每个实体和联系关联一个 `valid_time` 属性，用于记录该实体或联系有效的时间段。时间区间的结束时间可以是无穷大（infinity）；例如，若 Shankar 于 2018 年 9 月成为学生且目前仍是学生，则可将 Shankar 实体的 `valid_time` 区间的结束时间表示为无穷大。类似地，我们将可能随时间变化的属性建模为一组取值，每个取值都带有各自的 `valid_time`。

a. 使用上述扩展，绘制包含 `student` 和 `instructor` 实体集以及 `advisor` 联系集的 E-R 图，以跟踪时态变化。

b. 将上述 E-R 图转换为一组关系模式。

（应当注意到，由此生成的关系模式集合相当复杂，会给编写 SQL 查询等任务带来困难。一种在实践中使用更广泛的替代方法是：在设计 E-R 模型时暂不考虑时态变化——尤其是属性值的时态变化——而是在由 E-R 模型生成关系模式之后，再对关系模式进行修改以跟踪时态变化。）

::::{dropdown} 查看参考答案与解析

### (a) 支持时态变化的 E-R 图

E-R 图如下所示（图 6.106）：

![支持时态变化的 E-R 图（图 6.106）](../assets/ch06/Figure_6.106.png)

设计要点：
- 主码属性 `student_id` 和 `instructor_id` 假定为**不可变（immutable）**，即不允许随时间变化；其余所有属性均假定可能随时间变化。
- 图中大量使用了**多值复合属性（multivalued composite attributes）**，例如 `{valid_times(start_time, end_time)}` 以及 `{name(value, start_time, end_time)}`、`{dept_name(value, start_time, end_time)}`、`{tot_cred(value, start_time, end_time)}`、`{salary(value, start_time, end_time)}`。其中子属性 `value` 表示该属性在 `[start_time, end_time]` 时间区间内的具体取值。
- 联系集 `advisor` 同样带有多值复合属性 `{valid_time(start_time, end_time)}`（记录某学生与某导师之间指导关系生效的一个或多个时间段）。

### (b) 转换得到的关系模式

将上述 E-R 图按标准规则（每个多值属性转换为一张独立的关系表，表名为原关系名与多值属性名的拼接）转换，得到以下 11 个关系模式（下划线标示主码）：

- `student`(<ins>`student_id`</ins>)
- `student_valid_times`(<ins>`student_id`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `student_name`(<ins>`student_id`</ins>, <ins>`value`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `student_dept_name`(<ins>`student_id`</ins>, <ins>`value`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `student_tot_cred`(<ins>`student_id`</ins>, <ins>`value`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `instructor`(<ins>`instructor_id`</ins>)
- `instructor_valid_times`(<ins>`instructor_id`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `instructor_name`(<ins>`instructor_id`</ins>, <ins>`value`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `instructor_dept_name`(<ins>`instructor_id`</ins>, <ins>`value`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `instructor_salary`(<ins>`instructor_id`</ins>, <ins>`value`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)
- `advisor`(<ins>`student_id`</ins>, <ins>`instructor_id`</ins>, <ins>`start_time`</ins>, <ins>`end_time`</ins>)

**外码与主码优化说明**：
1. 实体表 `student(student_id)` 和 `instructor(instructor_id)` 仅保留主码属性，用于保证实体标识的唯一性并作为各属性表及联系表的外码参照目标（`student_*` 表的 `student_id` 参照 `student`，`instructor_*` 表的 `instructor_id` 参照 `instructor`，`advisor` 分别参照 `student` 和 `instructor`）。
2. 上述主码是直接由 E-R 图多值属性转换规则推导出来的。如果附加业务约束：**同一实体的同一属性（或同一对师生的指导关系）的时间区间互不重叠**（甚至仅要求同一个 `start_time` 不会对应两个不同的 `end_time`），则可以从上述所有主码中去掉 `end_time`；进一步地，对于单值时变属性（如同一时刻一名学生只能有一个姓名、一个院系、一个总学分），主码甚至可以简化为 `(student_id, start_time)`（不再需要包含 `value`）。

:::{note} 答案复核与订正
官方 `6.pdf` 第 51 页（以及社区截图 `generated_relations_for_6.13b.png`）中，`student_name`、`student_dept_name`、`student_tot_cred`、`instructor_name`、`instructor_dept_name` 和 `instructor_salary` 六个关系模式末尾均遗漏了右括号 `)`；本文已在上方文本模式中补全，并补充说明了外码约束及单值时变属性下可进一步精简主码（去除 `value` 与 `end_time`）的条件。
:::

::::

**来源**　第 7 版官方练习题解答（`6.pdf`）与社区解答（`dsc-answers`）
