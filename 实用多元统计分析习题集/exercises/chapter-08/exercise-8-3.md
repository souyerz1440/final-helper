---
title: 习题 8.3　相等特征值下的总体主成分与方向非唯一性
short_title: 8.3 相等特征值下的总体主成分与方向非唯一性
---

[第 8 章题目目录](../chapter-08.md)

## 题目

令

$$
\boldsymbol {\Sigma} = \left[ \begin{array}{c c c} 2 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 4 \end{array} \right]
$$

试确定主成分 $Y_{1}, Y_{2}$ 和 $Y_{3}$ . 对彼此相等的特征值所对应的那些特征向量（及主成分）你能说些什么？

## 答案与解析

::::{dropdown} 查看参考答案与解析

按方差从大到小取 $Y_1=X_2$、$Y_2=X_3$、$Y_3=X_1$，方差分别为 $4,4,2$。前两个主成分的方向可以取 $\operatorname{span}(\mathbf{e}_2,\mathbf{e}_3)$ 中任意一对正交单位向量，二者的方差均为 $4$，协方差为 $0$。

因为 $\boldsymbol{\Sigma} = \operatorname{diag}(2, 4, 4)$ 为对角矩阵，其特征值按降序排列为 $\lambda_1 = 4$、$\lambda_2 = 4$、$\lambda_3 = 2$。

对应的特征向量与主成分可取为：

- $\lambda_1 = 4$：$\mathbf{e}_1 = (0, 1, 0)^{\top}$，$Y_1 = X_2$；
- $\lambda_2 = 4$：$\mathbf{e}_2 = (0, 0, 1)^{\top}$，$Y_2 = X_3$；
- $\lambda_3 = 2$：$\mathbf{e}_3 = (1, 0, 0)^{\top}$，$Y_3 = X_1$。

**关于相等特征值的说明**：当特征值相等（$\lambda_1 = \lambda_2 = 4$）时，对应的特征向量及主成分**不唯一**。张成子空间 $\operatorname{span}\{(0,1,0)^{\top}, (0,0,1)^{\top}\}$ 的任意一对正交单位向量，即形如

$$
Y_1 = a X_2 + b X_3, \qquad Y_2 = -b X_2 + a X_3 \qquad (a^2 + b^2 = 1)
$$

的线性组合，都可作为前两个主成分，且它们均满足 $\operatorname{Var}(Y_1) = \operatorname{Var}(Y_2) = 4$、$\operatorname{Cov}(Y_1, Y_2) = 0$。从几何上看，等方差轮廓在该二维子空间内退化为圆，不存在唯一的长短主轴方向。

::::

**来源**　中文教材 PDF 第 376 页 · 英文教材 PDF 第 476 页 · 英文解答 PDF 第 169 页
