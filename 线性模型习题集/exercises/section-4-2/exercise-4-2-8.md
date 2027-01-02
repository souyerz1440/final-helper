---
title: 习题 4.2.4(8)　线性零函数（LZF）与 BLUE 的充要条件
short_title: 4.2.4(8) 线性零函数（LZF）与 BLUE 的充要条件
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

（注：本题亦为教材第 4.11 节第 9 题）

在线性回归模型 $(\mathbf{Y}, \mathbf{X}\boldsymbol{\beta}, \sigma^2 \mathbf{I}_n)$（即 $\mathbb{E}(\mathbf{Y}) = \mathbf{X}\boldsymbol{\beta},\ \operatorname{Var}(\mathbf{Y}) = \sigma^2 \mathbf{I}_n$）中，若 $\mathbf{Y}$ 的线性函数 $\mathbf{l}'\mathbf{Y}$ 满足对一切 $\boldsymbol{\beta} \in \mathbb{R}^p$ 均有 $\mathbb{E}(\mathbf{l}'\mathbf{Y}) = 0$（等价于 $\mathbf{l}'\mathbf{X} = \mathbf{0}'$），则称 $\mathbf{l}'\mathbf{Y}$ 为一个**线性零函数（Linear Zero Function, LZF）**。

证明：线性函数 $\mathbf{a}'\mathbf{Y}$ 是其期望 $\mathbb{E}(\mathbf{a}'\mathbf{Y})$ 的最佳线性无偏估计（BLUE），当且仅当 $\mathbf{a}'\mathbf{Y}$ 与每一个线性零函数 $\mathbf{l}'\mathbf{Y}$ 均不相关，即对所有满足 $\mathbf{l}'\mathbf{X} = \mathbf{0}'$ 的向量 $\mathbf{l} \in \mathbb{R}^n$，均有 $\operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) = 0$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

（本题又称 **Lehmann-Scheffé 线性无偏估计特征定理**，参见 Sengupta & Rao (2003) Proposition 4.3.2。）

先注意到：任意与 $\mathbf{a}'\mathbf{Y}$ 同期望的线性无偏估计 $\mathbf{c}'\mathbf{Y}$ 均满足 $\mathbb{E}[(\mathbf{c} - \mathbf{a})'\mathbf{Y}] = 0$（对一切 $\boldsymbol{\beta}$ 成立），即 $\mathbf{l}'\mathbf{Y} \triangleq (\mathbf{c} - \mathbf{a})'\mathbf{Y}$ 是一个 LZF；反之，对任意 LZF $\mathbf{l}'\mathbf{Y}$ 和任意实数 $\lambda \in \mathbb{R}$，$(\mathbf{a} + \lambda \mathbf{l})'\mathbf{Y}$ 都是 $\mathbb{E}(\mathbf{a}'\mathbf{Y})$ 的线性无偏估计。

计算 $(\mathbf{a} + \lambda \mathbf{l})'\mathbf{Y}$ 的方差：

$$
\operatorname{Var}\big((\mathbf{a} + \lambda \mathbf{l})'\mathbf{Y}\big) = \operatorname{Var}(\mathbf{a}'\mathbf{Y}) + 2\lambda \operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) + \lambda^2 \operatorname{Var}(\mathbf{l}'\mathbf{Y}).
$$

### 充分性（$\Longleftarrow$）

假设对一切 LZF $\mathbf{l}'\mathbf{Y}$ 都有 $\operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) = 0$。对 $\mathbb{E}(\mathbf{a}'\mathbf{Y})$ 的任意其他线性无偏估计 $\mathbf{c}'\mathbf{Y}$，令 $\mathbf{l} = \mathbf{c} - \mathbf{a}$，则 $\mathbf{l}'\mathbf{Y}$ 为 LZF，取 $\lambda = 1$ 代入上式得：

$$
\operatorname{Var}(\mathbf{c}'\mathbf{Y}) = \operatorname{Var}(\mathbf{a}'\mathbf{Y}) + 0 + \operatorname{Var}(\mathbf{l}'\mathbf{Y}) \ge \operatorname{Var}(\mathbf{a}'\mathbf{Y}).
$$

因此 $\mathbf{a}'\mathbf{Y}$ 在所有线性无偏估计中方差最小，即为 BLUE。

### 必要性（$\Longrightarrow$）

假设 $\mathbf{a}'\mathbf{Y}$ 是 $\mathbb{E}(\mathbf{a}'\mathbf{Y})$ 的 BLUE，则对任意 LZF $\mathbf{l}'\mathbf{Y}$ 与任意实数 $\lambda \in \mathbb{R}$，均有

$$
f(\lambda) \triangleq \operatorname{Var}\big((\mathbf{a} + \lambda \mathbf{l})'\mathbf{Y}\big) = \operatorname{Var}(\mathbf{a}'\mathbf{Y}) + 2\lambda \operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) + \lambda^2 \operatorname{Var}(\mathbf{l}'\mathbf{Y}) \ge \operatorname{Var}(\mathbf{a}'\mathbf{Y}) = f(0).
$$

这说明二次函数 $f(\lambda)$ 在 $\lambda = 0$ 处取得全局最小值，从而其一阶导数在 $\lambda = 0$ 处必为零：

$$
f'(0) = 2\operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) = 0 \implies \operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) = 0.
$$

（若用判别式亦可直接看出：$\lambda^2 \operatorname{Var}(\mathbf{l}'\mathbf{Y}) + 2\lambda \operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) \ge 0$ 对一切 $\lambda \in \mathbb{R}$ 恒成立，必有 $\operatorname{Cov}(\mathbf{a}'\mathbf{Y}, \mathbf{l}'\mathbf{Y}) = 0$。）

**注**：本证明完全不依赖于 $\operatorname{Var}(\mathbf{Y}) = \sigma^2 \mathbf{I}_n$ 的特殊形式，对一般协方差阵 $\operatorname{Var}(\mathbf{Y}) = \sigma^2\mathbf{V}$ 同样成立！

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 8 题（教材第 97 页）及第 4.11 节第 9 题（教材第 155 页）
