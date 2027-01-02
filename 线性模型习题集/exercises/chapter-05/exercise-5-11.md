---
title: 习题 5.10(11)　证明复相关系数与样本协方差/相关阵关系的定理 5.4
short_title: 5.10(11) 证明定理 5.4
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设 $(\tilde{\mathbf{x}}_i', Y_i)'\ (i=1,2,\dots,n)$ 是来自随机向量 $(\tilde{\mathbf{x}}', Y)'$ 的样本，其样本协方差矩阵（矩估计）与样本相关系数矩阵分别分块记为

$$
\hat{\boldsymbol{\Sigma}} = \begin{pmatrix} \hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}} & \hat{\boldsymbol{\Sigma}}_{\tilde{x}Y} \\ \hat{\boldsymbol{\Sigma}}_{Y\tilde{x}} & \hat{\Sigma}_{YY} \end{pmatrix} = \frac{1}{n}\begin{pmatrix} \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} & \tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} \\ \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} & \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} \end{pmatrix}, \qquad \hat{\mathbf{R}} = \begin{pmatrix} \hat{\mathbf{R}}_{\tilde{x}\tilde{x}} & \hat{\mathbf{R}}_{\tilde{x}Y} \\ \hat{\mathbf{R}}_{Y\tilde{x}} & 1 \end{pmatrix}.
$$

定义样本条件（残差）方差 $\hat{\Sigma}_{Y\cdot\tilde{x}} = \hat{\Sigma}_{YY} - \hat{\boldsymbol{\Sigma}}_{Y\tilde{x}}\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}}^{-1}\hat{\boldsymbol{\Sigma}}_{\tilde{x}Y}$。证明正文 **Theorem 5.4**：含截距回归模型的样本复决定系数 $R^2$ 满足

$$
R^2 = \frac{\hat{\Sigma}_{YY} - \hat{\Sigma}_{Y\cdot\tilde{x}}}{\hat{\Sigma}_{YY}} = \hat{\mathbf{R}}_{Y\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}\hat{\mathbf{R}}_{\tilde{x}Y} \ge 0.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 第一步：证明 $R^2 = \dfrac{\hat{\Sigma}_{YY} - \hat{\Sigma}_{Y\cdot\tilde{x}}}{\hat{\Sigma}_{YY}}$

对于含截距模型 $\mathbf{Y} = \mathbf{1}_n\beta_0 + \tilde{\mathbf{X}}\boldsymbol{\beta}_c + \boldsymbol{\varepsilon}$，由投影阵的中心化分解（习题 4.3.4(7)）：

$$
\mathbf{P}_{\mathbf{X}} = \mathbf{P}_{\mathbf{1}_n} + \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}, \qquad \mathbf{N}_{\mathbf{X}} = \mathbf{N}_{\mathbf{1}_n} - \mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}.
$$

于是回归平方和与总平方和分别为：

$$
\text{SSR} = \mathbf{Y}'\mathbf{P}_{\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}}\mathbf{Y} = \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}}(\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}})^{-1}\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}, \qquad \text{SST} = \mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y}.
$$

将样本协方差阵的分块定义 $\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\tilde{\mathbf{X}} = n\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}}$，$\tilde{\mathbf{X}}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} = n\hat{\boldsymbol{\Sigma}}_{\tilde{x}Y}$，$\mathbf{Y}'\mathbf{N}_{\mathbf{1}_n}\mathbf{Y} = n\hat{\Sigma}_{YY}$ 代入：

$$
\text{SSR} = (n\hat{\boldsymbol{\Sigma}}_{Y\tilde{x}})(n\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}})^{-1}(n\hat{\boldsymbol{\Sigma}}_{\tilde{x}Y}) = n\,\hat{\boldsymbol{\Sigma}}_{Y\tilde{x}}\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}}^{-1}\hat{\boldsymbol{\Sigma}}_{\tilde{x}Y} = n\big(\hat{\Sigma}_{YY} - \hat{\Sigma}_{Y\cdot\tilde{x}}\big).
$$

因此

$$
R^2 = \frac{\text{SSR}}{\text{SST}} = \frac{n(\hat{\Sigma}_{YY} - \hat{\Sigma}_{Y\cdot\tilde{x}})}{n\hat{\Sigma}_{YY}} = \frac{\hat{\Sigma}_{YY} - \hat{\Sigma}_{Y\cdot\tilde{x}}}{\hat{\Sigma}_{YY}} = \frac{\hat{\boldsymbol{\Sigma}}_{Y\tilde{x}}\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}}^{-1}\hat{\boldsymbol{\Sigma}}_{\tilde{x}Y}}{\hat{\Sigma}_{YY}}.
$$

### 第二步：证明 $R^2 = \hat{\mathbf{R}}_{Y\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}\hat{\mathbf{R}}_{\tilde{x}Y} \ge 0$

记 $\mathbf{D}_{\tilde{x}} = \operatorname{diag}\big(\sqrt{\hat{\Sigma}_{11}}, \dots, \sqrt{\hat{\Sigma}_{p-1,p-1}}\big)$ 为自变量样本标准差构成的对角矩阵，$s_Y = \sqrt{\hat{\Sigma}_{YY}} > 0$ 为 $Y$ 的样本标准差。

由样本相关系数与样本协方差的关系：

$$
\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}} = \mathbf{D}_{\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}\mathbf{D}_{\tilde{x}}, \qquad \hat{\boldsymbol{\Sigma}}_{\tilde{x}Y} = s_Y \mathbf{D}_{\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}Y}, \qquad \hat{\boldsymbol{\Sigma}}_{Y\tilde{x}} = s_Y \hat{\mathbf{R}}_{Y\tilde{x}}\mathbf{D}_{\tilde{x}}.
$$

代入第一步所得表达式：

$$
\begin{aligned}
R^2 &= \frac{1}{s_Y^2}\big(s_Y \hat{\mathbf{R}}_{Y\tilde{x}}\mathbf{D}_{\tilde{x}}\big)\big(\mathbf{D}_{\tilde{x}}^{-1}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}\mathbf{D}_{\tilde{x}}^{-1}\big)\big(s_Y \mathbf{D}_{\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}Y}\big) \\
&= \hat{\mathbf{R}}_{Y\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}\hat{\mathbf{R}}_{\tilde{x}Y}.
\end{aligned}
$$

由于 $\hat{\boldsymbol{\Sigma}}_{\tilde{x}\tilde{x}}$（从而 $\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}$）为正定矩阵，其逆 $\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}$ 也正定，故二次型 $\hat{\mathbf{R}}_{Y\tilde{x}}\hat{\mathbf{R}}_{\tilde{x}\tilde{x}}^{-1}\hat{\mathbf{R}}_{\tilde{x}Y} \ge 0$。证毕。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 11 题（教材第 219 页，已补全正文 Theorem 5.4）
