---
title: 习题 M5.17　广义最小二乘下 σ² 无偏估计量的证明
short_title: M5.17 广义最小二乘 σ² 无偏估计的证明
---

[4.7 广义与加权最小二乘题目目录](../section-4-7.md)

## 题目

考虑列满秩广义线性回归模型

$$
\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \qquad \mathbb{E}(\boldsymbol{\varepsilon}) = \mathbf{0}, \quad \operatorname{Var}(\boldsymbol{\varepsilon}) = \sigma^2 \mathbf{V},
$$

其中 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩，$\mathbf{V} > \mathbf{0}$ 已知但 $\sigma^2$ 未知。证明：

$$
\hat{\sigma}^2 = \frac{\mathbf{y}'\mathbf{V}^{-1}\mathbf{y} - \mathbf{y}'\mathbf{V}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}\mathbf{y}}{n - p}
$$

是 $\sigma^2$ 的无偏估计量。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：直接利用二次型期望与矩阵迹性质

将分子写作二次型 $\mathbf{y}'\mathbf{A}\mathbf{y}$，其中对称矩阵

$$
\mathbf{A} = \mathbf{V}^{-1} - \mathbf{V}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\mathbf{V}^{-1}.
$$

利用二次型期望公式 $\mathbb{E}(\mathbf{y}'\mathbf{A}\mathbf{y}) = \operatorname{tr}\big(\mathbf{A}\operatorname{Var}(\mathbf{y})\big) + \big[\mathbb{E}(\mathbf{y})\big]'\mathbf{A}\mathbb{E}(\mathbf{y})$：

1. **均值项为零**：
   计算 $\mathbf{A}\mathbf{X}$：
   $$
   \mathbf{A}\mathbf{X} = \mathbf{V}^{-1}\mathbf{X} - \mathbf{V}^{-1}\mathbf{X}\underbrace{(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})}_{\mathbf{I}_p} = \mathbf{V}^{-1}\mathbf{X} - \mathbf{V}^{-1}\mathbf{X} = \mathbf{0}.
   $$
   因此 $\big[\mathbb{E}(\mathbf{y})\big]'\mathbf{A}\mathbb{E}(\mathbf{y}) = \boldsymbol{\beta}'\mathbf{X}'\mathbf{A}\mathbf{X}\boldsymbol{\beta} = 0$。

2. **计算迹项 $\operatorname{tr}(\mathbf{A}\cdot \sigma^2 \mathbf{V})$**：
   $$
   \mathbf{A}\mathbf{V} = \mathbf{I}_n - \mathbf{V}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'.
   $$
   利用迹的线性性与循环不变性 $\operatorname{tr}(\mathbf{B}\mathbf{C}) = \operatorname{tr}(\mathbf{C}\mathbf{B})$：
   $$
   \begin{aligned}
   \operatorname{tr}(\mathbf{A}\mathbf{V}) &= \operatorname{tr}(\mathbf{I}_n) - \operatorname{tr}\!\Big(\mathbf{V}^{-1}\mathbf{X}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}\mathbf{X}'\Big) \\
   &= n - \operatorname{tr}\!\Big((\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})^{-1}(\mathbf{X}'\mathbf{V}^{-1}\mathbf{X})\Big) \\
   &= n - \operatorname{tr}(\mathbf{I}_p) = n - p.
   \end{aligned}
   $$
   （也可验证 $(\mathbf{A}\mathbf{V})^2 = \mathbf{A}\mathbf{V}$ 为幂等矩阵，故其迹等于其秩 $n - p$。）

3. **合并求期望**：
   $$
   \mathbb{E}(\hat{\sigma}^2) = \frac{\mathbb{E}(\mathbf{y}'\mathbf{A}\mathbf{y})}{n - p} = \frac{\sigma^2\operatorname{tr}(\mathbf{A}\mathbf{V}) + 0}{n - p} = \frac{(n - p)\sigma^2}{n - p} = \sigma^2.
   $$

### 方法二：白化变换法（与 2024 秋期末 A 卷第 4 题 (2) 完全一致）

令 $\tilde{\mathbf{y}} = \mathbf{V}^{-1/2}\mathbf{y},\ \tilde{\mathbf{X}} = \mathbf{V}^{-1/2}\mathbf{X}$，则 $\tilde{\mathbf{y}} = \tilde{\mathbf{X}}\boldsymbol{\beta} + \tilde{\boldsymbol{\varepsilon}},\ \operatorname{Var}(\tilde{\boldsymbol{\varepsilon}}) = \sigma^2\mathbf{I}_n$。

注意到 $\mathbf{y}'\mathbf{A}\mathbf{y} = \tilde{\mathbf{y}}'\big[\mathbf{I}_n - \tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\big]\tilde{\mathbf{y}} = \tilde{\mathbf{y}}'\mathbf{N}_{\tilde{\mathbf{X}}}\tilde{\mathbf{y}}$ 恰好是白化后标准模型的残差平方和，故 $\mathbb{E}(\hat{\sigma}^2) = \dfrac{\mathbb{E}(\tilde{\mathbf{y}}'\mathbf{N}_{\tilde{\mathbf{X}}}\tilde{\mathbf{y}})}{n - p} = \sigma^2$。证毕。

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 5.17 题（教材第 213 页，解答手册第 68 页；亦对应 2024 秋期末 A 卷第 4 题 (2)）
