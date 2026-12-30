---
title: 习题 6.11　两个独立总体均值向量的比较
short_title: 6.11 两个独立总体均值向量的比较
---

[第 6 章题目目录](../chapter-06.md)

## 题目

考虑两个具有公共协方差矩阵的正态总体，我们可用两独立样本的融合协方差阵来估计它们的公共协方差阵，这一估计方法还得到似然估计法的支持。设 $L(\mu_1, \mu_2, \Sigma)$ 为来自两个正态总体 $N_p(\pmb{\mu}_{1}, \pmb{\Sigma})$ 和 $N_p(\pmb{\mu}_{2}, \pmb{\Sigma})$ 的样本容量分别为 $n_{1}$ 和 $n_{2}$ 的独立随机样本的似然函数，试证 $L(\pmb{\mu}_{1}, \pmb{\mu}_{2}, \pmb{\Sigma})$ 的最大值在 $\hat{\pmb{\mu}}_1 = \overline{x}_1, \hat{\pmb{\mu}}_2 = \overline{x}_2$ 及

$$
\hat {\Sigma} = \frac {1}{n _ {1} + n _ {2}} \left[ (n _ {1} - 1) S _ {1} + (n _ {2} - 1) S _ {2} \right] = \left(\frac {n _ {1} + n _ {2} - 2}{n _ {1} + n _ {2}}\right) S _ {0}
$$

时达到.

提示：利用式(4-16)和结论4.10.

### 本题所用公式

**教材式（4-16）**

$$
f(x)=(2\pi)^{-p/2}\det(\Sigma)^{-1/2}\exp[-(x-\mu)^\top\Sigma^{-1}(x-\mu)/2]
$$

**结论 4.10（极大化似然）**

设 $B\succ0$ 为 $p\times p$ 矩阵且 $b>0$。对 $\Sigma\succ0$，函数 $\det(\Sigma)^{-b}\exp[-\operatorname{tr}(\Sigma^{-1}B)/2]$ 在 $\Sigma=B/(2b)$ 处达到最大值。

## 答案与解析

::::{dropdown} 查看参考答案与解析

记 $N=n_1+n_2$、$W=(n_1-1)S_1+(n_2-1)S_2$。由两组独立，联合似然是两个多元正态样本似然的乘积。对每组把离均差分解为 $x_{ij}-\mu_i=(x_{ij}-\bar x_i)+(\bar x_i-\mu_i)$。交叉项之和为零，于是对数似然可写为

$$
\ell=\mathrm{const}-\frac N2\log\det\Sigma-\frac12\operatorname{tr}(\Sigma^{-1}W)-\frac12\sum_{i=1}^2n_i(\bar x_i-\mu_i)^\top\Sigma^{-1}(\bar x_i-\mu_i).
$$

固定正定 $\Sigma$，最后一项在 $\widehat\mu_i=\bar x_i$ 时达到最大值。将这两个估计代回，按结论 4.10 对 $\Sigma$ 极大化。当 $W$ 正定时，令 $B=W$、$b=N/2$，得到

$$
\widehat\Sigma=\frac WN=\frac{N-2}{N}S_0,\qquad S_0=\frac W{N-2}.
$$

$S_0$ 是无偏的合并协方差矩阵，极大似然估计的分母是 $N$。

::::

**来源**　中文教材 PDF 第 271 页 · 英文教材 PDF 第 344 页 · 英文解答 PDF 第 109 页
