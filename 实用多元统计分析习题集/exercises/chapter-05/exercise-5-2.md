---
title: 习题 5.2　Hotelling T² 的可逆变换不变性
short_title: 5.2 Hotelling T² 的可逆变换不变性
---

[第 5 章题目目录](../chapter-05.md)

## 题目

利用例 5.1 的数据, 验证: 若将每个观测值 $x_{j}, j=1,2,3$ , 分别用 $Cx_{j}$ 替代, 则 $T^{2}$ 保持不变. 此处

$$
\boldsymbol {C} = \left[ \begin{array}{c c} 1 & - 1 \\ 1 & 1 \end{array} \right]
$$

注意：观测值

$$
\boldsymbol{C}\boldsymbol{x}_{j} = \left[ \begin{array}{l} x_{j1} - x_{j2} \\ x_{j1} + x_{j2} \end{array} \right]
$$

产生的数据矩阵为：

$$
\left[ \begin{array}{lll} (6 - 9) & (10 - 6) & (8 - 3) \\ (6 + 9) & (10 + 6) & (8 + 3) \end{array} \right]^{\prime}
$$

### 题面引用的数据

**例 5.1 · 二元观测值**

| $x_1$ | $x_2$ |
| --- | --- |
| 6 | 9 |
| 10 | 6 |
| 8 | 3 |

样本量 $n=3$。例题的假设均值为 $\mu_0=(9,5)^\top$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 原数据与变换数据的直接计算

原数据有 $\bar x=(8, 6)^{\mathsf T}$、$S_x=\begin{bmatrix}4&-3\\-3&9\end{bmatrix}$，因此
$T_x^2=3(\bar x-\mu_0)^{\mathsf T}S_x^{-1}(\bar x-\mu_0)=0.777778$。

变换后的三行是 $(-3,15),(4,16),(5,11)$。用相同方式计算，得到 $\bar y=(2, 14)^{\mathsf T}$、$S_y=\begin{bmatrix}19&-5\\-5&7\end{bmatrix}$。检验中的零假设均值也要变换成 $C\mu_0=(4,14)^{\mathsf T}$。代入得到 $T_y^2=0.777778$。

### 为什么两者相同

对任何可逆 $C$，有 $\bar y-C\mu_0=C(\bar x-\mu_0)$ 和 $S_y=CS_xC^{\mathsf T}$。将
$S_y^{-1}=(C^{\mathsf T})^{-1}S_x^{-1}C^{-1}$ 代入二次型，左右的变换矩阵分别抵消。

::::

**来源**　中文教材 PDF 第 211 页 · 英文教材 PDF 第 266 页
