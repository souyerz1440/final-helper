---
title: 习题 9.4　因子载荷、共同度与因子得分
short_title: 9.4 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

已知练习 9.1 中的 $\rho$ 和 $\Psi$ 及 $m=1$ 的因子模型，计算缩减相关系数矩阵 $\tilde{\rho}=\rho-\Psi$ 及载荷矩阵 $L$ 的主因子解。这些结果是否与练习 9.1 相一致？应该一致吗？

关联题与数据　[习题 9.1](../chapter-09/exercise-9-1.md)

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

$$
\tilde{\boldsymbol{\rho}} = \boldsymbol{\rho} - \boldsymbol{\Psi} = \boldsymbol{L}\boldsymbol{L}' = \begin{bmatrix} 0.81 & 0.63 & 0.45 \\ 0.63 & 0.49 & 0.35 \\ 0.45 & 0.35 & 0.25 \end{bmatrix}
$$

$\tilde{\boldsymbol{\rho}}$ 的非零特征值为 $\lambda_1 = 0.81 + 0.49 + 0.25 = 1.55$（其余两个特征值为 $0$），对应的单位特征向量为 $\boldsymbol{e}_1 = [0.7229,\; 0.5623,\; 0.4016]'$，故主因子解为

$$
\boldsymbol{L} = \sqrt{\lambda_{1}}\boldsymbol{e}_{1} = \sqrt{1.55} \begin{bmatrix} 0.7229 \\ 0.5623 \\ 0.4016 \end{bmatrix} = \begin{bmatrix} 0.9 \\ 0.7 \\ 0.5 \end{bmatrix}
$$

结果与习题 9.1 完全一致，而且应该一致：因为题中给定的 $\boldsymbol{\Psi}$ 是精确的特殊方差矩阵，使得缩减相关矩阵 $\tilde{\boldsymbol{\rho}} = \boldsymbol{\rho} - \boldsymbol{\Psi} = \boldsymbol{L}\boldsymbol{L}'$ 恰好为秩 $1$ 矩阵，一个公共因子即可完全重构 $\tilde{\boldsymbol{\rho}}$。

**来源**　中文教材 PDF 第 424 页 · 英文教材 PDF 第 535 页 · 英文解答 PDF 第 206 页
