---
title: 习题 3.2　散点、投影与中心化的几何关系
short_title: 3.2 散点、投影与中心化的几何关系
---

[第 3 章题目目录](../chapter-03.md)

## 题目

已知数据矩阵

$$
\boldsymbol {X} = \left[ \begin{array}{c c} 3 & 4 \\ 6 & - 2 \\ 3 & 1 \end{array} \right]
$$

(a) 在 $p=2$ 维平面上作散布图，在图上定位样本均值.

(b) 在 $n = 3$ 维空间画出数据表示图，并画出偏差向量 $\mathbf{y}_1 - \overline{x}_1\mathbf{1}$ 和 $\mathbf{y}_2 - \overline{x}_2\mathbf{1}$ .

(c) 作从原点出发的(b)中偏差向量草图, 计算这些向量的长度和它们之间的夹角的余弦. 建立这些量与 $S_{n}$ 和 $\boldsymbol{R}$ 的关系式.

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）变量空间与均值

行向量给出散点图中的三个观测。两列分别求均值，得 $\bar x=(4, 1)^{\mathsf T}$，用星号标示。

### （b）及（c）项目空间中的投影与偏差

将两列分别当作三维向量 $y_1,y_2$。向全 1 方向投影得到 $\bar x_j\mathbf1$，剩下的偏差为 $d_1=(-1, 2, -1)^{\mathsf T}$、$d_2=(3, -3, 0)^{\mathsf T}$。图中深色箭头由对应的投影点指向原向量端点；右图将它们移到同一原点。

![观测散点、项目空间投影与从原点出发的偏差向量](../assets/figures/plot-3-2-sample-geometry.png)

$d_1^{\mathsf T}d_1=6$、$d_2^{\mathsf T}d_2=18$，因此两向量长度为 $\sqrt{6}$、$\sqrt{18}$。内积为 -9，故夹角余弦为 -0.8660。若 $D=[d_1,d_2]$，则
$S_n=D^{\mathsf T}D/3=\tfrac13\begin{bmatrix}6&-9\\-9&18\end{bmatrix}=\begin{bmatrix}2&-3\\-3&6\end{bmatrix}$。$R$ 的非对角元正是上述夹角余弦，即 $R=\begin{bmatrix}1&-0.8660\\-0.8660&1\end{bmatrix}$。

::::

**来源**　中文教材 PDF 第 123 页 · 英文教材 PDF 第 87 页 · 英文解答 PDF 第 45 页
