---
title: 习题 4.13　把联合正态密度分解为边缘与条件密度
short_title: 4.13 把联合正态密度分解为边缘与条件密度
---

[第 4 章题目目录](../chapter-04.md)

## 题目

若 $|\Sigma| \neq 0$

(a) 检验 $\left|\Sigma\right|=\left|\Sigma_{22}\right|\left|\Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\right|$ (注意， $\left|\Sigma\right|$ 可以表示成来自边缘分布和条件分布两部分的乘积).

(b) 检验

$$
\begin{array}{r l} (x - \mu) ^ {\prime} \Sigma^ {- 1} (x - \mu) & = [ x _ {1} - \mu_ {1} - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} (x _ {2} - \mu_ {2}) ] ^ {\prime} \\ & \times (\Sigma_ {1 1} - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} \Sigma_ {2 1}) ^ {- 1} [ x _ {1} - \mu_ {1} - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} (x _ {2} - \mu_ {2}) ] \\ & + (x _ {2} - \mu_ {2}) ^ {\prime} \Sigma_ {2 2} ^ {- 1} (x _ {2} - \mu_ {2}) \end{array}
$$

(于是,联合密度指数可以写成对应于来自边缘分布和条件分布的两项贡献之和.)

(c) 给定(a)和(b)的结果, 指出 $X_{2}$ 的边缘分布和 $X_{1}|X_{2}=x_{2}$ 下的条件分布.

提示：

(a) 应用练习 4.11.

(b) 注意到练习 4.12, 我们可以将 $(x-\mu)'\Sigma^{-1}(x-\mu)$ 写做

$$
\begin{aligned}
&\left[ \begin{array}{c} x _ {1} - \mu_ {1} \\ x _ {2} - \mu_ {2} \end{array} \right] ^ {\prime} \left[ \begin{array}{c c} I & 0 \\ - \Sigma_ {2 2} ^ {- 1} \Sigma_ {2 1} & I \end{array} \right] \left[ \begin{array}{c c} (\Sigma_ {1 1} - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} \Sigma_ {2 1}) ^ {- 1} & 0 \\ 0 ^ {\prime} & \Sigma_ {2 2} ^ {- 1} \end{array} \right] \\
&\times \left[ \begin{array}{c c} I & - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} \\ \mathbf {0} ^ {\prime} & I \end{array} \right] \left[ \begin{array}{c} x _ {1} - \mu_ {1} \\ x _ {2} - \mu_ {2} \end{array} \right]
\end{aligned}
$$

如果我们组合乘积,使得

$$
\left[ \begin{array}{c c} I & - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} \\ 0 ^ {\prime} & I \end{array} \right] \left[ \begin{array}{l} x _ {1} - \mu_ {1} \\ x _ {2} - \mu_ {2} \end{array} \right] = \left[ \begin{array}{c} x _ {1} - \mu_ {1} - \Sigma_ {1 2} \Sigma_ {2 2} ^ {- 1} (x _ {2} - \mu_ {2}) \\ x _ {2} - \mu_ {2} \end{array} \right]
$$

便得所需结果.

关联题与数据　[习题 4.11](../chapter-04/exercise-4-11.md) · [习题 4.12](../chapter-04/exercise-4-12.md)

## 答案与解析

::::{dropdown} 查看参考答案与解析

#### （a）行列式

令 $V=\Sigma _{11}-\Sigma _{12}\Sigma _{22}^{-1}\Sigma _{21}$，由 4.11 得 $\vert \Sigma \vert =\vert \Sigma _{22}\vert \vert V\vert $。

#### （b）指数项

记 $d_{j}=x_{j}-\mu _{j}$、$z_{1}=d_{1}-\Sigma _{12}\Sigma _{22}^{-1}d_{2}$。以块消元变换把协方差对角化为 $\operatorname{diag}(V,\Sigma _{22})$，于是平方距离为 $z_{1}^{\mathsf T}V^{-1}z_{1}+d_{2}^{\mathsf T}\Sigma _{22}^{-1}d_{2}$。

#### （c）分布

正态密度的常数与指数均可分为两个因子。$X_{2}$ 的边缘分布为 $N(\mu _{2},\Sigma _{22})$。给定 $X_{2}=x_{2}$ 后，$X_{1}$ 的条件分布为 $N(\mu _{1}+\Sigma _{12}\Sigma _{22}^{-1}d_{2},V)$。

::::

**来源**　中文教材 PDF 第 168 页 · 英文教材 PDF 第 208 页
