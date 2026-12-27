---
title: 习题 11.20　判别规则、先验代价与误判率
short_title: 11.20 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

矩阵恒等式(见文献[3])

$$
\boldsymbol {S} _ {H, \mathrm{p}} ^ {- 1} = \frac {n - 3}{n - 2} \left(\boldsymbol {S} _ {\mathrm{p}} ^ {- 1} + \frac {c _ {k}}{1 - c _ {k} \left(\boldsymbol {x} _ {H} - \overline {{\boldsymbol {x}}} _ {k}\right) ^ {\prime} \boldsymbol {S} _ {\mathrm{p}} ^ {- 1} \left(\boldsymbol {x} _ {H} - \overline {{\boldsymbol {x}}} _ {k}\right)} \cdot \boldsymbol {S} _ {\mathrm{p}} ^ {- 1} \left(\boldsymbol {x} _ {H} - \overline {{\boldsymbol {x}}} _ {k}\right) \left(\boldsymbol {x} _ {H} - \overline {{\boldsymbol {x}}} _ {k}\right) ^ {\prime} \boldsymbol {S} _ {\mathrm{p}} ^ {- 1}\right)
$$

其中

$$
c _ {k} = \frac {n _ {k}}{(n _ {k} - 1) (n - 2)}
$$

可用来由 $S_{\mathrm{p}}^{-1}$ 计算 $S_{H,\mathrm{p}}^{-1}$ . 试用例11.6中的数据验证这个恒等式. 特别是令 $n = n_1 + n_2, k = 1$ , 以及 $x_{H}^{\prime} = [2,12]$ . 用全部数据的 $\overline{x}_{1}$ 和 $S_{\mathrm{p}}^{-1}$ 计算 $S_{H,\mathrm{p}}^{-1}$ , 并将所得结果与例11.7中的 $S_{H,\mathrm{p}}^{-1}$ 比较.

### 题面引用的数据

**例 11.7 · 两组二元观测**

$$
X_1=\begin{bmatrix}2&12\\4&10\\3&8\end{bmatrix},\qquad X_2=\begin{bmatrix}5&7\\3&9\\4&5\end{bmatrix}
$$

表中每行是一条观测。

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

对例 11.7 的数据，$n_1 = n_2 = 3$，$n = 6$，$k = 1$，有

$$
\bar{\boldsymbol{x}}_1 = \begin{bmatrix} 3 \\ 10 \end{bmatrix}, \qquad \boldsymbol{S}_{\mathrm{p}}^{-1} = \frac{1}{3}\begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix}, \qquad c_1 = \frac{n_1}{(n_1 - 1)(n - 2)} = \frac{3}{2 \times 4} = \frac{3}{8}.
$$

取提留观测 $\boldsymbol{x}_H = [2, 12]'$，则 $\boldsymbol{x}_H - \bar{\boldsymbol{x}}_1 = [-1, 2]'$，进而

$$
\boldsymbol{S}_{\mathrm{p}}^{-1}(\boldsymbol{x}_H - \bar{\boldsymbol{x}}_1) = \frac{1}{3}\begin{bmatrix} -2 \\ 1 \end{bmatrix}, \qquad (\boldsymbol{x}_H - \bar{\boldsymbol{x}}_1)'\boldsymbol{S}_{\mathrm{p}}^{-1}(\boldsymbol{x}_H - \bar{\boldsymbol{x}}_1) = \frac{4}{3}.
$$

代入矩阵恒等式：

$$
\begin{aligned}
\boldsymbol{S}_{H,\mathrm{p}}^{-1} &= \frac{6 - 3}{6 - 2}\left(\frac{1}{3}\begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix} + \frac{3/8}{1 - (3/8)(4/3)} \cdot \frac{1}{9}\begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix}\right) \\
&= \frac{3}{4}\left(\frac{1}{3}\begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix} + \frac{1}{12}\begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix}\right) = \frac{3}{4}\begin{bmatrix} 5/3 & 1/6 \\ 1/6 & 5/12 \end{bmatrix} = \begin{bmatrix} 1.25 & 0.125 \\ 0.125 & 0.3125 \end{bmatrix}.
\end{aligned}
$$

该结果与直接剔除 $\boldsymbol{x}_H$ 后重新计算得到的例 11.7 中的 $\boldsymbol{S}_{H,\mathrm{p}}^{-1}$ 完全一致。

**来源**　中文教材 PDF 第 520 页 · 英文教材 PDF 第 659 页 · 英文解答 PDF 第 300 页
