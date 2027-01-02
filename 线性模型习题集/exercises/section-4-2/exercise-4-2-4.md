---
title: 习题 4.2.4(4)　正态假设下 β̂ 与 S² 的 UMVUE 性与有效性
short_title: 4.2.4(4) β̂ 与 S² 的 UMVUE 性与有效性
---

[4.2 最小二乘估计的性质与分布题目目录](../section-4-2.md)

## 题目

设线性回归模型为 $\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$，误差向量 $\boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}_n)$，且设计矩阵 $\mathbf{X} \in \mathbb{R}^{n \times p}$ 列满秩。记 $\hat{\boldsymbol{\beta}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$，$S^2 = \dfrac{\|\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}\|^2}{n - p}$。证明：

1. $\hat{\boldsymbol{\beta}}$ 与 $S^2$ 分别是 $\boldsymbol{\beta}$ 与 $\sigma^2$ 的一致最小方差无偏估计（UMVUE）；
2. $\hat{\boldsymbol{\beta}}$ 是有效估计量（达到 Cramér-Rao 下界），而 $S^2$ 是渐近有效估计量。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### (1) 证明 $\hat{\boldsymbol{\beta}}$ 与 $S^2$ 为 UMVUE

写出 $\mathbf{Y} \sim N(\mathbf{X}\boldsymbol{\beta}, \sigma^2 \mathbf{I}_n)$ 的密度函数并利用正交分解 $\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2 = \|\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}\|^2 + (\hat{\boldsymbol{\beta}} - \boldsymbol{\beta})'\mathbf{X}'\mathbf{X}(\hat{\boldsymbol{\beta}} - \boldsymbol{\beta}) = (n-p)S^2 + (\hat{\boldsymbol{\beta}} - \boldsymbol{\beta})'\mathbf{X}'\mathbf{X}(\hat{\boldsymbol{\beta}} - \boldsymbol{\beta})$：

