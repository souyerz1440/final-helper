---
title: 习题 3.14　两种方法计算二元线性组合的样本矩
short_title: 3.14 两种方法计算二元线性组合的样本矩
---

[第 3 章题目目录](../chapter-03.md)

## 题目

设练习 3.1 中的数据矩阵 X，对 p=2 个变量 $X_{1}$ 和 $X_{2}$ 有 n=3 个测量值。形成线性组合

$$
\mathbf {c} ^ {\prime} \mathbf {X} = [ - 1 \quad 2 ] \left[ \begin{array}{l} X _ {1} \\ X _ {2} \end{array} \right] = - X _ {1} + 2 X _ {2}
$$

$$
\boldsymbol{b}^{\prime} \boldsymbol{X} = [ 2 \quad 3 ] \left[ \begin{array}{l} X_{1} \\ X_{2} \end{array} \right] = 2 X_{1} + 3 X_{2}
$$

(a) 计算 $b^{\prime}X$ 和 $c^{\prime}X$ 的样本均值、方差与协方差，即计算 $b^{\prime}X$ 和 $c^{\prime}X$ 的观测值，然后利用样本均值、方差与协方差的公式.

(b) 利用式(3-36)计算 $b^{\prime}X$ 和 $c^{\prime}X$ 的样本均值、方差与协方差. 比较(a)和(b)中的结果.

关联题与数据　[习题 3.1](../chapter-03/exercise-3-1.md)

### 本题所用公式

**教材式（3-36）**

$$
\overline{b^\top X}=b^\top\bar x,\quad s^2_{b^\top X}=b^\top Sb,\quad s_{b^\top X,c^\top X}=b^\top Sc
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）先变换观测，再计算样本矩

逐行计算 $b^{\mathsf T}x_j,c^{\mathsf T}x_j$。例如第 1 个观测给出 (21, -7)。三行变换数据构成
$Y=\begin{bmatrix}21&-7\\19&1\\8&3\end{bmatrix}$，列均值为 $(16, -1)$。用中心化后的 $Y$ 的列内积除以 $3-1=2$，得到协方差矩阵 $\begin{bmatrix}49&-28\\-28&28\end{bmatrix}$，其对角元是两项样本方差。

### （b）先求原样本矩，再变换

原数据有 $\bar x=(5, 2)^{\mathsf T}$、$S=\begin{bmatrix}16&-2\\-2&1\end{bmatrix}$。令 $A$ 的两行为 $b^{\mathsf T},c^{\mathsf T}$，则 $A\bar x=\begin{bmatrix}16\\-1\end{bmatrix}$，并且
$$
ASA^{\mathsf T}=\begin{bmatrix}49&-28\\-28&28\end{bmatrix}.
$$
结果完全相同。因为先变换再中心化等于先中心化再变换，两种算法给出同一组内积。

::::

**来源**　中文教材 PDF 第 125 页 · 英文教材 PDF 第 89 页 · 英文解答 PDF 第 51 页
