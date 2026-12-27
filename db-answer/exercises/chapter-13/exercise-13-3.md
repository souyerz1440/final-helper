---
title: 习题 13.3　多表聚簇文件组织示例
short_title: 13.3 多表聚簇文件组织示例
---

[第 13 章题目目录](../chapter-13.md)

## 题目

考虑关系 `section` 和 `takes`。请给出这两个关系的一个示例实例，其中包含 3 个课程段（section），每个课程段有 5 名学生选课。然后给出采用**多表聚簇文件组织**（multitable clustering file organization）存储这两个关系的文件结构。

::::{dropdown} 查看参考答案与解析

### 1. `section` 关系实例（3 条元组）

| `course_id` | `sec_id` | `semester` | `year` | `building` | `room_number` | `time_slot_id` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BIO-301 | 1 | Summer | 2010 | Painter | 514 | A |
| CS-101 | 1 | Fall | 2009 | Packard | 101 | H |
| CS-347 | 1 | Fall | 2009 | Taylor | 3128 | C |

### 2. `takes` 关系实例（每个课程段 5 名学生，共 15 条元组）

| `ID` | `course_id` | `sec_id` | `semester` | `year` | `grade` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 00128 | CS-101 | 1 | Fall | 2009 | A |
| 00128 | CS-347 | 1 | Fall | 2009 | A- |
| 12345 | CS-347 | 1 | Fall | 2009 | A |
| 12345 | CS-101 | 1 | Fall | 2009 | C |
| 17968 | BIO-301 | 1 | Summer | 2010 | null |
| 23856 | CS-347 | 1 | Fall | 2009 | A |
| 45678 | CS-101 | 1 | Fall | 2009 | F |
| 54321 | CS-101 | 1 | Fall | 2009 | A- |
| 54321 | CS-347 | 1 | Fall | 2009 | A |
| 59762 | BIO-301 | 1 | Summer | 2010 | null |
| 76543 | CS-101 | 1 | Fall | 2009 | A |
| 76543 | CS-347 | 1 | Fall | 2009 | A |
| 78546 | BIO-301 | 1 | Summer | 2010 | null |
| 89729 | BIO-301 | 1 | Summer | 2010 | null |
| 98988 | BIO-301 | 1 | Summer | 2010 | null |

### 3. 多表聚簇文件结构

按连接键 `(course_id, sec_id, semester, year)` 将每个 `section` 元组与其对应的 5 条 `takes` 元组物理上紧邻存储在同一文件（乃至同一或相邻磁盘块）中：

| 记录类型 | 字段 1 | 字段 2 | 字段 3 | 字段 4 | 字段 5 | 字段 6 | 字段 7 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `section` | BIO-301 | 1 | Summer | 2010 | Painter | 514 | A |
| `takes` | 17968 | BIO-301 | 1 | Summer | 2010 | null | |
| `takes` | 59762 | BIO-301 | 1 | Summer | 2010 | null | |
| `takes` | 78546 | BIO-301 | 1 | Summer | 2010 | null | |
| `takes` | 89729 | BIO-301 | 1 | Summer | 2010 | null | |
| `takes` | 98988 | BIO-301 | 1 | Summer | 2010 | null | |
| `section` | CS-101 | 1 | Fall | 2009 | Packard | 101 | H |
| `takes` | 00128 | CS-101 | 1 | Fall | 2009 | A | |
| `takes` | 12345 | CS-101 | 1 | Fall | 2009 | C | |
| `takes` | 45678 | CS-101 | 1 | Fall | 2009 | F | |
| `takes` | 54321 | CS-101 | 1 | Fall | 2009 | A- | |
| `takes` | 76543 | CS-101 | 1 | Fall | 2009 | A | |
| `section` | CS-347 | 1 | Fall | 2009 | Taylor | 3128 | C |
| `takes` | 00128 | CS-347 | 1 | Fall | 2009 | A- | |
| `takes` | 12345 | CS-347 | 1 | Fall | 2009 | A | |
| `takes` | 23856 | CS-347 | 1 | Fall | 2009 | A | |
| `takes` | 54321 | CS-347 | 1 | Fall | 2009 | A | |
| `takes` | 76543 | CS-347 | 1 | Fall | 2009 | A | |

> 注：实际存储时，还可通过链表指针将所有 `section` 记录串接起来，以加速仅访问 `section` 表的查询。

::::

**来源**　第 7 版官方练习题解答（`13.pdf`）与社区解答（`dsc-answers`）