$$
\begin{aligned}
f(\mathbf{y}\mid \boldsymbol{\beta}, \sigma^2) &= (2\pi\sigma^2)^{-n/2} \exp\left\{-\frac{1}{2\sigma^2}\left(\mathbf{y}'\mathbf{y} - 2\boldsymbol{\beta}'\mathbf{X}'\mathbf{y} + \boldsymbol{\beta}'\mathbf{X}'\mathbf{X}\boldsymbol{\beta}\right)\right\} \\
&= \exp\left\{\frac{\boldsymbol{\beta}'}{\sigma^2}(\mathbf{X}'\mathbf{y}) - \frac{1}{2\sigma^2}(\mathbf{y}'\mathbf{y}) - \frac{\boldsymbol{\beta}'\mathbf{X}'\mathbf{X}\boldsymbol{\beta}}{2\sigma^2} - \frac{n}{2}\log(2\pi\sigma^2)\right\}.
\end{aligned}
$$

这是一个典型的 $(p+1)$-参数正则指数族分布，其自然参数为 $\boldsymbol{\eta} = \left(\dfrac{\boldsymbol{\beta}'}{\sigma^2},\ -\dfrac{1}{2\sigma^2}\right)'$，自然参数空间 $\mathbb{R}^p \times (-\infty, 0)$ 包含非空开集。因此，

$$
T(\mathbf{Y}) = \big(\mathbf{X}'\mathbf{Y},\ \mathbf{Y}'\mathbf{Y}\big)
$$

是 $(\boldsymbol{\beta}, \sigma^2)$ 的**完备充分统计量**。

又因为 $\hat{\boldsymbol{\beta}} = (\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$ 与 $(n-p)S^2 = \mathbf{Y}'\mathbf{Y} - \mathbf{Y}'\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\mathbf{Y}$ 与 $(\mathbf{X}'\mathbf{Y}, \mathbf{Y}'\mathbf{Y})$ 存在一一对应关系，所以 $(\hat{\boldsymbol{\beta}}, S^2)$ 同样是 $(\boldsymbol{\beta}, \sigma^2)$ 的**完备充分统计量**。

已知 $\mathbb{E}(\hat{\boldsymbol{\beta}}) = \boldsymbol{\beta}$ 且 $\mathbb{E}(S^2) = \sigma^2$（均为无偏估计），且它们分别是完备充分统计量 $(\hat{\boldsymbol{\beta}}, S^2)$ 的函数。由 **Lehmann-Scheffé 定理**，立即得证 $\hat{\boldsymbol{\beta}}$ 与 $S^2$ 分别是 $\boldsymbol{\beta}$ 与 $\sigma^2$ 的 UMVUE。

### (2) 证明 $\hat{\boldsymbol{\beta}}$ 有效，而 $S^2$ 渐近有效

计算对数似然函数 $\ell(\boldsymbol{\beta}, \sigma^2) = -\dfrac{n}{2}\log(2\pi) - \dfrac{n}{2}\log\sigma^2 - \dfrac{1}{2\sigma^2}\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2$ 的一阶与二阶偏导数：

$$
\frac{\partial \ell}{\partial \boldsymbol{\beta}} = \frac{1}{\sigma^2}\mathbf{X}'(\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}), \qquad \frac{\partial \ell}{\partial \sigma^2} = -\frac{n}{2\sigma^2} + \frac{\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2}{2\sigma^4}.
$$

二阶偏导数（Hessian 矩阵）为：

$$
\frac{\partial^2 \ell}{\partial \boldsymbol{\beta}\partial \boldsymbol{\beta}'} = -\frac{1}{\sigma^2}\mathbf{X}'\mathbf{X}, \qquad \frac{\partial^2 \ell}{\partial \boldsymbol{\beta}\partial \sigma^2} = -\frac{1}{\sigma^4}\mathbf{X}'(\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}), \qquad \frac{\partial^2 \ell}{\partial (\sigma^2)^2} = \frac{n}{2\sigma^4} - \frac{\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2}{\sigma^6}.
$$

取负期望即得 Fisher 信息矩阵 $\mathbf{I}(\boldsymbol{\beta}, \sigma^2)$（注意 $\mathbb{E}(\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}) = \mathbf{0}$ 且 $\mathbb{E}\|\mathbf{Y} - \mathbf{X}\boldsymbol{\beta}\|^2 = n\sigma^2$）：

$$
\mathbf{I}(\boldsymbol{\beta}, \sigma^2) = \begin{pmatrix} \dfrac{1}{\sigma^2}\mathbf{X}'\mathbf{X} & \mathbf{0} \\[8pt] \mathbf{0}' & \dfrac{n}{2\sigma^4} \end{pmatrix}.
$$

其逆矩阵给出了参数 $(\boldsymbol{\beta}, \sigma^2)$ 无偏估计的 Cramér-Rao（C-R）方差下界：

$$
\mathbf{I}(\boldsymbol{\beta}, \sigma^2)^{-1} = \begin{pmatrix} \sigma^2(\mathbf{X}'\mathbf{X})^{-1} & \mathbf{0} \\[8pt] \mathbf{0}' & \dfrac{2\sigma^4}{n} \end{pmatrix}.
$$

1. **$\hat{\boldsymbol{\beta}}$ 的有效性**：
   由于 $\operatorname{Var}(\hat{\boldsymbol{\beta}}) = \sigma^2(\mathbf{X}'\mathbf{X})^{-1}$，恰好等于 $\boldsymbol{\beta}$ 对应的 C-R 下界，因此 $\hat{\boldsymbol{\beta}}$ 是**有限样本有效估计量**。

2. **$S^2$ 的渐近有效性**：
   因为 $\dfrac{(n-p)S^2}{\sigma^2} \sim \chi^2_{n-p}$，故
   $$
   \operatorname{Var}(S^2) = \frac{2\sigma^4}{n - p}.
   $$
   在有限样本下，$\operatorname{Var}(S^2) = \dfrac{2\sigma^4}{n-p} > \dfrac{2\sigma^4}{n}$，未达到 C-R 下界；但当 $n \to \infty$（$p$ 固定）时，其效率满足
   $$
   \operatorname{Eff}(S^2) = \frac{\text{CR 下界}}{\operatorname{Var}(S^2)} = \frac{2\sigma^4 / n}{2\sigma^4 / (n - p)} = \frac{n - p}{n} \xrightarrow{n\to\infty} 1.
   $$
   因此 $S^2$ 是**渐近有效估计量**。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 4.2.4 节第 4 题（教材第 96 页）
