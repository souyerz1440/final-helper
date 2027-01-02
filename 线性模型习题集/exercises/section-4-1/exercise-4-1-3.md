---
title: 习题 4.1.3(3)　Huber M-估计的正规方程与对应误差分布
short_title: 4.1.3(3) Huber M-估计的正规方程与对应误差分布
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

（**Huber M-估计**）在稳健回归中，Huber 损失函数比平方误差损失对异常值更不敏感。Huber (1964) 定义该损失函数为

$$
L(a, Z) = \begin{cases} \dfrac{1}{2}(Z - a)^2, & |Z - a| \le k, \\[6pt] k\left(|Z - a| - \dfrac{k}{2}\right), & |Z - a| > k, \end{cases}
$$

它是绝对误差损失（$k \to 0$）与平方误差损失（$k \to \infty$）之间的折中。设线性回归模型为 $Y_i = \mathbf{X}_i'\boldsymbol{\beta} + \varepsilon_i,\ i=1,2,\dots,n$。对于适当固定的 $k > 0$，若 $\hat{\boldsymbol{\beta}}(k)$ 极小化

$$
Q(\boldsymbol{\beta}) = \sum_{i=1}^n L(\mathbf{X}_i'\boldsymbol{\beta}, Y_i),
$$

则称 $\hat{\boldsymbol{\beta}}(k)$ 为 Huber 估计量。

1. 求 $\hat{\boldsymbol{\beta}}(k)$ 所满足的正规方程；
2. 构造一类误差项 $\varepsilon_i$ 的概率分布，使得 $\boldsymbol{\beta}$ 的极大似然估计（MLE）恰好就是该 Huber 估计。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) Huber 估计的正规方程

记 $u = Z - a$，将损失函数写成 $L(a, Z) = \rho_k(Z - a)$，其中

$$
\rho_k(u) = \begin{cases} \dfrac{1}{2}u^2, & |u| \le k, \\[6pt] k|u| - \dfrac{k^2}{2}, & |u| > k. \end{cases}
$$

容易验证 $\rho_k(u)$ 处处连续可微（在 $u = \pm k$ 处左右导数均为 $\pm k$），其导函数（影响函数）为

$$
\psi_k(u) = \rho_k'(u) = \begin{cases} -k, & u < -k, \\ u, & |u| \le k, \\ k, & u > k. \end{cases}
$$

对目标函数 $Q(\boldsymbol{\beta}) = \sum_{i=1}^n \rho_k(Y_i - \mathbf{X}_i'\boldsymbol{\beta})$ 关于 $\boldsymbol{\beta}$ 求梯度并令其为零（注意 $\rho_k$ 为凸函数，驻点即为全局极小值点）：

$$
\frac{\partial Q(\boldsymbol{\beta})}{\partial \boldsymbol{\beta}} = -\sum_{i=1}^n \psi_k(Y_i - \mathbf{X}_i'\boldsymbol{\beta})\,\mathbf{X}_i = \mathbf{0}.
$$

因此，Huber 估计 $\hat{\boldsymbol{\beta}}(k)$ 满足的正规方程为

$$
\sum_{i=1}^n \psi_k\big(Y_i - \mathbf{X}_i'\hat{\boldsymbol{\beta}}(k)\big)\mathbf{X}_i = \mathbf{0}.
$$

若进一步定义权重 $w_i(\boldsymbol{\beta}) = \dfrac{\psi_k(e_i)}{e_i} = \min\left(1, \dfrac{k}{|e_i|}\right)$（其中 $e_i = Y_i - \mathbf{X}_i'\boldsymbol{\beta}$，约定 $e_i=0$ 时 $w_i=1$），则正规方程也可写为加权最小二乘形式（常用于迭代重加权最小二乘 IRLS 求解）：

$$
\sum_{i=1}^n w_i\big(\hat{\boldsymbol{\beta}}(k)\big)\big(Y_i - \mathbf{X}_i'\hat{\boldsymbol{\beta}}(k)\big)\mathbf{X}_i = \mathbf{0}.
$$

### (2) 使 MLE 成为 Huber 估计的误差分布

设 $\varepsilon_1, \dots, \varepsilon_n$ 独立同分布，其概率密度函数为 $f(u)$。最大化对数似然函数 $\sum_{i=1}^n \log f(Y_i - \mathbf{X}_i'\boldsymbol{\beta})$ 等价于极小化 $\sum_{i=1}^n [-\log f(Y_i - \mathbf{X}_i'\boldsymbol{\beta})]$。

令 $-\log f(u) = c_0 + \dfrac{1}{\sigma^2}\rho_k(u)$（其中 $\sigma > 0$ 为已知尺度参数），即取密度函数为

$$
f(u) = C(k, \sigma)\exp\left\{-\frac{1}{\sigma^2}\rho_k(u)\right\} = \begin{cases} C(k,\sigma)\exp\left(-\dfrac{u^2}{2\sigma^2}\right), & |u| \le k, \\[8pt] C(k,\sigma)\exp\left(-\dfrac{k|u| - k^2/2}{\sigma^2}\right), & |u| > k, \end{cases}
$$

其中归一化常数满足

$$
C(k, \sigma)^{-1} = \int_{-\infty}^{+\infty}\exp\left\{-\frac{\rho_k(u)}{\sigma^2}\right\}\mathrm{d}u = \sqrt{2\pi}\sigma\big[2\Phi(k/\sigma) - 1\big] + \frac{2\sigma^2}{k}\exp\left(-\frac{k^2}{2\sigma^2}\right) < \infty.
$$

该分布中间部分为正态分布、尾部呈双指数（Laplace）衰减（即所谓的 **Huber 最不利分布 / 混合正态-拉普拉斯尾分布**）。当 $\varepsilon_i \stackrel{\text{i.i.d.}}{\sim} f(u)$ 且 $\sigma$ 已知时，$\boldsymbol{\beta}$ 的 MLE 恰好等于极小化 $\sum_{i=1}^n \rho_k(Y_i - \mathbf{X}_i'\boldsymbol{\beta})$ 的 Huber 估计 $\hat{\boldsymbol{\beta}}(k)$。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 3 题（教材第 79 页）
