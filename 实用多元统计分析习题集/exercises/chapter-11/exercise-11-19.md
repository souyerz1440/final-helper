---
title: 习题 11.19　判别规则、先验代价与误判率
short_title: 11.19 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

11.19（a）用例11.7中所给的原始数据集 $X_{1}$ 和 $X_{2}$ ，计算 $\overline{x}_i, S_i, i = 1, 2$ ，及 $S_p$ ，验证该例所给出的这些量的值.

(b) 用(a)中所得的结果计算费希尔线性判别函数, 并用它根据法则(11-25)对样本观测值分类. 验证例 11.7 中所给出的模糊矩阵是正确的.

（c）根据观测值 x 到组均值 $\overline{x}_{1}$ 和 $\overline{x}_{2}$ 的最小平方距离 $D_{i}^{2}(x)$ 对样本观测值进行分类 [见式 (11-54)]. 将此结果与 (b) 中所得结果进行比较, 作出评论.

### 本题所用公式

**教材式（11-54）**

$$
k=\arg\max_i\{-\tfrac12 D_i^2(x)+\log p_i\},\qquad D_i^2(x)=(x-\bar x_i)^\top S_{\mathrm{pooled}}^{-1}(x-\bar x_i)
$$

### 题面引用的数据

**例 11.7 · 两组二元观测**

$$
X_1=\begin{bmatrix}2&12\\4&10\\3&8\end{bmatrix},\qquad X_2=\begin{bmatrix}5&7\\3&9\\4&5\end{bmatrix}
$$

表中每行是一条观测。

### 本题补充公式

**教材式（11-25）**

$$
\hat a^\top x\ge\tfrac12\hat a^\top(\bar x_1+\bar x_2),\qquad\hat a=S_p^{-1}(\bar x_1-\bar x_2)
$$

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

**（a）** 由原始数据计算得

$$
\bar{\boldsymbol{x}}_1 = \begin{bmatrix} 3 \\ 10 \end{bmatrix}, \quad \bar{\boldsymbol{x}}_2 = \begin{bmatrix} 4 \\ 7 \end{bmatrix}, \quad \boldsymbol{S}_1 = \boldsymbol{S}_2 = \boldsymbol{S}_{\text{合并}} = \begin{bmatrix} 1 & -1 \\ -1 & 4 \end{bmatrix}, \quad \boldsymbol{S}_{\text{合并}}^{-1} = \begin{bmatrix} 4/3 & 1/3 \\ 1/3 & 1/3 \end{bmatrix}
$$

计算值与例 11.7 一致。

**（b）** Fisher 线性判别函数为

$$
\hat{y}_0 = \hat{\boldsymbol{a}}'\boldsymbol{x}_0 = -\frac{1}{3}x_1 + \frac{2}{3}x_2
$$

其中

$$
\bar{y}_1 = \frac{17}{3}, \qquad \bar{y}_2 = \frac{10}{3}, \qquad \hat{m} = \frac{27}{6} = 4.5
$$

若 $-\frac{1}{3}x_1 + \frac{2}{3}x_2 - 4.5 \ge 0$，则将 $\boldsymbol{x}_0$ 判为 $\pi_1$；否则将 $\boldsymbol{x}_0$ 判为 $\pi_2$。

| $\pi_1$ 观测 | $\hat{\boldsymbol{a}}'\boldsymbol{x}_0 - \hat{m}$ | 分类结果 | $\pi_2$ 观测 | $\hat{\boldsymbol{a}}'\boldsymbol{x}_0 - \hat{m}$ | 分类结果 |
| --- | --- | --- | --- | --- | --- |
| 1 | 2.83 | $\pi_1$ | 1 | -1.50 | $\pi_2$ |
| 2 | 0.83 | $\pi_1$ | 2 | 0.50 | $\pi_1$ |
| 3 | -0.17 | $\pi_2$ | 3 | -2.50 | $\pi_2$ |

该表的分类结果与例 11.7 的混淆矩阵相符。

**（c）** 各观测的平方距离 $\hat{D}_i^2(\boldsymbol{x})$ 如表所示，其中

$$
\hat{D}_i^2(\boldsymbol{x}) = (\boldsymbol{x} - \bar{\boldsymbol{x}}_i)'\boldsymbol{S}_{\text{合并}}^{-1}(\boldsymbol{x} - \bar{\boldsymbol{x}}_i)
$$

| $\pi_1$ 观测 | $\hat{D}_1^2(\boldsymbol{x})$ | $\hat{D}_2^2(\boldsymbol{x})$ | 分类结果 | $\pi_2$ 观测 | $\hat{D}_1^2(\boldsymbol{x})$ | $\hat{D}_2^2(\boldsymbol{x})$ | 分类结果 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | $\frac{4}{3}$ | $\frac{21}{3}$ | $\pi_1$ | 1 | $\frac{13}{3}$ | $\frac{4}{3}$ | $\pi_2$ |
| 2 | $\frac{4}{3}$ | $\frac{9}{3}$ | $\pi_1$ | 2 | $\frac{1}{3}$ | $\frac{4}{3}$ | $\pi_1$ |
| 3 | $\frac{4}{3}$ | $\frac{3}{3}$ | $\pi_2$ | 3 | $\frac{19}{3}$ | $\frac{4}{3}$ | $\pi_2$ |

分类结果与（b）完全一致（在等先验、等代价和共同协方差矩阵假定下，最小平方距离法则与 Fisher 线性判别法则等价）。

**来源**　中文教材 PDF 第 520 页 · 英文教材 PDF 第 658 页 · 英文解答 PDF 第 299 页
