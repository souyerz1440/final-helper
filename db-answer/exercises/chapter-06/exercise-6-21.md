---
title: 习题 6.21　在线书店新增蓝光光盘与可下载视频的 E-R 扩展
short_title: 6.21 在线书店新增蓝光光盘与可下载视频的 E-R 扩展
---

[第 6 章题目目录](../chapter-06.md)

## 题目

考虑图 6.30 中对在线书店（online bookstore）进行建模的 E-R 图：

![在线书店 E-R 图（图 6.30）](../assets/ch06/Figure_6.30.png)

a. 假设该书店在其商品目录中新增了**蓝光光盘（Blu-ray discs）** 和**可下载视频（downloadable video）**。同一部影片可能以其中一种格式或同时以两种格式提供，且价格不同。请绘制用于对该新增内容进行建模的 E-R 图部分（仅展示与视频相关的部分）。

b. 现在扩展完整的 E-R 图，以对“一个购物车（`shopping_basket`）可以包含图书、蓝光光盘或可下载视频的任意组合”这一场景进行建模。

::::{dropdown} 查看参考答案与解析

### (a) 视频相关部分的 E-R 建模

#### 方法一：使用弱实体集（社区参考图）

![视频与蓝光/可下载格式的弱实体建模](../assets/ch06/solution_for_6.21.jpg)

- `video` 作为强实体集（标识实体集），存放影片本身与格式无关的公共信息：`video_id`（主码）、`title`、`year`、`short_video_description` 等。
- `Blu_ray_discs`（分辨符 `disc_id`，属性 `price`）和 `downloadable_videos`（分辨符 `download_url`，属性 `video_quality`、`price`）作为依赖于 `video` 的**弱实体集**，分别通过标识性联系 `video_in_bluray` 和 `video_on_net` 连接到 `video`（`video` 侧为 `0..*`，弱实体侧为 `1..1`）。
- 同一部 `video` 实体既可以只有蓝光版，也可以只有可下载版，或者同时拥有两种格式（甚至同一影片的不同版本，如普通版/收藏版、1080p/4K），且各自拥有独立的 `price`。

#### 方法二：使用重叠特化（Overlapping Specialization，经典设计）

如果每种格式对同一部影片至多只有一种定价版本，也可以将 `video` 设为高层实体集，通过**重叠特化（overlapping specialization）** 派生出低层实体集 `blu_ray_disc(price, ...)` 和 `downloadable_video(price, download_url, ...)`：因为是“重叠”特化，同一部 `video` 既可以只属于其中一个子类，也可以同时属于两个子类，各自记录不同的 `price`。

---

### (b) 扩展完整的在线书店 E-R 图

#### 方案一：在原图基础上增加联系（社区参考图，附修正说明）

![扩展后的完整在线书店 E-R 图（参考）](../assets/ch06/solution_for_6.21_b.jpg)

在保留原图 `book`、`shopping_basket`、`warehouse` 等结构的同时，新增 `shopping_basket` 与 `Blu_ray_discs`、`downloadable_videos` 之间的多对多联系，以及 `warehouse` 与实体商品 `Blu_ray_discs` 之间的库存联系（注意可下载视频属于数字商品，不需要实体仓库 `warehouse` 存放库存）。

#### 方案二：引入概化超类 `item`（推荐的更优雅设计）

与其让 `shopping_basket` 分别通过三个独立的 `contains` 联系去连接 `book`、`blu_ray_disc` 和 `downloadable_video`，更简洁、可扩展的做法是使用**概化（generalization）**：

1. 引入高层实体集 **`item`**（主码 `item_id`，公共属性 `title`、`year`、`price`），将其特化为：
   - **`physical_item`**（需要仓库存货的实体商品），再进一步特化为 `book`（`ISBN` 等）和 `blu_ray_disc`（关联至 `video`）；
   - **`downloadable_video`**（数字商品，含 `download_url`、`video_quality`，关联至 `video`）。
2. **`shopping_basket` 只需通过唯一一个多对多联系 `contains`（带属性 `number`）连接到 `item`**，即可自然表示购物车中包含图书、蓝光光盘和可下载视频的任意组合。
3. **`warehouse` 只需通过唯一一个多对多联系 `stocks`（带属性 `number`）连接到 `physical_item`**，即可统一管理图书和蓝光光盘的仓库库存，而不会错误地为数字下载视频分配仓库库存。

:::{note} 答案复核与订正
社区解答的图 `solution_for_6.21_b.jpg` 中存在两处明显的基数与属性疏漏：
1. `contains blu ray disc` 联系在 `Blu_ray_discs` 侧标为 `0..1`，这意味着某款蓝光光盘同一时间至多只能出现在**一个**用户的购物车中（仅在 `disc_id` 代表单张物理光盘序列号时成立，而与图 6.30 中 `book` 按 `ISBN` 商品目录建模的方式不一致）；按商品目录建模应为多对多 `0..*` 并带有数量属性 `number`。
2. `disc stocks` 联系在 `Blu_ray_discs` 侧标为 `1..1`（意味着同一蓝光光盘只能存放在唯一一个仓库中）且遗漏了库存数量属性 `number`；按常规应为多对多（`0..*` 对 `0..*`）并带有属性 `number`（与图 6.30 中 `book` 与 `warehouse` 之间的 `stocks` 保持一致）。
因此，本文在正文中补充了引入 `item` / `physical_item` 概化层次的推荐方案。
:::

::::

**来源**　社区解答（`dsc-answers`）
