---
title: 习题 11.10　判别规则、先验代价与误判率
short_title: 11.10 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

设 $n_1 = 11$ 个和 $n_2 = 12$ 个观测值分别取自两个随机变量 $X_1$ 和 $X_2$ . 假定这两个变量服从二元正态分布，且有相同的协方差矩阵，但均值向量 $\mu_1, \mu_2$ 可能有差别. 样本均值向量和联合协方差矩阵为

$$
\overline {{{x}}} _ {1} = \left[ \begin{array}{l} - 1 \\ - 1 \end{array} \right]; \quad \overline {{{x}}} _ {2} = \left[ \begin{array}{l} 2 \\ 1 \end{array} \right]
$$

$$
\mathbf {S} _ {\mathrm{p}} = \left[ \begin{array}{c c} 7. 3 & - 1. 1 \\ - 1. 1 & 4. 8 \end{array} \right]
$$

(a) 用霍特林二样本 $T^{2}$ 统计量检验总体均值向量是否有显著差别. 取 $\alpha=0.10$ .

(b) 构造费希尔(样本)线性判别函数[见式(11-19)和式(11-25)].

(c) 将观测值 $x_{0}^{\prime}=[0\quad1]$ 分配到总体 $\pi_{1}$ 或 $\pi_{2}$ . 假定有等代价和等先验概率.

### 本题所用公式

**教材式（11-19）**

$$
\hat y=\hat a^\top x=(\bar x_1-\bar x_2)^\top S_{\mathrm{pooled}}^{-1}x
$$

**教材式（11-25）**

$$
\hat a^\top x\ge\hat m,\qquad \hat m=\tfrac12(\bar x_1-\bar x_2)^\top S_{\mathrm{pooled}}^{-1}(\bar x_1+\bar x_2)
$$

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

**（a）** 两样本 Hotelling $T^2$ 统计量为

$$
\begin{aligned}
T^2 &= (\bar{\boldsymbol{x}}_1 - \bar{\boldsymbol{x}}_2)' \left[\left(\frac{1}{n_1} + \frac{1}{n_2}\right)\boldsymbol{S}_{\text{合并}}\right]^{-1} (\bar{\boldsymbol{x}}_1 - \bar{\boldsymbol{x}}_2) \\
&= [-3 \quad -2] \left[\left(\frac{1}{11} + \frac{1}{12}\right)\begin{bmatrix} 7.3 & -1.1 \\ -1.1 & 4.8 \end{bmatrix}\right]^{-1} \begin{bmatrix} -3 \\ -2 \end{bmatrix} = 14.52
\end{aligned}
$$

在 $H_0: \boldsymbol{\mu}_1 = \boldsymbol{\mu}_2$ 下，

$$
T^2 \sim \frac{(n_1 + n_2 - 2)p}{n_1 + n_2 - p - 1} F_{p, \, n_1 + n_2 - p - 1}
$$

由于 $T^2 = 14.52 \ge \frac{(11 + 12 - 2)\times 2}{11 + 12 - 2 - 1} F_{2,20}(0.10) = 5.44$，在 $\alpha = 0.10$ 水平拒绝 $H_0: \boldsymbol{\mu}_1 = \boldsymbol{\mu}_2$。

**（b）** Fisher 线性判别函数为

$$
\hat{y}_0 = \hat{\boldsymbol{a}}'\boldsymbol{x}_0 = -0.49x_1 - 0.53x_2
$$

**（c）** 本题 $\hat{m} = -0.25$。若 $-0.49x_1 - 0.53x_2 + 0.25 \ge 0$，则将 $\boldsymbol{x}_0$ 判为 $\pi_1$；否则将 $\boldsymbol{x}_0$ 判为 $\pi_2$。

对 $\boldsymbol{x}_0' = [0 \quad 1]$，得到 $\hat{y}_0 = -0.53(1) = -0.53$、$\hat{y}_0 - \hat{m} = -0.28 < 0$，故将 $\boldsymbol{x}_0$ 判为 $\pi_2$。

**来源**　中文教材 PDF 第 518 页 · 英文教材 PDF 第 657 页 · 英文解答 PDF 第 293 页
