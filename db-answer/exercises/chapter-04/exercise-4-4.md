---
title: 习题 4.4　自然左外连接的非结合性
short_title: 4.4 自然左外连接的非结合性
---

[第 4 章题目目录](../chapter-04.md)

## 题目

假设有三个关系 $r(A, B)$、$s(B, C)$ 和 $t(B, D)$，其中所有属性均声明为 `NOT NULL`。

a. 给出关系 $r$、$s$ 和 $t$ 的实例，使得在表达式
```sql
(r NATURAL LEFT OUTER JOIN s) NATURAL LEFT OUTER JOIN t
```
的结果中，属性 $C$ 取空值（`NULL`），而属性 $D$ 取非空值。

b. 是否存在 $r$、$s$ 和 $t$ 的实例，使得表达式
```sql
r NATURAL LEFT OUTER JOIN (s NATURAL LEFT OUTER JOIN t)
```
的结果中属性 $C$ 为 `NULL` 而属性 $D$ 为非空值？请解释为什么或为什么不。

::::{dropdown} 查看参考答案与解析

### (a) 构造实例

令关系实例为（其中 $b_1 \neq b$）：
- $r = \{(a, b)\}$
- $s = \{(b_1, c_1)\}$
- $t = \{(b, d)\}$

计算过程如下：
1. 先计算 `r NATURAL LEFT OUTER JOIN s`：由于 $b \neq b_1$，元组 $(a, b)$ 在 $s$ 中没有匹配项，得到 $\{(a, b, \text{null})\}$。
2. 再与 $t = \{(b, d)\}$ 做自然左外连接：公共属性为 $B$，且 $b = b$ 匹配成功，最终结果为：
   $$\{(a, b, \text{null}, d)\}$$
其中属性 $C$ 为 `NULL`，而属性 $D = d$ 非空。

### (b) 不存在这样的实例

**不存在**。

**证明**：在该表达式中，先计算 `s NATURAL LEFT OUTER JOIN t`。由于 $s$ 和 $t$ 中所有属性均声明为 `NOT NULL`，结果中的每一条元组都来自 $s$（可能与 $t$ 匹配，也可能未匹配），因此每条元组的 $B$ 和 $C$ 必定是非空的（只有 $D$ 可能为 `NULL`）。

随后再计算 $r$ 与上述中间结果的自然左外连接：
- 若 $r$ 中的元组在中间结果中**找到匹配项**，则对应的 $C$ 必定为**非空**；
- 若 $r$ 中的元组在中间结果中**没有匹配项**，则 $C$ 和 $D$ **同时**被填充为 `NULL`。

无论哪种情况，都不可能出现“$C$ 为 `NULL` 而 $D$ 非空”的元组。

**推论**：由 (a) 和 (b) 可知，**自然左外连接（`NATURAL LEFT OUTER JOIN`）不满足结合律**（not associative）。

:::{note} 答案复核与订正
原官方解答（`4.pdf`）与社区解答（`dsc-answers`）在 (a) 小题中误写为“The second expression would give $(a, b, \text{null}, d)$”（将当前表达式误称为“第二个表达式”）。实际上 (a) 小题的表达式结果才是 $(a, b, \text{null}, d)$，而 (b) 小题的表达式在该实例上得到的是 $(a, b, \text{null}, \text{null})$。上述解答已作修正。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
