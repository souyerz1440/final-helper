---
title: 习题 2.18　大学数据库模式的关系代数查询
short_title: 2.18 大学数据库模式的关系代数查询
---

[第 2 章题目目录](../chapter-02.md)

## 题目

请使用大学数据库模式（university schema），用关系代数写出以下各查询：

a. 查找物理系（`"Physics"`）每位教师的 `ID` 和姓名。  
b. 查找所在系位于 `"Watson"` 大楼的每位教师的 `ID` 和姓名。  
c. 查找至少选修了一门 `"Comp. Sci."` 系课程的每位学生的 `ID` 和姓名。  
d. 查找在 2018 年至少选修了一个课程段（course section）的每位学生的 `ID` 和姓名。  
e. 查找在 2018 年**没有**选修任何课程段的每位学生的 `ID` 和姓名。

::::{dropdown} 查看参考答案与解析

a. 物理系每位教师的 `ID` 和姓名：

$$\Pi_{\text{ID}, \text{name}}(\sigma_{\text{dept\_name}=\text{'Physics'}}(\text{instructor}))$$

b. 所在系位于 `"Watson"` 大楼的每位教师的 `ID` 和姓名：

$$\Pi_{\text{ID}, \text{name}}(\text{instructor} \bowtie \sigma_{\text{building}=\text{'Watson'}}(\text{department}))$$

（`instructor` 与 `department` 仅共有 `dept_name` 属性，等价于显式连接 $\Pi_{\text{ID}, \text{name}}(\text{instructor} \bowtie_{\text{instructor.dept\_name}=\text{department.dept\_name}} \sigma_{\text{building}=\text{'Watson'}}(\text{department}))$。）

c. 至少选修了一门 `"Comp. Sci."` 系课程的每位学生的 `ID` 和姓名：

$$\Pi_{\text{student.ID}, \text{student.name}}\big((\text{student} \bowtie_{\text{student.ID}=\text{takes.ID}} \text{takes}) \bowtie_{\text{takes.course\_id}=\text{course.course\_id}} \sigma_{\text{dept\_name}=\text{'Comp. Sci.'}}(\text{course})\big)$$

（说明：**切忌直接对 `student ⋈ takes ⋈ course` 使用自然连接**，因为 `student` 和 `course` 都含有 `dept_name` 属性，直接自然连接会错误地强制 `student.dept_name = course.dept_name`，漏掉外系选修计算机系课程的学生！若使用自然连接，须先投影消除 `course.dept_name`：$\Pi_{\text{ID}, \text{name}}(\text{student} \bowtie \Pi_{\text{ID}}(\text{takes} \bowtie \Pi_{\text{course\_id}}(\sigma_{\text{dept\_name}=\text{'Comp. Sci.'}}(\text{course}))))$。）

d. 2018 年至少选修了一个课程段的每位学生的 `ID` 和姓名：

$$\Pi_{\text{ID}, \text{name}}(\text{student} \bowtie \sigma_{\text{year}=2018}(\text{takes}))$$

（`student` 与 `takes` 仅共有 `ID` 属性，等价于 $\Pi_{\text{student.ID}, \text{student.name}}(\sigma_{\text{year}=2018}(\text{student} \bowtie_{\text{student.ID}=\text{takes.ID}} \text{takes}))$。）

e. 2018 年没有选修任何课程段的每位学生的 `ID` 和姓名：

$$\Pi_{\text{ID}, \text{name}}(\text{student}) - \Pi_{\text{ID}, \text{name}}(\text{student} \bowtie \sigma_{\text{year}=2018}(\text{takes}))$$

:::{note} 答案复核与订正
`dsc-answers` 原解答存在三处问题，此处均已修正：
1. **(c) 小题属性歧义**：原解答在连接 `student`、`takes`、`course` 之后写了未加表名限定的 $\sigma_{\text{dept\_name}=\text{"Comp. Sci"}}$，而 `student` 与 `course` 均包含 `dept_name` 属性，导致语义歧义；必须明确限定为 `course.dept_name`（或先在 `course` 上做选择再连接）。
2. **(c) 小题系名拼写遗漏句点**：原解答写作 `"Comp. Sci"`，按大学数据库模式应为 `'Comp. Sci.'`。
3. **(d) 与 (e) 小题括号不匹配**：原解答在 (d) 和 (e) 的表达式末尾均漏写了一个右括号 `)`。
:::

::::

**来源**　社区解答（`dsc-answers`）
