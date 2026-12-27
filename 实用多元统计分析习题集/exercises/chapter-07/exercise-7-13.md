---
title: 习题 7.13　最小二乘、多元回归与诊断
short_title: 7.13 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

例5.5中大学生考试成绩的样本均值和样本协方差阵为

$$
\bar{\mathbf{z}} = \begin{bmatrix} \bar{z}_1 \\ \bar{z}_2 \\ \bar{z}_3 \end{bmatrix} = \begin{bmatrix} 527.74 \\ 54.69 \\ 25.13 \end{bmatrix}, \quad \mathbf{S} = \begin{bmatrix} 5691.34 & 600.51 & 217.25 \\ 600.51 & 126.05 & 23.37 \\ 217.25 & 23.37 & 23.11 \end{bmatrix}
$$

假定存在联合正态性.

(a) 对于由 $Z_{2}$ 和 $Z_{3}$ 预测 $Z_{1}$ 的参数, 求其极大似然估计值.

(b) 计算估计的多重相关系数 $R_{Z_1(Z_2, Z_3)}$ .

(c) 计算估计的偏相关系数 $r_{Z_1 Z_2 \cdot Z_3}$ .

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

**（a）** 令 $\mathbf{z}_{(2)} = (Z_2, Z_3)'$，将样本协方差矩阵分块为 $\mathbf{S}_{22} = \begin{bmatrix} 126.05 & 23.37 \\ 23.37 & 23.11 \end{bmatrix}$，$\mathbf{s}_{21} = \begin{bmatrix} 600.51 \\ 217.25 \end{bmatrix}$。在联合正态假设下，回归系数向量的极大似然估计为

$$
\hat{\boldsymbol{\beta}} = \mathbf{S}_{22}^{-1}\mathbf{s}_{21} = \begin{bmatrix} 126.05 & 23.37 \\ 23.37 & 23.11 \end{bmatrix}^{-1}\begin{bmatrix} 600.51 \\ 217.25 \end{bmatrix} = \begin{bmatrix} 3.718 \\ 5.641 \end{bmatrix},
$$

截距的极大似然估计为

$$
\hat{\beta}_0 = \bar{z}_1 - \hat{\boldsymbol{\beta}}'\bar{\mathbf{z}}_{(2)} = 527.74 - 3.7183(54.69) - 5.6406(25.13) = 182.64.
$$

预测方程为 $\hat{Z}_1 = 182.64 + 3.718 Z_2 + 5.641 Z_3$。条件方差（预测误差方差）的无偏分母形式为 $s_{Z_1 Z_1} - \mathbf{s}_{21}'\mathbf{S}_{22}^{-1}\mathbf{s}_{21} = 5691.34 - 3458.28 = 2233.06$（极大似然估计 $\hat{\sigma}_{11 \cdot 23} = \frac{n-1}{n}(2233.06)$，例 5.5 中 $n=87$ 时约为 $2207.39$）。

**（b）** 估计的多重相关系数为

$$
R_{Z_1(Z_2, Z_3)} = \sqrt{\frac{\mathbf{s}_{21}'\mathbf{S}_{22}^{-1}\mathbf{s}_{21}}{s_{Z_1 Z_1}}} = \sqrt{\frac{3458.28}{5691.34}} = 0.780.
$$

**（c）** 将 $\mathbf{Z} = \begin{bmatrix} \mathbf{Z}_{(1)} \\ Z_3 \end{bmatrix}$（其中 $\mathbf{Z}_{(1)} = (Z_1, Z_2)'$）分块，从而

$$
\mathbf{S} = \left[\begin{array}{cc|c} 5691.34 & 600.51 & 217.25 \\ 600.51 & 126.05 & 23.37 \\ \hline 217.25 & 23.37 & 23.11 \end{array}\right] = \left[\begin{array}{c|c} \mathbf{S}_{(1)(1)} & \mathbf{s}_{(1)3} \\ \hline \mathbf{s}_{(1)3}' & s_{33} \end{array}\right].
$$

控制 $Z_3$ 后的残差样本协方差矩阵为

$$
\mathbf{S}_{(1)(1)} - \mathbf{s}_{(1)3} s_{33}^{-1} \mathbf{s}_{(1)3}' = \begin{bmatrix} 3649.04 & 380.82 \\ 380.82 & 102.42 \end{bmatrix}.
$$

因此估计的偏相关系数为

$$
r_{Z_1 Z_2 \cdot Z_3} = \frac{380.82}{\sqrt{3649.04}\sqrt{102.42}} = 0.623.
$$

**来源**　中文教材 PDF 第 340 页 · 英文教材 PDF 第 428 页 · 英文解答 PDF 第 146 页
