---
title: 习题 5.8　最大化单变量 t² 统计量的线性组合方向
short_title: 5.8 最大化单变量 t² 统计量的线性组合方向
---

[第 5 章题目目录](../chapter-05.md)

## 题目

从式(5-23)我们知道， $T^{2}$ 等于由线性组合 $a^{\prime}x_{j}$ 构造的一元t值平方中的最大者，此处 $a=S^{-1}(\bar{x}-\mu_{0})$ . 利用例5.3中的结论及练习5.5中的 $H_{0}$ ，对变换后的微波炉辐射数据计算a值. 验证：由此a值计算出的 $t^{2}$ 值等于练习5.5中的 $T^{2}$ 值.

关联题与数据　[习题 5.5](../chapter-05/exercise-5-5.md)

### 本题所用公式

**教材式（5-23）**

$$
\max_{a\ne0}\frac{n[a^\top(\bar x-\mu)]^2}{a^\top Sa}=T^2
$$

### 题面引用的数据

**例 5.3 · 微波炉辐射的四次方根**

样本量 $n=42$。$x_1$ 和 $x_2$ 分别为炉门关闭和开启时所测辐射的四次方根。教材给出

$$
\bar x=\begin{bmatrix}0.564\\0.603\end{bmatrix},\quad
S=\begin{bmatrix}0.0144&0.0117\\0.0117&0.0146\end{bmatrix},\quad
S^{-1}=\begin{bmatrix}203.018&-163.391\\-163.391&200.228\end{bmatrix}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 计算使单变量检验最敏感的方向

沿用 5.5 的 $\mu_0$ 和例 5.3 的 $S^{-1}$，令 $d=\bar x-\mu_0=(0.014,0.003)^{\mathsf T}$，则
$$
a=S^{-1}d=(2.352079, -1.686790)^{\mathsf T}.
$$

对 $y_j=a^{\mathsf T}x_j$ 检验 $E(y_j)=a^{\mathsf T}\mu_0$。其样本均值偏差为 $a^{\mathsf T}d$，样本方差为 $a^{\mathsf T}Sa$。因为 $Sa=d$，
$$
t^2=\frac{n(a^{\mathsf T}d)^2}{a^{\mathsf T}Sa}
=n\,a^{\mathsf T}d=n\,d^{\mathsf T}S^{-1}d\approx1.17,
$$
与 5.5 一致。$S$ 与 $S^{-1}$ 在题面分别四舍五入，直接混用两张数表会有小量舍入差。

对任意方向 $b$，由 Cauchy–Schwarz 不等式，
$(b^{\mathsf T}d)^2\le (b^{\mathsf T}Sb)(d^{\mathsf T}S^{-1}d)$，且在 $b$ 与 $S^{-1}d$ 共线时取等。

::::

**来源**　中文教材 PDF 第 211 页 · 英文教材 PDF 第 267 页 · 英文解答 PDF 第 78 页
