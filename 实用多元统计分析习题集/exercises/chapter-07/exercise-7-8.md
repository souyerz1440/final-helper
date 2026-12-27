---
title: 习题 7.8　最小二乘、多元回归与诊断
short_title: 7.8 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

回顾“帽子阵”的定义为 $\mathbf{H}=\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'$ ，其对角元记为 $h_{jj}$ .

(a) 证明 H 为一个幂等阵[见结论 7.1 和式(7-6).]

（b）证明 $0 < h_{jj} < 1, j = 1, 2, \cdots, n$ ，且 $\sum_{j=1}^{n} h_{jj} = r + 1$ ，其中 r 为回归模型中自变量的个数（事实上， $(1/n) \leqslant h_{jj} < 1$ ）.

(c) 对一个自变量 $z$ 的简单线性回归模型, 验证杠杆率 $h_{jj}$ 的计算式为

$$
h_{jj} = \frac{1}{n} + \frac{(z_j - \bar{z})^{2}}{\sum_{i = 1}^{n} (z_i - \bar{z})^{2}}
$$

### 本题所用公式

**教材式（7-6）**

$$
(I-H)^2=I-H,\qquad H=Z(Z^\top Z)^{-1}Z^\top
$$

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

**（a）** 直接计算可得

$$
\mathbf{H}^{2} = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}' = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}' = \mathbf{H}.
$$

故 $\mathbf{H}$ 为幂等阵。

**（b）** $\mathbf{I} - \mathbf{H}$ 是对称幂等矩阵（正交投影阵），因而半正定。取 $n \times 1$ 维单位向量 $\mathbf{a}$，只在第 $j$ 个分量为 1，其余为 0。于是 $0 \leqslant \mathbf{a}'(\mathbf{I} - \mathbf{H})\mathbf{a} = 1 - h_{jj}$，即 $h_{jj} \leqslant 1$。另一方面 $(\mathbf{Z}'\mathbf{Z})^{-1}$ 正定，故 $h_{jj} = \mathbf{b}_j'(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{b}_j > 0$，其中 $\mathbf{b}_j'$ 是 $\mathbf{Z}$ 的第 $j$ 行（若模型含截距项，更有 $h_{jj} \geqslant 1/n$）。利用迹的循环性质，

$$
\sum_{j = 1}^{n} h_{jj} = \operatorname{tr}\left(\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\right) = \operatorname{tr}\left((\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Z}\right) = \operatorname{tr}(\mathbf{I}_{r + 1}) = r + 1.
$$

**（c）** 对简单线性回归，利用

$$
(\mathbf{Z}'\mathbf{Z})^{-1} = \frac{1}{n \sum_{i = 1}^{n} (z_i - \bar{z})^{2}} \begin{bmatrix} \sum_{i = 1}^{n} z_i^{2} & -\sum_{i = 1}^{n} z_i \\ -\sum_{i = 1}^{n} z_i & n \end{bmatrix},
$$

得到

$$
\begin{aligned}
h_{jj} &= \begin{bmatrix} 1 & z_j \end{bmatrix} (\mathbf{Z}'\mathbf{Z})^{-1} \begin{bmatrix} 1 \\ z_j \end{bmatrix} \\
&= \frac{1}{n \sum_{i = 1}^{n} (z_i - \bar{z})^{2}} \left(\sum_{i = 1}^{n} z_i^{2} - 2 z_j \sum_{i = 1}^{n} z_i + n z_j^{2}\right) \\
&= \frac{1}{n \sum_{i = 1}^{n} (z_i - \bar{z})^{2}} \left[\sum_{i = 1}^{n} (z_i - \bar{z})^{2} + n(z_j - \bar{z})^{2}\right] = \frac{1}{n} + \frac{(z_j - \bar{z})^{2}}{\sum_{i = 1}^{n} (z_i - \bar{z})^{2}}.
\end{aligned}
$$

**来源**　中文教材 PDF 第 339 页 · 英文教材 PDF 第 426 页 · 英文解答 PDF 第 142 页
