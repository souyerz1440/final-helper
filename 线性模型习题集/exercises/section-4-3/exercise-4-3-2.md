---
title: 习题 4.3.4(2)　证明约束最小二乘估计性质定理 4.11 的 (2) 与 (3)
short_title: 4.3.4(2) 证明定理 4.11 的期望与方差性质
---

[4.3 线性约束下的估计题目目录](../section-4-3.md)

## 题目

在列满秩线性约束模型 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon},\ \boldsymbol{\varepsilon} \sim (\mathbf{0}, \sigma^2 \mathbf{I}_n)$ 与 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$（$\mathbf{A} \in \mathbb{R}^{q \times p}$ 行满秩）下，约束最小二乘估计为

$$
\hat{\boldsymbol{\beta}}_R = \hat{\boldsymbol{\beta}}_{\text{LS}} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}).
$$

试证明正文 **Theorem 4.11** 的第 (2) 部分与第 (3) 部分：

- **(2)** 估计量 $\hat{\boldsymbol{\beta}}_R$ 的期望满足
  $$
  \mathbb{E}(\hat{\boldsymbol{\beta}}_R) = \boldsymbol{\beta} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c}).
  $$
  从而当约束成立（$\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$）时 $\hat{\boldsymbol{\beta}}_R$ 无偏，当约束不成立（$\mathbf{A}\boldsymbol{\beta} \neq \mathbf{c}$）时一般有偏。
- **(3)** 在约束子空间 $\{\boldsymbol{\beta} : \mathbf{A}\boldsymbol{\beta} = \mathbf{c}\}$ 上：
  - (i) $\mathbb{E}(\text{RSS}_R) = [n - \operatorname{rank}(\mathbf{X}) + \operatorname{rank}(\mathbf{A})]\sigma^2$，故 $\hat{\sigma}_R^2 = \dfrac{\text{RSS}_R}{n - p + q}$ 是 $\sigma^2$ 的无偏估计；
  - (ii) 若 $\varepsilon_1, \dots, \varepsilon_n$ 独立同分布，零均值、方差 $\sigma^2$ 且四阶中心矩满足 $\mu_4 = 3\sigma^4$（例如正态分布），则
    $$
    \operatorname{Var}(\hat{\sigma}^2_{\text{LS}}) = \frac{2\sigma^4}{n - p} \ge \operatorname{Var}(\hat{\sigma}^2_R) = \frac{2\sigma^4}{n - p + q}.
    $$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 证明 (2)：$\mathbb{E}(\hat{\boldsymbol{\beta}}_R)$

对 $\hat{\boldsymbol{\beta}}_R$ 两边取数学期望，并利用无约束估计的无偏性 $\mathbb{E}(\hat{\boldsymbol{\beta}}_{\text{LS}}) = \boldsymbol{\beta}$：

$$
\begin{aligned}
\mathbb{E}(\hat{\boldsymbol{\beta}}_R) &= \mathbb{E}(\hat{\boldsymbol{\beta}}_{\text{LS}}) - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}\big(\mathbf{A}\mathbb{E}(\hat{\boldsymbol{\beta}}_{\text{LS}}) - \mathbf{c}\big) \\
&= \boldsymbol{\beta} - (\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}(\mathbf{A}\boldsymbol{\beta} - \mathbf{c}).
\end{aligned}
$$

- 当 $\mathbf{A}\boldsymbol{\beta} = \mathbf{c}$ 时，第二项为零向量，故 $\mathbb{E}(\hat{\boldsymbol{\beta}}_R) = \boldsymbol{\beta}$，即 $\hat{\boldsymbol{\beta}}_R$ 无偏；
- 当 $\mathbf{A}\boldsymbol{\beta} \neq \mathbf{c}$ 时，由于 $(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big[\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big]^{-1}$ 列满秩（秩为 $q$），其零空间仅为 $\{\mathbf{0}\}$，故偏差项非零，$\hat{\boldsymbol{\beta}}_R$ 必有偏。

### 证明 (3)-(i)：$\mathbb{E}(\text{RSS}_R)$

在子空间 $\{\boldsymbol{\beta} : \mathbf{A}\boldsymbol{\beta} = \mathbf{c}\}$ 上，有 $\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c} = \mathbf{A}(\hat{\boldsymbol{\beta}}_{\text{LS}} - \boldsymbol{\beta}) = \mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\boldsymbol{\varepsilon}$。

记 $\mathbf{Q} = \mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'$，由 Theorem 4.10 知：

$$
\text{RSS}_R = \text{RSS}_F + (\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c})'\mathbf{Q}^{-1}(\mathbf{A}\hat{\boldsymbol{\beta}}_{\text{LS}} - \mathbf{c}) = \boldsymbol{\varepsilon}'\mathbf{N}_{\mathbf{X}}\boldsymbol{\varepsilon} + \boldsymbol{\varepsilon}'\mathbf{P}_{\mathbf{A}}\boldsymbol{\varepsilon} = \boldsymbol{\varepsilon}'(\mathbf{N}_{\mathbf{X}} + \mathbf{P}_{\mathbf{A}})\boldsymbol{\varepsilon},
$$

