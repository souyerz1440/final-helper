---
title: 习题 11.3　判别规则、先验代价与误判率
short_title: 11.3 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

证明结论 11.1.

提示：将式(11-1)和式(11-2)中所给的 $P(2|1)$ 和 $P(1|2)$ 的积分表达式代入式(11-5)，得到

$$
\mathrm{ECM} = c (2 \mid 1) p _ {1} \int_ {R _ {2}} f _ {1} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x} + c (1 \mid 2) p _ {2} \int_ {R _ {1}} f _ {2} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x}
$$

注意 $\Omega = R_{1} \cup R_{2}$ , 故总概率

$$
1 = \int_ {\Omega} f _ {1} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x} = \int_ {R _ {1}} f _ {1} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x} + \int_ {R _ {2}} f _ {1} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x}
$$

可以将ECM写成

$$
\mathrm{ECM} = c (2 \mid 1) p _ {1} \left[ 1 - \int_ {R _ {1}} f _ {1} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x} \right] + c (1 \mid 2) p _ {2} \int_ {R _ {1}} f _ {2} (\boldsymbol {x}) \mathrm{d} \boldsymbol {x}
$$

由于积分的可加性，有

$$
\mathrm{ECM} = \int_ {R _ {1}} [ c (1 \mid 2) p _ {2} f _ {2} (\boldsymbol {x}) - c (2 \mid 1) p _ {1} f _ {1} (\boldsymbol {x}) ] \mathrm{d} \boldsymbol {x} + c (2 \mid 1) p _ {1}
$$

现在， $p_{1}, p_{2}, c(1|2)$ 和 $c(2|1)$ 皆为非负。此外， $f_{1}(x)$ 和 $f_{2}(x)$ 对所有 x 均非负，且在 ECM 中只有这两个量依赖于 x。这样，若 $R_{1}$ 中只包含满足条件

$$
[ c (1 \mid 2) p _ {2} f _ {2} (\boldsymbol {x}) - c (2 \mid 1) p _ {1} f _ {1} (\boldsymbol {x}) ] \leqslant 0
$$

的 x 而不包含使此量大于零的 x，则 ECM 达到最小.

### 本题所用公式

**教材式（11-1）**

$$
P(2\mid1)=P(X\in R_2\mid\pi_1)=\int_{R_2}f_1(x)\,dx
$$

**教材式（11-2）**

$$
P(1\mid2)=P(X\in R_1\mid\pi_2)=\int_{R_1}f_2(x)\,dx
$$

**教材式（11-5）**

$$
\mathrm{ECM}=c(2\mid1)p_1P(2\mid1)+c(1\mid2)p_2P(1\mid2)
$$

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

需要证明，使期望误判代价最小的区域为 $R_{1}$ 和 $R_{2}$。

这些区域由满足下列不等式的 $x$ 确定。

$$
R _ {1}: \frac {f _ {1} (\pmb {x})}{f _ {2} (\pmb {x})} \geq \left(\frac {c (1 | 2)}{c (2 | 1)}\right) \left(\frac {p _ {2}}{p _ {1}}\right)
$$

$$
R _ {2}: \frac {f _ {1} (\boldsymbol {x})}{f _ {2} (\boldsymbol {x})} <   \left(\frac {c (1 | 2)}{c (2 | 1)}\right) \left(\frac {p _ {2}}{p _ {1}}\right)
$$

把 $P(2|1)$ 和 $P(1|2)$ 的表达式代入（11-5），得

$$
\mathrm{ECM} = c (2 | 1) p _ {1} \int_ {R _ {2}} f _ {1} (\boldsymbol {x}) d \boldsymbol {x} + c (1 | 2) p _ {2} \int_ {R _ {1}} f _ {2} (\boldsymbol {x}) d \boldsymbol {x}
$$

由于 $\Omega = R_{1} \cup R_{2}$，

$$
1 = \int_ {R _ {1}} f _ {1} (\pmb {x}) d \pmb {x} + \int_ {R _ {2}} f _ {1} (\pmb {x}) d \pmb {x}
$$

从而

$$
\mathrm{ECM} = c (2 | 1) p _ {1} \left[ 1 - \int_ {R _ {1}} f _ {1} (\pmb {x}) d \pmb {x} \right] + c (1 | 2) p _ {2} \int_ {R _ {1}} f _ {2} (\pmb {x}) d \pmb {x}
$$

两个积分在同一区域上，可合并为

$$
\mathrm{ECM} = \int_ {R _ {1}} [ c (1 \mid 2) p _ {2} f _ {2} (\boldsymbol {x}) - c (2 \mid 1) p _ {1} f _ {1} (\boldsymbol {x}) ] \,\mathrm{d} \boldsymbol {x} + c (2 \mid 1) p _ {1}
$$

取括号内表达式不大于零的点构成 $R_{1}$ 可使代价最小，因此按下式选择 $R_{1}$。

$$
c (2 | 1) p _ {1} f _ {1} (\boldsymbol {x}) \geq c (1 | 2) p _ {2} f _ {2} (\boldsymbol {x})
$$

$$
\frac {f _ {1} (\pmb {x})}{f _ {2} (\pmb {x})} \geq \left(\frac {c (1 | 2)}{c (2 | 1)}\right) \left(\frac {p _ {2}}{p _ {1}}\right)
$$

**来源**　中文教材 PDF 第 517 页 · 英文教材 PDF 第 655 页 · 英文解答 PDF 第 287 页
