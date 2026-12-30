---
title: 习题 11.14　判别规则、先验代价与误判率
short_title: 11.14 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

考虑例 11.3 所导出的判别函数. 用式(11-21)和式(11-22)使 $\hat{a}$ 正则化. 计算对应于两个正则化向量 $\hat{a}_1^*$ 和 $\hat{a}_2^*$ 的中点 $\hat{m}_1^*$ 和 $\hat{m}_2^*$ . 对这两种情形将 $x_0' = [-0.210, -0.044]$ 用函数 $\hat{y}_0^* = \hat{a}^{*'} x_0$ 进行分类. 所得结果与例 11.3 中在等先验概率下得到的结果是否一致? 它们是否应该一致?

### 本题所用公式

**教材式（11-21）**

$$
\hat a^*=\hat a/\sqrt{\hat a^\top\hat a}
$$

**教材式（11-22）**

$$
\hat a^*=\hat a/\hat a_1
$$

### 题面引用的数据

**例 11.3 · 血友病携带者判别**

两列变量依次为抗血友病因子活性与抗原测量值的常用对数。非携带者为第 1 组，必然携带者为第 2 组。教材的样本参数和合并协方差矩阵的逆为

$$
\bar x_1=(-0.0065,-0.0390)^\top,\quad
\bar x_2=(-0.2483,0.0262)^\top,\quad
S_p^{-1}=\begin{bmatrix}131.158&-90.423\\-90.423&108.147\end{bmatrix}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

用式（11-21）计算：

$$
\hat{\boldsymbol{a}}_1^* = \frac{\hat{\boldsymbol{a}}}{\sqrt{\hat{\boldsymbol{a}}'\hat{\boldsymbol{a}}}} = \begin{bmatrix} 0.79 \\ -0.61 \end{bmatrix}, \qquad \hat{m}_1^* = -0.10
$$

由于 $\hat{\boldsymbol{a}}_1^{*\prime}\boldsymbol{x}_0 = -0.14 < \hat{m}_1^* = -0.10$，将 $\boldsymbol{x}_0$ 判为 $\pi_2$。

用式（11-22）计算：

$$
\hat{\boldsymbol{a}}_2^* = \frac{\hat{\boldsymbol{a}}}{\hat{a}_1} = \begin{bmatrix} 1.00 \\ -0.77 \end{bmatrix}, \qquad \hat{m}_2^* = -0.12
$$

由于 $\hat{\boldsymbol{a}}_2^{*\prime}\boldsymbol{x}_0 = -0.18 < \hat{m}_2^* = -0.12$，将 $\boldsymbol{x}_0$ 判为 $\pi_2$。

两种正则化仅对判别函数和中点乘以同一正常数，应给出相同分类。本题所得分类与例 11.3 中等先验概率的结果一致。

::::

**来源**　中文教材 PDF 第 519 页 · 英文教材 PDF 第 657 页 · 英文解答 PDF 第 295 页
