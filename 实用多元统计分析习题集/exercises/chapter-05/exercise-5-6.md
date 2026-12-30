---
title: 习题 5.6　三个事件的 Bonferroni 不等式
short_title: 5.6 三个事件的 Bonferroni 不等式
---

[第 5 章题目目录](../chapter-05.md)

## 题目

对 $m = 3$ 验证庞弗罗尼不等式(5-28). 提示：考虑三个事件 $C_1, C_2$ 与 $C_3$ 的韦恩图也许有帮助.

### 本题所用公式

**教材式（5-28）**

$$
P\left(\bigcap_{i=1}^m C_i\right)\ge 1-\sum_{i=1}^m P(C_i^c)=1-\sum_{i=1}^m\alpha_i
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

设 $C_{1},C_{2},C_{3}$ 为要同时成立的事件。由 De Morgan 律和并集上界，$P(C_{1}\cap C_{2}\cap C_{3})=1-P(C_{1}^{c}\cup C_{2}^{c}\cup C_{3}^{c})\geq 1-\sum_{i=1}^3 P(C_i^c)$。如果每个不覆盖事件的概率均$\leq \alpha /3$，则联合覆盖率至少为 $1-\alpha $。

::::

**来源**　中文教材 PDF 第 211 页 · 英文教材 PDF 第 266 页
