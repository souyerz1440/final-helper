---
title: 习题 7.23　信息重复与无法表示信息的含义及危害
short_title: 7.23 信息重复与无法表示信息的含义及危害
---

[第 7 章题目目录](../chapter-07.md)

## 题目

解释什么是**信息重复（repetition of information）** 与**无法表示信息（inability to represent information）**，并说明为什么这两种性质通常意味着不良的关系数据库设计。

::::{dropdown} 查看参考答案与解析

1. **信息重复（repetition of information）**
   - **含义**：数据库模式迫使同一条事实信息在多个元组中反复存储。例如，若将教师与院系合并为 `inst_dept(ID, name, salary, dept_name, building, budget)`，则同一院系的 `building` 和 `budget` 会在该院系每位教师的元组中重复出现。
   - **为何是不良设计**：
     - 浪费存储空间；
     - 引发**更新异常（update anomaly）**：修改某个院系的预算或办公楼时，必须同步更新所有相关元组，若遗漏则会破坏数据一致性；
     - 插入新元组时需重复填写并核对冗余信息。
   - （注：在实际工程中，有时会为了查询性能而刻意进行反规范化引入受控冗余，但这应是有意权衡的结果，而非不良设计导致的意外冗余。）

2. **无法表示信息（inability to represent information）**
   - **含义**：由于将本应独立的实体或联系强行合并在同一关系中，导致某些合法的现实世界事实无法直接存入数据库，除非引入大量空值（null），或者甚至因为主码非空约束而根本无法插入。
   - **例子与危害**：在大学数据库中，如果取消独立的 `department` 表，仅通过合并表 `inst_dept(ID, name, salary, dept_name, building, budget)`（主码为 `ID`）来表示院系信息：
     - **插入异常（insertion anomaly）**：当新建一个尚无教师的院系时，由于没有教师 `ID`（主码不能为 null），系统根本无法记录该院系的存在；
     - **删除异常（deletion anomaly）**：当某院系的最后一名教师离职被删除时，该院系的全部信息也会随之丢失。

::::

**来源**　社区解答（`dsc-answers`）
