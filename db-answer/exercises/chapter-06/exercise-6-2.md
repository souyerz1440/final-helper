---
title: 习题 6.2　大学成绩记录的三元与二元 E-R 图设计
short_title: 6.2 大学成绩记录的三元与二元 E-R 图设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

考虑一个包含大学模式中 `student`、`course` 和 `section` 实体集的数据库，并且额外记录学生在各个教学班（`section`）的不同考试（`exam`）中获得的成绩（`marks`）。

a. 构造一个将考试建模为实体集，并在设计中使用三元联系（ternary relationship）的 E-R 图。

b. 构造一个替代的 E-R 图，仅在 `student` 和 `section` 之间使用二元联系（binary relationship）。确保在特定的一对 `student` 和 `section` 之间只存在**一个**联系实例，但仍能表示该学生在各次不同考试中获得的成绩。

::::{dropdown} 查看参考答案与解析

### (a) 使用三元联系的 E-R 图

E-R 图如下所示（图 6.102）：

![使用三元联系的成绩数据库 E-R 图](../assets/ch06/Figure_6.102.png)

- `student`、`section` 和 `exam` 通过三元联系集 `exam_marks` 相连，描述性属性 `marks` 附加在 `exam_marks` 上，用于记录某位学生在某个教学班的某次考试中所获得的分数。
- `section` 是依赖于 `course` 的弱实体集，通过标识性联系 `sec_course` 确定其所属课程。
- **替代思路**：也可以将 `exam` 建模为依赖于 `section` 的弱实体集（而非强实体集），此时记录成绩的联系 `exam_marks` 即可简化为 `student` 与 `exam` 之间的二元联系，而无需直接涉及 `section`。

### (b) 仅使用二元联系的 E-R 图

E-R 图如下所示（图 6.103）：

![仅使用二元联系的成绩数据库 E-R 图](../assets/ch06/Figure_6.103.png)

- 在 `student` 和 `section` 之间仅建立一个二元联系集 `exam_marks`，从而保证每一对 `(student, section)` 至多只对应一个联系实例。
- 将联系集 `exam_marks` 的描述性属性设为**多值复合属性（multivalued composite attribute）** `{exam_marks(exam_id, marks)}`（图中用花括号表示多值属性，其子属性为 `exam_id` 和 `marks`），从而在单个联系实例中记录该学生在该教学班所有考试的成绩。
- **注意**：此处未将考试的名称（`name`）、地点（`place`）和时间（`time`）作为联系属性建模。否则不仅会导致这些信息按学生人数重复存储（冗余），而且在没有学生参加某场考试时无法单独记录该考试的信息。若需要存储考试的元数据，仍需保留独立的 `exam` 实体集。

::::

**来源**　第 7 版官方练习题解答（`6.pdf`）与社区解答（`dsc-answers`）
