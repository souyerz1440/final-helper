---
title: 习题 11.4　不等先验概率与不等错分代价的贝叶斯判别规则
short_title: 11.4 不等先验概率与不等错分代价的贝叶斯判别规则
---

[第 11 章题目目录](../chapter-11.md)

## 题目

一名研究人员想确定一种在两个多元总体之间进行判别的方法。他能获得足够多的数据来估计分别与总体 $\pi_1$ 和 $\pi_2$ 相联系的密度函数 $f_1(x)$ 和 $f_2(x)$ 。设 $c(2|1) = 50$ （这是将 $\pi_1$ 中的观测值指定到 $\pi_2$ 中的代价）及 $c(1|2) = 100$ 。

此外，已知大约有 $20\%$ 的可能项目（可以记录它们的 $\pmb{x}$ 测量值）属于 $\pi_2$

(a) 给出将一个新的观测值分入两个总体之一的最小 ECM 法则(一般形式).

(b) 对一个新项目记录的测量值产生密度函数值 $f_{1}(x)=0.3$ 和 $f_{2}(x)=0.5$ . 根据以上信息, 将此新项目分到 $\pi_{1}$ 或 $\pi_{2}$ .

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 最小期望误判代价规则如下。满足下式时，将观测 $\boldsymbol{x}$ 判入 $\pi_1$：

$$
\frac{f_1(\boldsymbol{x})}{f_2(\boldsymbol{x})} \ge \left(\frac{c(1\mid 2)}{c(2\mid 1)}\right)\left(\frac{p_2}{p_1}\right) = \left(\frac{100}{50}\right)\left(\frac{0.2}{0.8}\right) = 0.5
$$

满足另一条件时，将 $\boldsymbol{x}$ 判入 $\pi_2$：

$$
\frac{f_1(\boldsymbol{x})}{f_2(\boldsymbol{x})} < \left(\frac{c(1\mid 2)}{c(2\mid 1)}\right)\left(\frac{p_2}{p_1}\right) = \left(\frac{100}{50}\right)\left(\frac{0.2}{0.8}\right) = 0.5
$$

**（b）** 由 $f_1(\boldsymbol{x}) = 0.3$ 和 $f_2(\boldsymbol{x}) = 0.5$，得

$$
\frac{f_1(\boldsymbol{x})}{f_2(\boldsymbol{x})} = 0.6 \ge 0.5
$$

因此将 $\boldsymbol{x}$ 判入 $\pi_1$。

::::

**来源**　中文教材 PDF 第 517 页 · 英文教材 PDF 第 656 页 · 英文解答 PDF 第 289 页
