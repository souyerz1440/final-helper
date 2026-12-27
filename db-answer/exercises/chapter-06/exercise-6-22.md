---
title: 习题 6.22　汽车公司经销商库存与销售数据库设计
short_title: 6.22 汽车公司经销商库存与销售数据库设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为一家汽车公司设计数据库，供其经销商（dealers）使用，以帮助经销商维护客户记录与经销商库存，并协助销售人员订购汽车。

每辆汽车由一个**车辆识别码（VIN, Vehicle Identification Number）** 唯一标识。每辆具体的汽车都是该公司旗下某一品牌（brand）的某一车型（model）（例如，XF 是塔塔汽车公司旗下捷豹（Jaguar）品牌的一款车型）。每种车型都可以提供多种选装配置（options），但一辆具体的汽车可能只选装了其中的一部分配置（或者一项也未选装）。该数据库需要存储关于车型、品牌和选装配置的信息，以及关于各个经销商、客户和具体车辆的信息。

你的设计应包括：E-R 图、一组关系模式，以及包含主码和外码约束在内的约束清单。

::::{dropdown} 查看参考答案与解析

### 1. E-R 图设计

一种参考 E-R 图如下所示：

![汽车公司经销商与销售 E-R 图](../assets/ch06/solution_for_6.22.png)

**设计说明与优化建议**：
- 上图将品牌、车型和配置组合在实体集 `car_type`（主码 `car_type_id`，含 `model`、`brand` 和复合属性 `options`）中；每辆具体汽车由 `car`（主码 `VIN`）表示，通过 `type`（多对一，`car` 侧 `1..1`）关联到 `car_type`，通过 `dealer_inventory`（多对一，`car` 侧 `0..1`）关联到当前存放该车的 `dealer`。
- 三元联系 `sale`（含描述性属性 `amount`、`timestamp`）记录某辆车（`0..1`，每辆新车至多售出一次）由某家经销商（`0..*`）售予某位客户（`0..*`）的销售交易。
- **更灵活的改进（分离品牌、车型与选装配置）**：为了严格表达“每种车型提供多种可选配置，而每辆具体汽车只选装其中部分（或零项）配置”，在实际建模中更推荐将 `brand`、`model`、`option` 拆分为独立实体集，并建立：
  - `brand` — `offers`（一对多）— `model`
  - `model` — `available_option`（多对多）— `option`（记录某车型支持的选装配置）
  - `car` — `of_model`（多对一）— `model`
  - `car` — `has_option`（多对多）— `option`（记录该具体车辆实际安装的配置）

---

### 2. 关系模式（基于上述 E-R 图并修正主码）

- `car_type`(<ins>`car_type_id`</ins>, `model`, `brand`, `color`, `electric_or_gas`, `self_driving_or_not`, `solar_panel_on_roof`)
- `car`(<ins>`VIN`</ins>, `car_type_id`, `dealer_id`)
- `customer`(<ins>`customer_id`</ins>, `name`, `phone_number`, `address`)
- `dealer`(<ins>`dealer_id`</ins>, `name`, `phone_number`, `address`)
- `sale`(<ins>`VIN`</ins>, `customer_id`, `dealer_id`, `amount`, `timestamp`)

（若采用分离 `brand`、`model`、`option` 的改进方案，则将 `car_type` 替换为 `brand`(<ins>`brand_id`</ins>, `brand_name`)、`model`(<ins>`model_id`</ins>, `model_name`, `brand_id`)、`option`(<ins>`option_id`</ins>, `option_name`, `option_price`)、`model_option`(<ins>`model_id`</ins>, <ins>`option_id`</ins>) 与 `car_option`(<ins>`VIN`</ins>, <ins>`option_id`</ins>)，`car` 中改为引用 `model_id`。）

---

### 3. 主码、外码与其他约束清单

1. **主码约束**：各关系模式中带下划线的属性为主码。
   - 特别地，在 `sale` 中，由于图 6.22 规定 `car` 参与 `sale` 的基数为 `0..1`（每辆车至多被售出一次），因此 **`VIN` 单独即可作为 `sale` 的主码**，从而强制一辆车不会被重复出售。
2. **外码约束**：
   - `car.car_type_id` 参照 `car_type(car_type_id)`，且为 **`NOT NULL`**（因为每辆车必须属于某一种车型，`1..1` 全部参与）。
   - `car.dealer_id` 参照 `dealer(dealer_id)`（可为 `NULL`，例如车辆已售出或尚未分配到经销商库存时）。
   - `sale.VIN` 参照 **`car(VIN)`**。
   - `sale.customer_id` 参照 `customer(customer_id)`，且为 `NOT NULL`。
   - `sale.dealer_id` 参照 `dealer(dealer_id)`，且为 `NOT NULL`。
3. **语义约束（可选）**：
   - 一辆车不能既处于“未售库存”又已被出售（若车辆被售出，通常将 `car.dealer_id` 置空或记录售出状态）。
   - 在改进方案中，`car_option(VIN, option_id)` 中的每个 `option_id` 必须是该车辆所属 `model` 在 `model_option` 中允许的配置。

:::{note} 答案复核与订正
社区解答（`dsc-answers`）存在三处错误/缺陷，本文已全部订正：
1. **外码参照表错误**：原解答声称 `sale` 关系中的 `VIN` 是参照 `car_type` 的外码，这是明显错误；`VIN` 参照的是 **`car(VIN)`**，而非 `car_type`。
2. **`sale` 主码过宽导致无法强制 `0..1` 约束**：原解答将 `sale` 的主码设为 `(VIN, customer_id, dealer_id)`，这实际上允许同一辆 `VIN` 卖给不同客户或不同经销商，与 E-R 图中 `car` 侧 `0..1` 的基数约束矛盾！正确的主码应仅为 **`VIN`**（若业务需要支持二手车多次转售，则 E-R 图中 `car` 侧应改为 `0..*`，主码改为 `(VIN, timestamp)` 或引入 `sale_id`）。
3. **选装配置建模局限**：原解答把 `options` 写死为 `car_type` 上的固定复合属性，未能体现“车型提供多种可选配置、单车选装其中子集”的灵活性，本文补充了拆分 `brand`/`model`/`option` 的推荐设计。
:::

::::

**来源**　社区解答（`dsc-answers`）
