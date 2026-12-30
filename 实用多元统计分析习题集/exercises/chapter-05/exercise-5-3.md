---
title: 习题 5.3　行列式形式的 Hotelling T² 和 Wilks Λ
short_title: 5.3 行列式形式的 Hotelling T² 和 Wilks Λ
---

[第 5 章题目目录](../chapter-05.md)

## 题目

(a) 对练习 5.1 中的数据, 利用式(5-15)计算 $T^{2}$ .

(b) 用练习5.1的数据, 计算式(5-13)中的 $\Lambda$ , 并计算威尔克斯 $\Lambda$ 值.

关联题与数据　[习题 5.1](../chapter-05/exercise-5-1.md)

### 本题所用公式

**教材式（5-13）**

$$
\Lambda=\left(\frac{\det\widehat\Sigma}{\det\widehat\Sigma_0}\right)^{n/2},\qquad \text{当 }\Lambda<c_\alpha\text{ 时拒绝 }H_0
$$

**教材式（5-15）**

$$
T^2=(n-1)\left(\frac{\det\widehat\Sigma_0}{\det\widehat\Sigma}-1\right),\qquad \widehat\Sigma_0=\frac1n\sum_{j=1}^n(x_j-\mu_0)(x_j-\mu_0)^\top
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）用散布矩阵的行列式计算 $T^2$

令 $A=\sum_j(x_j-\bar x)(x_j-\bar x)^{\mathsf T}=(n-1)S$，$A_0$ 为改用 $\mu_0$ 居中后的散布矩阵。交叉项之和为零，所以
$A_0=A+n(\bar x-\mu_0)(\bar x-\mu_0)^{\mathsf T}$。代入 5.1 的数据得

$$
A=\begin{bmatrix}24&-10\\-10&6\end{bmatrix},\qquad
A_0=\begin{bmatrix}28&-6\\-6&10\end{bmatrix}.
$$

因此 $|A|=44$、$|A_0|=244$，式（5-15）给出 $T^2=(n-1)(|A_0|/|A|-1)=150/11\approx 13.64$。

### （b）似然比与 Wilks 的 $\Lambda$

式（5-13）的似然比为 $\Lambda=(|A|/|A_0|)^{n/2}=(44/244)^2\approx 0.03252$。
Wilks 型统计量是行列式比值本身，即 $\Lambda^{2/n}=44/244\approx 0.18033$。

::::

**来源**　中文教材 PDF 第 211 页 · 英文教材 PDF 第 266 页 · 英文解答 PDF 第 77 页
