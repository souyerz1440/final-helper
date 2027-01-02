---
title: 习题 2.26　随机变量与线性组合的相关系数
short_title: 2.26 随机变量与线性组合的相关系数
---

[第 2 章题目目录](../chapter-02.md)

## 题目

利用练习 2.25 中所给的 $\Sigma$ .

(a) 求 $\rho_{13}$ .

(b) 求 $X_{1}$ 与 $\frac{1}{2} X_{2} + \frac{1}{2} X_{3}$ 之间的相关关系.

关联题与数据　[习题 2.25](../chapter-02/exercise-2-25.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** $\rho_{13}=\sigma_{13}/\sqrt{\sigma_{11}\sigma_{33}}=4/(5\cdot3)=4/15$。

**（b）** 令 $Y=(X_2+X_3)/2$。由协方差的线性性，
$\operatorname{Cov}(X_1,Y)=(\sigma_{12}+\sigma_{13})/2=(-2+4)/2=1$。
$\operatorname{Var}(Y)=(4+9+2\cdot1)/4=15/4$，因此
$$
\operatorname{Corr}(X_1,Y)=\frac{1}{\sqrt{25\cdot15/4}}=\frac{2}{5\sqrt{15}}\approx0.1033.
$$

::::

**来源**　中文教材 PDF 第 93 页 · 英文教材 PDF 第 149 页 · 英文解答 PDF 第 37 页
