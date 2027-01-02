---
title: 习题 4.2　二元正态密度与 50% 概率等高线椭圆
short_title: 4.2 二元正态密度与 50% 概率等高线椭圆
---

[第 4 章题目目录](../chapter-04.md)

## 题目

设一个二元正态总体有 $\mu_{1}=0,\mu_{2}=2,\sigma_{11}=2,\sigma_{22}=1$ 和 $\rho_{12}=0.5$ .

(a) 写出二元正态密度.

(b) 把广义平方距离的表达式 $(x-\mu)^{\prime}\Sigma^{-1}(x-\mu)$ 写成 $x_{1}$ 和 $x_{2}$ 的函数.

(c) 确定含 50% 概率的常密度轮廓线(并画出草图).

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）构造二元正态密度

非对角协方差由 $\sigma_{12}=\rho_{12}\sqrt{\sigma_{11}\sigma_{22}}$ 恢复。这里 $\mu=(0, 2)^{\mathsf T}$、$\Sigma=\begin{bmatrix}2&1/\sqrt2\\1/\sqrt2&1\end{bmatrix}$，行列式 $|\Sigma|=3/2$。因此 $f(x)=(2\pi\sqrt{3/2})^{-1}\exp[-Q(x)/2]$。

### （b）展开平方统计距离

二阶逆矩阵给出 $\Sigma^{-1}=\frac{2}{3}\begin{bmatrix}1&-1/\sqrt2\\-1/\sqrt2&2\end{bmatrix}$。将 $x-\mu$ 代入二次型，两项非对角交叉乘积相同，得到
$$
Q(x)=\frac23\left[x_1^2-\sqrt2\,x_1(x_2-2)+2(x_2-2)^2\right].
$$

### （c）包含一半概率的轮廓

在二元正态模型下，$Q(X)\sim\chi^2_2$。其 50% 分位数为 $2\ln 2\approx1.3863$，故所求轮廓为 $Q(x)=2\ln 2$，内部包含 50% 的概率。中心是 $(0,2)$。协方差矩阵特征值为 $(3\pm\sqrt3)/2$，两个半轴长为 $\sqrt{(2\ln2)\lambda_i}$。

![二元正态模型的 50% 等密度椭圆与主轴](../assets/figures/plot-4-2-normal-half-ellipse.png)

::::

**来源**　中文教材 PDF 第 165 页 · 英文教材 PDF 第 205 页 · 英文解答 PDF 第 54 页
