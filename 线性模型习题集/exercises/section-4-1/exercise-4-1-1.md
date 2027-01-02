---
title: 习题 4.1.3(1)　极小化 g(t) 的一般解
short_title: 4.1.3(1) 极小化 g(t) 的一般解
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

在回归模型 $Y = \mathbf{x}'\boldsymbol{\beta} + \varepsilon$（其中 $\mathbb{E}(\varepsilon)=0,\ \operatorname{Var}(\varepsilon)=\sigma^2$，$\mathbf{x} \in \mathbb{R}^p$ 为固定非零向量）中，正文公式 (4.1.4) 定义了函数：

$$
g(\mathbf{t}) = \mathbb{E}(Y - \mathbf{x}'\mathbf{t})^2 = \operatorname{Var}(\varepsilon) + (\mathbb{E}Y - \mathbf{x}'\mathbf{t})^2 = \sigma^2 + (\mathbf{t} - \boldsymbol{\beta})'\mathbf{x}\mathbf{x}'(\mathbf{t} - \boldsymbol{\beta}), \quad \mathbf{t} \in \mathbb{R}^p.
$$

试求使 $g(\mathbf{t})$ 达到最小值的所有向量 $\mathbf{t}$ 的一般形式。

## 答案与解析

::::{dropdown} 查看参考答案与解析

由定义式 (4.1.4)，有

$$
g(\mathbf{t}) = \sigma^2 + \big[\mathbf{x}'(\mathbf{t} - \boldsymbol{\beta})\big]^2 \ge \sigma^2 = g(\boldsymbol{\beta}).
$$

等号成立（即 $g(\mathbf{t})$ 取得最小值 $\sigma^2$）的充要条件为

$$
\mathbf{x}'(\mathbf{t} - \boldsymbol{\beta}) = 0.
$$

这说明向量 $\mathbf{t} - \boldsymbol{\beta}$ 必须属于 $\mathbf{x}$ 的正交补空间 $\mathcal{M}^{\perp}(\mathbf{x})$。由于 $\mathbf{x} \neq \mathbf{0}$，向 $\mathcal{M}^{\perp}(\mathbf{x})$ 的正交投影矩阵为

$$
\mathbf{N}_{\mathbf{x}} = \mathbf{I}_p - \frac{\mathbf{x}\mathbf{x}'}{\mathbf{x}'\mathbf{x}}.
$$

因此，满足 $\mathbf{x}'(\mathbf{t} - \boldsymbol{\beta}) = 0$ 的向量 $\mathbf{t} - \boldsymbol{\beta}$ 的一般形式为 $\mathbf{N}_{\mathbf{x}}\mathbf{z}$（其中 $\mathbf{z} \in \mathbb{R}^p$ 为任意向量）。从而使 $g(\mathbf{t})$ 极小化的一般解为

$$
\mathbf{t}^* = \boldsymbol{\beta} + \left(\mathbf{I}_p - \frac{1}{\mathbf{x}'\mathbf{x}}\mathbf{x}\mathbf{x}'\right)\mathbf{z}, \quad \forall\, \mathbf{z} \in \mathbb{R}^p.
$$

（若 $\mathbf{x} = \mathbf{0}$，则 $g(\mathbf{t}) \equiv \sigma^2$，任意 $\mathbf{t} \in \mathbb{R}^p$ 均为极小值点。）

**直观意义**：仅凭单次固定设计点 $\mathbf{x}$ 处的期望平方误差，无法唯一识别 $p$ 维参数 $\boldsymbol{\beta}$（当 $p \ge 2$ 时解构成一个 $p-1$ 维超平面），因此需要足够多且使 $\mathbf{X}'\mathbf{X}$ 满秩的观测样本。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.1.3 节第 1 题（教材第 79 页，已补全正文公式 (4.1.4)）
