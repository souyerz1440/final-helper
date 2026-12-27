---
title: 习题 9.3　因子载荷、共同度与因子得分
short_title: 9.3 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

练习 9.1 中的相关系数矩阵 $\rho$ 的特征值和特征向量为

$$
\lambda_{1} = 1.96, \quad e_{1}' = [0.625,\; 0.593,\; 0.507]
$$

$$
\lambda_{2} = 0.68, \quad e_{2}' = [-0.219,\; -0.491,\; 0.843]
$$

$$
\lambda_{3} = 0.36, \quad e_{3}' = [0.749,\; -0.638,\; -0.177]
$$

（a）假设 $m = 1$ 的因子模型，利用主成分解法计算载荷矩阵 $\pmb{L}$ 及特别方差矩阵 $\Psi$ .同练习9.1的结果作比较.

(b) 用第一公共因子解释的总体总方差的比例是多少？

关联题与数据　[习题 9.1](../chapter-09/exercise-9-1.md)

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

**（a）** 取 $m = 1$，主成分法得到的载荷向量为（用精确特征值 $\lambda_1 \approx 1.9633$ 计算，若用题面四舍五入后的 $\lambda_1 = 1.96$ 则为 $[0.875, 0.830, 0.710]'$）：

$$
\widetilde{\boldsymbol{L}} = \sqrt{\lambda_{1}}\boldsymbol{e}_{1} = \sqrt{1.9633} \begin{bmatrix} 0.625 \\ 0.593 \\ 0.507 \end{bmatrix} \approx \begin{bmatrix} 0.876 \\ 0.831 \\ 0.711 \end{bmatrix}
$$

相应的特殊方差矩阵为 $\widetilde{\psi}_i = 1 - \tilde{\ell}_{i1}^2$：

$$
\widetilde{\boldsymbol{\Psi}} = \operatorname{diag}(1 - 0.876^2,\; 1 - 0.831^2,\; 1 - 0.711^2) \approx \operatorname{diag}(0.233,\; 0.309,\; 0.494)
$$

（若按 $\lambda_1 = 1.96$ 计算，则 $\widetilde{\boldsymbol{\Psi}} \approx \operatorname{diag}(0.234, 0.311, 0.496)$。）

与习题 9.1 的真实模型（$\boldsymbol{L} = [0.9, 0.7, 0.5]'$，$\boldsymbol{\Psi} = \operatorname{diag}(0.19, 0.51, 0.75)$）相比，主成分解在变量 $Z_2$ 和 $Z_3$ 上给出的因子载荷更大、特殊方差更小，而在 $Z_1$ 上载荷略小、特殊方差略大，未能精确还原原单因子结构。

**（b）** 第一公共因子解释的总体总方差比例为

$$
\frac{\lambda_{1}}{p} = \frac{1.96}{3} \approx 0.653 \quad (\text{精确值 } \frac{1.9633}{3} \approx 0.654)
$$

**来源**　中文教材 PDF 第 424 页 · 英文教材 PDF 第 535 页 · 英文解答 PDF 第 206 页
