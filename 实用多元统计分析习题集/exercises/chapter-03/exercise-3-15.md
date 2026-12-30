---
title: 习题 3.15　三元样本的两个线性组合
short_title: 3.15 三元样本的两个线性组合
---

[第 3 章题目目录](../chapter-03.md)

## 题目

利用数据矩阵

$$
\boldsymbol {X} = \left[ \begin{array}{l l l} 1 & 4 & 3 \\ 6 & 2 & 6 \\ 8 & 3 & 3 \end{array} \right]
$$

及线性组合

$$
\boldsymbol {b} ^ {\prime} \boldsymbol {X} = \left[ \begin{array}{l l l} 1 & 1 & 1 \end{array} \right] \left[ \begin{array}{l} X _ {1} \\ X _ {2} \\ X _ {3} \end{array} \right]
$$

和

$$
\mathbf {c} ^ {\prime} \mathbf {X} = \left[ \begin{array}{l l l} 1 & 2 & - 3 \end{array} \right] \left[ \begin{array}{l} X _ {1} \\ X _ {2} \\ X _ {3} \end{array} \right]
$$

重复练习3.14.

关联题与数据　[习题 3.14](../chapter-03/exercise-3-14.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

### （a）先变换观测，再计算样本矩

逐行计算 $b^{\mathsf T}x_j,c^{\mathsf T}x_j$。例如第 1 个观测给出 (8, 0)。三行变换数据构成
$Y=\begin{bmatrix}8&0\\14&-8\\14&5\end{bmatrix}$，列均值为 $(12, -1)$。用中心化后的 $Y$ 的列内积除以 $3-1=2$，得到协方差矩阵 $\begin{bmatrix}12&-3\\-3&43\end{bmatrix}$，其对角元是两项样本方差。

### （b）先求原样本矩，再变换

原数据有 $\bar x=(5, 3, 4)^{\mathsf T}$、$S=\begin{bmatrix}13&-2.5&1.5\\-2.5&1&-1.5\\1.5&-1.5&3\end{bmatrix}$。令 $A$ 的两行为 $b^{\mathsf T},c^{\mathsf T}$，则 $A\bar x=\begin{bmatrix}12\\-1\end{bmatrix}$，并且
$$
ASA^{\mathsf T}=\begin{bmatrix}12&-3\\-3&43\end{bmatrix}.
$$
结果完全相同。因为先变换再中心化等于先中心化再变换，两种算法给出同一组内积。

::::

**来源**　中文教材 PDF 第 125 页 · 英文教材 PDF 第 89 页 · 英文解答 PDF 第 52 页
