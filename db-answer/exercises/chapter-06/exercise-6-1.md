---
title: 习题 6.1　汽车保险公司的 E-R 图设计
short_title: 6.1 汽车保险公司的 E-R 图设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为一家汽车保险公司构造 E-R 图（E-R diagram）。该公司的每位客户（`customer`）拥有一辆或多辆汽车（`car`）；每辆汽车可以关联零次或任意多次已记录的事故（`accident`）。每份保险单（`policy`）承保一辆或多辆汽车，并关联一次或多次保费支付（`premium_payment`）。每次支付对应一个特定时间段，并包含应付日期（`due_date`）和实际收到付款的日期（`received_on`）。

::::{dropdown} 查看参考答案与解析

一种可行的 E-R 图如下图所示：

![汽车保险公司 E-R 图](../assets/ch06/Figure_6.101.jpg)

设计要点说明：

1. **实体集与主码**：
   - `customer(customer_id, name, address)`：强实体集，主码为 `customer_id`。
   - `car(license_no, model)`：强实体集，主码为 `license_no`。
   - `accident(report_id, date, place)`：强实体集，主码为 `report_id`。
   - `policy(policy_id)`：强实体集，主码为 `policy_id`。
   - `premium_payment(payment_no, due_date, amount, received_on, period_start, period_end)`：弱实体集（weak entity set），依赖于标识实体集 `policy`，分辨符（discriminator）为 `payment_no`（用虚线下划线标示），标识性联系（identifying relationship）为 `payment`（用双菱形标示）。
2. **联系集与基数/参与约束**：
   - `owns`：客户与汽车之间为一对多联系（`customer` 侧 `1..*`，`car` 侧 `1..1`，表示每位客户至少拥有一辆车，每辆车恰好属于一位客户）。
   - `participated`：汽车与事故之间为多对多联系，且两侧均为**部分参与**（single line）——并非所有汽车都发生过事故，且可能存在肇事车辆未知的事故报告。
   - `covers`：保单与汽车之间为多对多联系（每份保单承保一辆或多辆车，即 `policy` 侧为 `1..*`；一辆车也可由零份或多份保单承保）。
   - `payment`：保单与保费支付之间为一对多的标识性联系，`premium_payment` 侧为全部参与（`1..1`，双线），`policy` 侧为 `1..*`（每份保单至少关联一次保费支付）。

:::{note} 答案复核与订正
1. 社区图片 `Figure_6.101.jpg` 源自早期版本，其中已用红字标出了三处绘制问题：`car` 到 `participated` 的连线应为**单线**（部分参与，非双线），`payment_no` 下方应为**虚线下划线**（弱实体分辨符）。在第 7 版官方 `6.pdf` 中这两处均已修正；此外，按照教材第 7 版记法，弱实体集采用单框 + 虚线下划线分辨符 + 双菱形标识联系 + 弱实体侧双线表示（传统 Chen 记法使用双框）。
2. 题干明确提到“每次支付对应一个特定时间段”（a particular period of time），以及“每份保单承保一辆或多辆汽车，并关联一次或多次保费支付”。官方图 6.101 中省略了保费支付的**时间段属性**（如 `period_start`、`period_end` 或 `period`），也未在 `policy` 参与 `covers` 和 `payment` 的边上显式标出 `1..*` 约束；严格按题意设计时建议补全这些属性与约束。
3. 社区解答末尾提到“无法从 `premium_payment` 确定该笔付款对应哪辆车”，但按题意保费支付是按**保单（`policy`）** 而非按单辆车缴纳的，因此将其建模为 `policy` 的弱实体集符合题意；仅当业务要求按车辆拆分保费时，才需要将支付与具体车辆关联。
:::

::::

**来源**　第 7 版官方练习题解答（`6.pdf`）与社区解答（`dsc-answers`）
