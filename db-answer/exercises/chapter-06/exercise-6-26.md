---
title: 习题 6.26　机动车销售公司的概化-特化层次结构设计
short_title: 6.26 机动车销售公司的概化-特化层次结构设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为一家机动车销售公司设计一个**概化-特化层次结构（generalization-specialization hierarchy）**。该公司销售**摩托车（motorcycles）**、**乘用车（passenger cars）**、**厢式货车/面包车（vans）** 和**客车（buses）**。请为你将各个属性放置在层次结构中每一层的决定给出理由，并说明为什么它们不应被放置在更高层或更低层。

::::{dropdown} 查看参考答案与解析

### 1. 概化-特化层次结构设计

以高层实体集 `vehicle` 作为根节点，通过**不相交（disjoint）** 且**全部（total）** 的特化（因为每辆在售机动车必定恰好属于上述四类之一），划分为四个低层实体集（若需要更细致区分，也可在四轮及以上封闭式车辆之间增加中间层 `enclosed_vehicle`）：

```text
                       vehicle
     (VIN, manufacturer, model, year, price, color,
      engine_type, max_speed, num_wheels, weight)
                          △   [disjoint, total]
       ┌────────────┬─────┴─────┬────────────┐
       │            │           │            │
  motorcycle  passenger_car    van          bus
```

各实体集的属性划分如下：

1. **高层实体集 `vehicle`（所有机动车共有属性）**：
   - 主码：`VIN`（车辆识别码）
   - 公共属性：`manufacturer`（制造商/品牌）、`model`（型号）、`year`（出厂年份）、`price`（售价）、`color`（颜色）、`engine_type`（动力类型，如燃油/电动/混动）、`max_speed`（最高时速）、`num_wheels`（车轮数）、`weight`（整备质量）。

2. **低层实体集（各类车型特有属性）**：
   - **`motorcycle`（摩托车）**：
     - `engine_cc`（排量/电机功率规格）、`has_sidecar`（是否带边斗）、`seat_height`（座高）、`handlebar_type`（车把类型）。
   - **`passenger_car`（乘用车/轿车）**：
     - `body_style`（车身样式，如三厢/两厢/轿跑/SUV）、`num_doors`（车门数）、`trunk_capacity`（后备箱容积）、`seating_capacity`（座位数）。
   - **`van`（厢式货车/面包车）**：
     - `cargo_volume`（载货容积）、`max_payload`（最大载重量）、`has_sliding_door`（是否带侧滑门）、`roof_height`（车顶高度，如平顶/高顶）。
   - **`bus`（客车/公交车）**：
     - `passenger_capacity`（核载人数，含站立与座位）、`num_axles`（车轴数）、`is_double_decker`（是否双层）、`has_wheelchair_lift`（是否配备无障碍轮椅升降台）。

---

### 2. 属性层级放置的理由

1. **为什么公共属性应放在高层 `vehicle`，而不应下移到更低层？**
   - `VIN`、`manufacturer`、`model`、`price` 等属性是该公司销售的**所有**机动车都具备的基本属性。
   - 如果把它们下移到 4 个低层实体集中重复定义，不仅会造成模式定义冗余，而且在执行跨车型统一查询（例如“查询所有售价低于 20 万元的车辆”或“按品牌统计库存”）时必须对多张子表做繁琐的 `UNION` 操作。放在高层可通过继承自动共享给所有子类型。

2. **为什么各子类型的特有属性应放在低层，而不应上移到高层 `vehicle`？**
   - 这些属性仅对某一类特定车型有意义。例如，摩托车没有 `trunk_capacity`（后备箱容积）或 `is_double_decker`（是否双层），轿车没有 `has_sidecar`（是否带边斗）或 `max_payload`（货厢最大载重）。
   - 如果强行将这些特有属性上移到 `vehicle` 中，会导致大量无关车辆在这些属性上取 `NULL` 值，既浪费存储空间，又削弱了数据模型的语义清晰度与完整性约束能力。

3. **为什么当前低层属性不应继续下移到更低层？**
   - 在当前业务粒度下，例如 `trunk_capacity` 适用于所有乘用车（无论三厢、两厢还是轿跑），`cargo_volume` 适用于所有厢式货车。如果继续下移到更细的子类型（如普通客车、长途大巴、校车），反而会导致这些属性在各孙子类型中重复定义。只有当某些属性仅适用于更细分子类（例如校车的 `school_district`）时，才应引入更低一层特化。

:::{note} 答案复核与订正
社区解答（`dsc-answers`）仅附了一张包含占位符属性（`passenger_cars_specific_attribute`、`van_specific_attribute`、`bus_specific_attribute`）的草图 `solution_for_6.29.png`，并标注了 `TODO: This answer requires more explanation.`，完全缺少对属性分层放置理由的论述。本文已设计出具体的业务属性并给出了完整的分层论证；以下保留原社区参考图以便对照：

![社区原参考图（含占位符属性）](../assets/ch06/solution_for_6.29.png)
:::

::::

**来源**　社区解答（`dsc-answers`，已补全具体属性与分层论证）
