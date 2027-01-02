---
title: 习题 3.7　相同广义方差下的协方差等距椭圆比较
short_title: 3.7 相同广义方差下的协方差等距椭圆比较
---

[第 3 章题目目录](../chapter-03.md)

## 题目

对以下三个矩阵画实心椭球 $(x - \overline{x})' S^{-1}(x - \overline{x}) \leqslant 1$ 的草图[参见式(3-16)].

$$
\boldsymbol {S} = \left[ \begin{array}{l l} 5 & 4 \\ 4 & 5 \end{array} \right], \quad \boldsymbol {S} = \left[ \begin{array}{c c} 5 & - 4 \\ - 4 & 5 \end{array} \right], \quad \boldsymbol {S} = \left[ \begin{array}{l l} 3 & 0 \\ 0 & 3 \end{array} \right]
$$

(注意这些矩阵有同样的广义方差 $|S|$ )

### 本题所用公式

**教材式（3-16）**

$$
(x-\bar x)^\top S^{-1}(x-\bar x)=c^2
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

以 $\bar x$ 为中心画图。若 $Se_i=\lambda_i e_i$，将 $x-\bar x$ 投影到各 $e_i$ 后，区域可写为 $\sum_i z_i^2/\lambda_i\le1$，半轴长是 $\sqrt{\lambda_i}$。

| 矩阵 | 长半轴 | 短半轴 | 方向 |
| --- | --- | --- | --- |
| 第一阵 | 3 | 1 | 长轴沿 $(1,1)$，短轴沿 $(1,-1)$ |
| 第二阵 | 3 | 1 | 长轴沿 $(1,-1)$，短轴沿 $(1,1)$ |
| 第三阵 | $\sqrt3$ | $\sqrt3$ | 圆，任意方向都可作为轴 |

![同一广义方差的两个实心椭圆和一个圆](../assets/figures/plot-3-7-covariance-ellipsoids.png)

三者的 $|S|$ 都是 9，面积均为 $\pi\sqrt{|S|}=3\pi$。改变协方差的符号可改变方向，而相同面积仍允许不同形状。

::::

**来源**　中文教材 PDF 第 123 页 · 英文教材 PDF 第 88 页 · 英文解答 PDF 第 47 页
