---
title: 习题 2.5　student 与 advisor 的笛卡尔积及选择结果
short_title: 2.5 student 与 advisor 的笛卡尔积及选择结果
---

[第 2 章题目目录](../chapter-02.md)

## 题目

先对 `student` 和 `advisor` 执行笛卡尔积（Cartesian product）运算，再对结果执行谓词为 `s_id = ID` 的选择（selection）运算，会得到什么结果？（使用关系代数符号，该查询可写为 $\sigma_{\text{s\_id}=\text{ID}}(\text{student} \times \text{advisor})$。）

::::{dropdown} 查看参考答案与解析

- **结果模式（属性）**：包含 `student` 关系的全部属性（`ID, name, dept_name, tot_cred`），其后紧跟 `advisor` 关系的全部属性（`s_id, i_id`）。
- **结果元组**：
  - 对于每一名**有导师的学生**，结果中都会有一条元组：前半部分是该学生在 `student` 中的全部属性值，紧接着是与该学生 `ID` 相同的 `s_id` 属性值，最后是该学生对应导师的编号 `i_id`。
  - **没有导师的学生**不会出现在结果中（因为在 `advisor` 中找不到匹配的 `s_id`）。
  - 如果某名学生**有多位导师**（当 `s_id` 不再唯一时），该学生在结果中会出现相应次数的多条元组（每位导师对应一行）。

（注：该运算本质上等价于 `student` 与 `advisor` 基于 `student.ID = advisor.s_id` 的等值连接 $\text{student} \bowtie_{\text{ID}=\text{s\_id}} \text{advisor}$。）

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
