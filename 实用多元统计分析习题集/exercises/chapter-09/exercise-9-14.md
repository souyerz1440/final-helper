---
title: 习题 9.14　因子载荷、共同度与因子得分
short_title: 9.14 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

极大似然因子载荷估计在式(9A-6)中由

$$
\hat{L} = \hat{\Psi}^{1/2} \hat{E} \hat{\Delta}^{1/2}
$$

给出. 对此选择验证

$$
\hat{L}' \hat{\Psi}^{-1} \hat{L} = \hat{\Delta}
$$

其中 $\hat{\Delta}=\tilde{\Lambda}-I$ 是对角阵.

### 本题所用公式

**教材式（9A-6）**

$$
\widehat L=\widehat\Psi^{1/2}\widehat E\widehat\Theta^{1/2}=\widehat\Psi^{1/2}\widehat E(\widehat\Delta-I)^{1/2}
$$

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

由于

$$
\hat{\Psi}^{1/2} \hat{\Psi}^{-1} \hat{\Psi}^{1/2} = I, \quad \hat{\Delta}^{1/2} \hat{\Delta}^{1/2} = \hat{\Delta} \quad \text{与} \quad \hat{E}' \hat{E} = I,
$$

$$
\hat{L}' \hat{\Psi}^{-1} \hat{L} = \hat{\Delta}^{1/2} \hat{E}' \hat{\Psi}^{1/2} \hat{\Psi}^{-1} \hat{\Psi}^{1/2} \hat{E} \hat{\Delta}^{1/2} = \hat{\Delta}^{1/2} \hat{E}' \hat{E} \hat{\Delta}^{1/2} = \hat{\Delta}^{1/2} \hat{\Delta}^{1/2} = \hat{\Delta}.
$$

**来源**　中文教材 PDF 第 426 页 · 英文教材 PDF 第 538 页 · 英文解答 PDF 第 212 页
