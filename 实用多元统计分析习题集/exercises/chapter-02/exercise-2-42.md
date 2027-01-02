---
title: 习题 2.42　等相关模型下的正交对比分析
short_title: 2.42 等相关模型下的正交对比分析
---

[第 2 章题目目录](../chapter-02.md)

## 题目

重复练习 2.41, 但

$$
\boldsymbol {\Sigma} _ {X} = \left[ \begin{array}{c c c c} 3 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 \\ 1 & 1 & 3 & 1 \\ 1 & 1 & 1 & 3 \end{array} \right]
$$

关联题与数据　[习题 2.41](../chapter-02/exercise-2-41.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

**（a）** 把 $A$ 的每一行与 $\mu_X=(3,2,-2,0)^{\mathsf T}$ 作内积，得到 $E(AX)=A\mu_X=(1,9,3)^{\mathsf T}$。

**（b）** 把新协方差写成 $\Sigma_X=2I+\mathbf1\mathbf1^{\mathsf T}$。$A$ 的每行系数和为零，故 $A\mathbf1=0$，于是 $\operatorname{Cov}(AX)=2AA^{\mathsf T}$。 三行两两正交，行长度平方为 2、6、12。因此 $AA^{\mathsf T}=\operatorname{diag}(2,6,12)$，协方差为 $\operatorname{diag}(4, 12, 24)$。

**（c）** 所有非对角元都为零，所以三个线性组合两两不相关。

::::

**来源**　中文教材 PDF 第 97 页 · 英文教材 PDF 第 153 页 · 英文解答 PDF 第 44 页
