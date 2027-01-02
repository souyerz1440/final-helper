---
title: 习题 6.8　三处理组二元响应的单因素 MANOVA 计算
short_title: 6.8 三处理组二元响应的单因素 MANOVA 计算
---

[第 6 章题目目录](../chapter-06.md)

## 题目

对三种处理收集了两种响应的观测值，观测值向量 $\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$ 为

处理 1: $\begin{bmatrix}6\\ 7\end{bmatrix},\begin{bmatrix}5\\ 9\end{bmatrix},\begin{bmatrix}8\\ 6\end{bmatrix},\begin{bmatrix}4\\ 9\end{bmatrix},\begin{bmatrix}7\\ 9\end{bmatrix}$

处理 2: $\begin{bmatrix}3\\ 3\end{bmatrix},\begin{bmatrix}1\\ 6\end{bmatrix},\begin{bmatrix}2\\ 3\end{bmatrix}$

处理 3: $\begin{bmatrix}2\\ 3\end{bmatrix},\begin{bmatrix}5\\ 1\end{bmatrix},\begin{bmatrix}3\\ 1\end{bmatrix},\begin{bmatrix}2\\ 3\end{bmatrix}$

(a) 像式(6-39)一样, 把观测值分解为总平均、处理效应和残差三个部分. 对每个变量构造相应的矩阵(见例 6.9).

(b) 利用(a)中的信息,构造单因子 MANOVA 表.

(c) 计算威尔克斯 $\Lambda$ 统计量 $\Lambda^*$ ，并利用表6.3检验处理效应（取 $\alpha = 0.01$ ）。再利用带巴特利特修正的 $\chi^2$ 近似重新检验上述假设[见式(6-43)]，并比较这两个结论。

关联题与数据　英文教材表 6.3（PDF 第 308 页）

### 本题所用教材表格

**教材表 6.3 · Wilks 统计量的分布**

Wilks 统计量为 $\Lambda=\det(W)/\det(B+W)$，其中 $W$ 和 $B$ 是组内、组间平方和与交叉乘积矩阵，$N=\sum_\ell n_\ell$。在多元正态且各组协方差相同的原假设下：

| 变量数与组数 | $F$ 统计量 | 自由度 |
| --- | --- | --- |
| $p=1,\ g\ge2$ | $\dfrac{N-g}{g-1}\dfrac{1-\Lambda}{\Lambda}$ | $(g-1,N-g)$ |
| $p=2,\ g\ge2$ | $\dfrac{N-g-1}{g-1}\dfrac{1-\sqrt\Lambda}{\sqrt\Lambda}$ | $(2(g-1),2(N-g-1))$ |
| $p\ge1,\ g=2$ | $\dfrac{N-p-1}{p}\dfrac{1-\Lambda}{\Lambda}$ | $(p,N-p-1)$ |
| $p\ge1,\ g=3$ | $\dfrac{N-p-2}{p}\dfrac{1-\sqrt\Lambda}{\sqrt\Lambda}$ | $(2p,2(N-p-2))$ |

### 本题所用公式

**教材式（6-39）**

$$
x_{\ell j}=\bar x+(\bar x_\ell-\bar x)+(x_{\ell j}-\bar x_\ell)
$$

**教材式（6-43）**

$$
-\left[N-1-\frac{p+g}{2}\right]\log\Lambda\;\dot\sim\;\chi^2_{p(g-1)},\quad N=\sum_{\ell=1}^g n_\ell,\quad \Lambda=\frac{\det W}{\det(B+W)}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）分解每条观测

对第 $i$ 组内第 $j$ 条记录，分解为 $x_{ij}=\bar x+(\bar x_i-\bar x)+(x_{ij}-\bar x_i)$。总均值按三组样本量 $5,3,4$ 加权。下表残差按题目给定的观测顺序列出，可把每列的总均值、效应、残差分别填入相应位置形成三个矩阵。

| 响应 | 处理 | 总平均 | 处理效应 | 组内逐项残差 |
| --- | --- | --- | --- | --- |
| 1 | 1 | 4.00 | 2.00 | (0.00, -1.00, 2.00, -2.00, 1.00) |
| 1 | 2 | 4.00 | -2.00 | (1.00, -1.00, 0.00) |
| 1 | 3 | 4.00 | -1.00 | (-1.00, 2.00, 0.00, -1.00) |
| 2 | 1 | 5.00 | 3.00 | (-1.00, 1.00, -2.00, 1.00, 1.00) |
| 2 | 2 | 5.00 | -1.00 | (-1.00, 2.00, -1.00) |
| 2 | 3 | 5.00 | -3.00 | (1.00, -1.00, -1.00, 1.00) |

交叉乘积用两个响应分别组成向量。处理项 $H=\sum_i n_i(\bar x_i-\bar x)(\bar x_i-\bar x)^{\mathsf T}$，残差项 $E=\sum_{ij}(x_{ij}-\bar x_i)(x_{ij}-\bar x_i)^{\mathsf T}$。

### （b）单因素 MANOVA

| 变异来源 | 自由度 | 平方和与交叉乘积矩阵 |
| --- | --- | --- |
| 处理 | 2 | $\begin{bmatrix}36.000&48.000\\48.000&84.000\end{bmatrix}$ |
| 残差 | 9 | $\begin{bmatrix}18.000&-13.000\\-13.000&18.000\end{bmatrix}$ |
| 总计 | 11 | $\begin{bmatrix}54.000&35.000\\35.000&102.000\end{bmatrix}$ |

### （c）Wilks 检验与 Bartlett 卡方近似比较

| 效应 | Wilks $\Lambda^*$ | 精确 $F$ | 自由度 | $p$ 值 |
| --- | --- | --- | --- | --- |
| 处理 | 0.03619 | 17.027 | 4, 16 | $1.283\times 10^{-5}$ |

两响应、三组情形下，按表 6.3 构造的精确 $F$ 统计量为
$$
F = \frac{12-3-1}{3-1}\cdot\frac{1-\sqrt{0.03619}}{\sqrt{0.03619}} = 17.027 > F_{4,16;0.99} = 4.773,
$$
其 $p = 1.283\times 10^{-5} < 0.01$，故在 $\alpha=0.01$ 水平拒绝三个处理均值向量相等的原假设。

采用式（6-43）的 Bartlett 修正 $\chi^2$ 近似（$N=12,\ p=2,\ g=3$）：
$$
-\left(12-1-\frac{2+3}{2}\right)\ln\Lambda^* = -8.5\ln(0.03619) = 28.211,
$$
与 $\chi^2_{4;0.99} = 13.277$ 比较（近似 $p = 1.130\times 10^{-5} < 0.01$），同样在 $\alpha=0.01$ 水平显著拒绝原假设。两种检验的结论完全一致。

::::

**来源**　中文教材 PDF 第 271 页 · 英文教材 PDF 第 343 页 · 英文解答 PDF 第 107 页
