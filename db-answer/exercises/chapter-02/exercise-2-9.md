---
title: 习题 2.9　关系代数除法运算及基本运算等价改写
short_title: 2.9 关系代数除法运算及基本运算等价改写
---

[第 2 章题目目录](../chapter-02.md)

## 题目

关系代数中的**除法运算（division operator）**“$\div$”定义如下：设 $r(R)$ 和 $s(S)$ 为两个关系，且 $S \subseteq R$（即模式 $S$ 中的每个属性都在模式 $R$ 中）。给定一个元组 $t$，令 $t[S]$ 表示元组 $t$ 在属性集 $S$ 上的投影。那么 $r \div s$ 是模式 $R - S$（包含模式 $R$ 中所有不属于模式 $S$ 的属性）上的一个关系。一个元组 $t$ 属于 $r \div s$ 当且仅当同时满足以下两个条件：

- $t \in \Pi_{R-S}(r)$；
- 对 $s$ 中的每一个元组 $t_s$，在 $r$ 中都存在一个元组 $t_r$，同时满足：

  a. $t_r[S] = t_s[S]$；

  b. $t_r[R - S] = t$。

根据上述定义：

a. 使用除法运算符写出一个关系代数表达式，查找选修了所有 `"Comp. Sci."` 系课程的学生的 `ID`。（提示：在进行除法前，先将 `takes` 投影到 `ID` 和 `course_id`，并用选择表达式生成所有 `"Comp. Sci."` 系 `course_id` 的集合。）

b. 说明如何在**不使用除法运算符**的情况下用关系代数写出上述查询。（通过这样做，你也就证明了如何用其他基本关系代数运算来定义除法运算。）

::::{dropdown} 查看参考答案与解析

### a. 使用除法运算的关系代数表达式

$$\Pi_{\text{ID}, \text{course\_id}}(\text{takes}) \div \Pi_{\text{course\_id}}(\sigma_{\text{dept\_name}=\text{'Comp. Sci.'}}(\text{course}))$$

其中被除关系的模式为 $R = (\text{ID}, \text{course\_id})$，除关系的模式为 $S = (\text{course\_id})$，故除法结果的模式天然为 $R - S = (\text{ID})$。

### b. 不使用除法运算的等价表达式与一般证明

针对本题查询，令：

$$r \leftarrow \Pi_{\text{ID}, \text{course\_id}}(\text{takes})$$

$$s \leftarrow \Pi_{\text{course\_id}}(\sigma_{\text{dept\_name}=\text{'Comp. Sci.'}}(\text{course}))$$

则查询可表示为：

$$\Pi_{\text{ID}}(r) - \Pi_{\text{ID}}((\Pi_{\text{ID}}(r) \times s) - r)$$

（注：$\Pi_{\text{ID}}(r)$ 与 $\Pi_{\text{ID}}(\text{takes})$ 等价。）

**一般情况推导**：
对于任意满足 $S \subseteq R$ 的关系 $r(R)$ 和 $s(S)$，除法运算可用基本关系代数运算定义为：

$$r \div s = \Pi_{R-S}(r) - \Pi_{R-S}((\Pi_{R-S}(r) \times s) - \Pi_{R-S, S}(r))$$

**正确性说明**：
1. 被减数 $\Pi_{R-S}(r)$ 给出了所有满足除法定义第一个条件的候选元组 $t$。
2. 考虑笛卡尔积 $\Pi_{R-S}(r) \times s$，它将 $\Pi_{R-S}(r)$ 中的每个元组与 $s$ 中的每个元组做全配对，其模式为 $(R-S, S)$；而 $\Pi_{R-S, S}(r)$ 只是对 $r$ 的属性顺序进行了重排以便做集合差。
3. 差集 $(\Pi_{R-S}(r) \times s) - \Pi_{R-S, S}(r)$ 找出了所有“本应存在、但实际未在 $r$ 中出现”的配对。
4. 对其投影得到 $\Pi_{R-S}((\Pi_{R-S}(r) \times s) - \Pi_{R-S, S}(r))$，其中每个元组 $t_j$ 都至少缺少与 $s$ 中某个元组 $t_s$ 的组合，即**不满足**除法定义的第二个条件（对应本题中“至少漏选了一门 Comp. Sci. 课程的学生”）。
5. 最后用 $\Pi_{R-S}(r)$ 减去这些不合格元组，剩下的恰好就是 $r \div s$。

:::{note} 答案复核与订正
1. 第 7 版官方解答（`2.pdf`）与 `dsc-answers` 中将系名写为 `'Comp. Sci'`，遗漏了末尾的英文句点；按教材大学数据库模式应为 `'Comp. Sci.'`。
2. `2.pdf` 在 (a) 小题结果外层多套了一层 $\Pi_{\text{ID}}(\dots)$，由于 $R - S = (\text{ID})$ 已经只含 `ID` 一列，外层投影是冗余的，此处已简化。
:::

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