其中 $\mathbf{P}_{\mathbf{A}} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$。

容易验证：
1. $\mathbf{P}_{\mathbf{A}}$ 对称幂等：$\mathbf{P}_{\mathbf{A}}^2 = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\mathbf{Q}^{-1}\underbrace{\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'}_{\mathbf{Q}}\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' = \mathbf{P}_{\mathbf{A}}$，且
   $$
   \operatorname{tr}(\mathbf{P}_{\mathbf{A}}) = \operatorname{tr}\big(\mathbf{Q}^{-1}\mathbf{A}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{A}'\big) = \operatorname{tr}(\mathbf{I}_q) = q = \operatorname{rank}(\mathbf{A}).
   $$
2. $\mathbf{N}_{\mathbf{X}}\mathbf{P}_{\mathbf{A}} = \mathbf{0}$（因 $\mathbf{N}_{\mathbf{X}}\mathbf{X} = \mathbf{0}$）。

故 $\mathbf{M} \triangleq \mathbf{N}_{\mathbf{X}} + \mathbf{P}_{\mathbf{A}}$ 也是对称幂等矩阵，且 $\operatorname{tr}(\mathbf{M}) = \operatorname{tr}(\mathbf{N}_{\mathbf{X}}) + \operatorname{tr}(\mathbf{P}_{\mathbf{A}}) = (n - p) + q$。

因此

$$
\mathbb{E}(\text{RSS}_R) = \mathbb{E}(\boldsymbol{\varepsilon}'\mathbf{M}\boldsymbol{\varepsilon}) = \sigma^2\operatorname{tr}(\mathbf{M}) = (n - p + q)\sigma^2 = [n - \operatorname{rank}(\mathbf{X}) + \operatorname{rank}(\mathbf{A})]\sigma^2.
$$

从而 $\hat{\sigma}^2_R = \dfrac{\text{RSS}_R}{n - p + q}$ 是 $\sigma^2$ 的无偏估计。

### 证明 (3)-(ii)：$\operatorname{Var}(\hat{\sigma}^2_R) \le \operatorname{Var}(\hat{\sigma}^2_{\text{LS}})$

利用随机向量二次型的方差公式（正文 Theorem 1.9）：若 $\varepsilon_1, \dots, \varepsilon_n$ 独立同分布，零均值、方差 $\sigma^2$、四阶中心矩 $\mu_4$，则对任意对称矩阵 $\mathbf{B}$，

$$
\operatorname{Var}(\boldsymbol{\varepsilon}'\mathbf{B}\boldsymbol{\varepsilon}) = (\mu_4 - 3\sigma^4)\sum_{i=1}^n b_{ii}^2 + 2\sigma^4\operatorname{tr}(\mathbf{B}^2).
$$

当 $\mu_4 = 3\sigma^4$ 时，第一项消失。分别取对称幂等矩阵 $\mathbf{B} = \mathbf{N}_{\mathbf{X}}$ 与 $\mathbf{B} = \mathbf{M} = \mathbf{N}_{\mathbf{X}} + \mathbf{P}_{\mathbf{A}}$：

- $\operatorname{Var}(\text{RSS}_F) = 2\sigma^4\operatorname{tr}(\mathbf{N}_{\mathbf{X}}^2) = 2\sigma^4\operatorname{tr}(\mathbf{N}_{\mathbf{X}}) = 2(n - p)\sigma^4$，从而
  $$
  \operatorname{Var}(\hat{\sigma}^2_{\text{LS}}) = \frac{2(n - p)\sigma^4}{(n - p)^2} = \frac{2\sigma^4}{n - p}.
  $$
- $\operatorname{Var}(\text{RSS}_R) = 2\sigma^4\operatorname{tr}(\mathbf{M}^2) = 2\sigma^4\operatorname{tr}(\mathbf{M}) = 2(n - p + q)\sigma^4$，从而
  $$
  \operatorname{Var}(\hat{\sigma}^2_R) = \frac{2(n - p + q)\sigma^4}{(n - p + q)^2} = \frac{2\sigma^4}{n - p + q}.
  $$

由于 $q = \operatorname{rank}(\mathbf{A}) \ge 0$，显然有

$$
\operatorname{Var}(\hat{\sigma}^2_{\text{LS}}) = \frac{2\sigma^4}{n - p} \ge \frac{2\sigma^4}{n - p + q} = \operatorname{Var}(\hat{\sigma}^2_R).
$$

证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.3.4 节第 2 题（教材第 105 页，已补全正文 Theorem 4.11）
