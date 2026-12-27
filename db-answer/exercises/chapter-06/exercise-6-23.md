---
title: 习题 6.23　全球包裹递送公司的数据库设计
short_title: 6.23 全球包裹递送公司的数据库设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为一家全球包裹递送公司（如 DHL 或 FedEx）设计数据库。该数据库必须能够跟踪寄送包裹的客户和接收包裹的客户（部分客户可能同时兼有这两种角色）。每个包裹必须是可识别且可追踪的，因此数据库必须能够存储包裹当前所在的位置及其**位置历史记录（history of locations）**。位置包括卡车（`truck`）、飞机（`plane`）、机场（`airport`）和仓库（`warehouse`）。

你的设计应包括：E-R 图、一组关系模式，以及包含主码和外码约束在内的约束清单。

::::{dropdown} 查看参考答案与解析

### 1. E-R 图设计

一种参考 E-R 图如下所示：

![全球包裹递送公司 E-R 图](../assets/ch06/solution_for_6.23.png)

设计要点：
- **寄件人与收件人**：`customer` 通过两个角色（`sent_from` 和 `sent_to`）与 `package` 通过联系集 `package_sent` 关联；每位客户既可以寄送也可以接收 0 个或多个包裹，而每个包裹恰好有一位寄件人和一位收件人（`package` 侧基数 `1..1`），并记录寄出时间 `timestamp_sent`、预计送达时间 `timestamp_expected_to_arrive` 和实际送达时间 `timestamp_arrived`。
- **位置的概化与特化（Generalization/Specialization）**：抽象出高层实体集 `location(location_id)`，并将其特化为四个子实体集：`truck`、`plane`、`airport`、`warehouse`。该特化是**全部（total）** 且**不相交（disjoint）** 的（每个位置必定且仅属于这四类之一）。
- **包裹位置历史**：通过联系集 `location_of_package`（带属性 `start_timestamp` 和 `end_timestamp`，其中当前所在位置的 `end_timestamp` 可为 `NULL`）记录每个包裹经过的各个位置及其停留起止时间。

---

### 2. 关系模式

将 `package_sent` 合并入 `package`（因 `package` 侧为 `1..1`），采用“高层表 + 低层表”方式转换特化结构，得到以下关系模式（下划线标示主码）：

- `customer`(<ins>`customer_id`</ins>, `name`, `phone_number`, `address`)
- `package`(<ins>`package_id`</ins>, `mass`, `shape`, `extra_care_note`, `sent_from`, `sent_to`, `timestamp_sent`, `timestamp_arrived`, `timestamp_expected_to_arrive`)
- `location`(<ins>`location_id`</ins>)
- `truck`(<ins>`location_id`</ins>, `truck_license_plate`, `color`)
- `plane`(<ins>`location_id`</ins>, `plane_id`)
- `airport`(<ins>`location_id`</ins>, `airport_name`, `city`, `country`)
- `warehouse`(<ins>`location_id`</ins>, `latitude`, `longitude`, `altitude`)
- `location_of_package`(<ins>`package_id`</ins>, <ins>`location_id`</ins>, <ins>`start_timestamp`</ins>, `end_timestamp`)

---

### 3. 主码、外码与其他约束清单

1. **主码约束**：各模式中带下划线的属性为主码。
   - 在 `location_of_package` 中将 `start_timestamp` 纳入主码（即 `(package_id, location_id, start_timestamp)`，或者若同一时刻包裹只能在一个位置，`(package_id, start_timestamp)` 即可作为主码），以允许同一个包裹在退件或中转时**多次经过同一位置**并保留完整历史。
2. **外码约束**：
   - `package.sent_from` 参照 `customer(customer_id)`，且为 `NOT NULL`。
   - `package.sent_to` 参照 `customer(customer_id)`，且为 `NOT NULL`。
   - `truck.location_id`、`plane.location_id`、`airport.location_id`、`warehouse.location_id` 均分别参照 `location(location_id)`。
   - `location_of_package.package_id` 参照 `package(package_id)`。
   - `location_of_package.location_id` 参照 `location(location_id)`。
3. **语义约束（需由应用层/触发器或断言维护）**：
   - `location` 的特化为全部且不相交：每个 `location_id` 必须且仅能出现在 `truck`、`plane`、`airport`、`warehouse` 四张表之一中。
   - 同一包裹在不同位置记录的时间区间 `[start_timestamp, end_timestamp]` 不应重叠，且至多有一条记录的 `end_timestamp IS NULL`（表示当前位置）。

:::{note} 答案复核与订正
对社区解答（`dsc-answers`）做了三处完善与订正：
1. **位置历史主码缺陷**：原解答将 `location_of_package` 的主码设为 `(package_id, location_id)`，这隐含“同一包裹绝不能两次经过同一仓库/卡车/机场”，在发生退件或重派时会违反主码约束。本文已将 `start_timestamp` 纳入主码 `(package_id, location_id, start_timestamp)`。
2. **冗余聚集说明**：原图 `solution_for_6.23.png` 使用聚集框（aggregation）包裹了 `customer`—`package_sent`—`package` 再连接 `location_of_package`；实际上因为 `package` 在 `package_sent` 中是 `1..1` 参与，`package_id` 本身就能唯一标识寄送事件，直接将 `location_of_package` 连接到 `package` 更简洁（原解答转换出的关系模式也确实只引用了 `package_id`）。
3. **表名笔误**：原解答外码说明段落误将 `location_of_package` 拼写为复数 `location_of_packages`，本文已统一更正。
:::

::::

**来源**　社区解答（`dsc-answers`）
