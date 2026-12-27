---
title: 习题 2.3　time_slot 关系的主码组成分析
short_title: 2.3 time_slot 关系的主码组成分析
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑大学数据库中的 `time_slot(time_slot_id, day, start_time, end_time)` 关系。已知一个特定的时间段（time slot）在一周内可以安排不止一次上课，请解释为什么 `day` 和 `start_time` 是该关系主码的一部分，而 `end_time` 不是。

::::{dropdown} 查看参考答案与解析

- **为什么 `day` 和 `start_time` 必须是主码的一部分**：
  一个特定的 `time_slot_id` 所对应的课程通常会在一周中的多个不同日期上课（例如周一、周三、周五），甚至在同一天内也可能在不同时间开始上课不止一次。因此仅靠 `time_slot_id`（或 `(time_slot_id, day)`）无法唯一标识 `time_slot` 关系中的每一条记录，必须将 `day` 和 `start_time` 与 `time_slot_id` 共同组成主码 `(time_slot_id, day, start_time)`。

- **为什么 `end_time` 不需要成为主码的一部分**：
  对于同一个 `time_slot_id`，如果在某一天（`day`）的某个特定开始时间（`start_time`）开始上课，它不可能同时对应两个不同的结束时间（`end_time`）。换言之，`(time_slot_id, day, start_time)` 已经唯一确定了 `end_time`，因此 `end_time` 是冗余的，不属于主码（否则会破坏主码的最小性）。

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
