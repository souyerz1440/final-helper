---
title: 习题 13.13　数据字典 Index_metadata 的规范化与性能权衡
short_title: 13.13 数据字典 Index_metadata 的规范化与性能权衡
---

[第 13 章题目目录](../chapter-13.md)

## 题目

教材第 13.7 节数据字典中的 `Index_metadata(index_name, relation_name, index_type, index_attributes)` 关系是非规范化的（因为 `index_attributes` 存储的是一个属性列表）。请给出 `Index_metadata` 关系的规范化版本，并解释为什么在实际数据库系统中使用规范化版本会导致更差的性能。

::::{dropdown} 查看参考答案与解析

### 1. 规范化版本（BCNF）

原关系中 `index_attributes` 是多值/有序列表属性，违反了第一范式（1NF）。由于复合索引（composite index）中属性的**排列顺序**至关重要（例如 `(A, B)` 与 `(B, A)` 是不同的索引），规范化时应将索引属性拆分到独立的关系中，并记录每个属性在索引键中的位置 `position`：

- `Index_metadata(`<u>`index_name`</u>`, relation_name, index_type)`
  - 外码：`relation_name` 参照 `Relation_metadata(relation_name)`。
- `Index_attributes(`<u>`index_name`</u>`, `<u>`position`</u>`, attribute_name)`（或者将 `(index_name, attribute_name)` 作为候选码）
  - 外码：`index_name` 参照 `Index_metadata(index_name)`。

> 注：如果不同关系允许存在同名的索引，则可将 `Index_metadata` 的主码设为 `(relation_name, index_name)`，将 `Index_attributes` 的模式设为 `Index_attributes(`<u>`relation_name`</u>`, `<u>`index_name`</u>`, `<u>`position`</u>`, attribute_name)`，此时 `(relation_name, attribute_name)` 还可直接作为外码参照 `Attribute_metadata(relation_name, attribute_name)`。上述两种设计均满足 **BCNF**。

社区解答中给出的一种拆分示意如下（将 `relation_name` 放到了 `Index_Attributes` 中以便直接建立复合外码，但未包含 `position`）：

![](../assets/ch13/Index_metadata.png)

### 2. 为什么规范化版本会导致性能下降

数据字典（系统目录）是查询编译与优化过程中访问极其频繁的热点元数据。采用规范化版本后：

1. **每次查询索引定义都需要执行连接（Join）**：每当查询优化器需要查看某个索引包含哪些属性及其顺序时，都必须将 `Index_metadata` 与 `Index_attributes` 进行连接，并按 `position` 排序，增加了查询编译阶段的 CPU 与内存开销。
2. **额外的块读取（I/O）**：同一个索引的元数据被分散存储在两张表的不同记录（乃至不同磁盘块）中，破坏了数据局部性，在缓存未命中时会引发更多的磁盘 I/O。

相比之下，非规范化形式将单个索引的全部信息集中存放在一条记录中，读取一次即可获取全部索引属性列表；而且索引元数据修改频率极低，因此在数据字典中为了性能而适度反规范化是合理且常见的工程权衡。

:::{note} 答案复核与订正
社区解答 `dsc-answers` 存在三处需要指正的细节：
1. 其图示拆分 `Index_Attributes(index_name, relation_name, attribute_name)` 遗漏了表示复合索引字段顺序的 `position` 属性。
2. 若 `index_name` 全局唯一，将 `relation_name` 移入 `Index_Attributes` 会导致 `Index_Attributes` 存在非超码决定的函数依赖 $\text{index\_name} \to \text{relation\_name}$，反而不满足 BCNF；正确的做法是将 `relation_name` 保留在 `Index_metadata` 中（或将 `(relation_name, index_name)` 联合作为主码），即可自然满足 BCNF。
3. 原文将函数依赖符号误写为了多值依赖符号 $\twoheadrightarrow$（应为 $\to$）。
:::

::::

**来源**　社区解答（`dsc-answers`）
