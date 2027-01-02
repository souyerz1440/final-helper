---
title: 习题 M3.28　证明帽子矩阵 H 与 I - H 的幂等性
short_title: M3.28 证明 H 与 I - H 的幂等性
---

[4.1 最小二乘估计题目目录](../section-4-1.md)

## 题目

设 $\mathbf{H} = \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'$ 为列满秩设计矩阵 $\mathbf{X}$ 对应的帽子矩阵。证明矩阵 $\mathbf{H}$ 与 $\mathbf{I}_n - \mathbf{H}$ 均为幂等矩阵，即

$$
\mathbf{H}\mathbf{H} = \mathbf{H}, \qquad (\mathbf{I}_n - \mathbf{H})(\mathbf{I}_n - \mathbf{H}) = \mathbf{I}_n - \mathbf{H}.
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

1. **证明 $\mathbf{H}^2 = \mathbf{H}$**：
   $$
   \begin{aligned}
   \mathbf{H}\mathbf{H} &= \big[\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\big]\big[\mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}'\big] \\
   &= \mathbf{X}\underbrace{(\mathbf{X}'\mathbf{X})^{-1}(\mathbf{X}'\mathbf{X})}_{\mathbf{I}_p}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' \\
   &= \mathbf{X}(\mathbf{X}'\mathbf{X})^{-1}\mathbf{X}' = \mathbf{H}.
   \end{aligned}
   $$

2. **证明 $(\mathbf{I}_n - \mathbf{H})^2 = \mathbf{I}_n - \mathbf{H}$**：
   展开并代入 $\mathbf{H}^2 = \mathbf{H}$：
   $$
   \begin{aligned}
   (\mathbf{I}_n - \mathbf{H})(\mathbf{I}_n - \mathbf{H}) &= \mathbf{I}_n - \mathbf{H} - \mathbf{H} + \mathbf{H}\mathbf{H} \\
   &= \mathbf{I}_n - 2\mathbf{H} + \mathbf{H} \\
   &= \mathbf{I}_n - \mathbf{H}.
   \end{aligned}
   $$

（同时显然有 $\mathbf{H}' = \mathbf{H}$ 与 $(\mathbf{I}_n - \mathbf{H})' = \mathbf{I}_n - \mathbf{H}$，故它们分别是向 $\mathcal{M}(\mathbf{X})$ 与 $\mathcal{M}^{\perp}(\mathbf{X})$ 的正交投影矩阵。）

::::

**来源**　Montgomery, Peck & Vining《Introduction to Linear Regression Analysis》（第 6 版）第 3.28 题（教材第 131 页，解答手册第 22–23 页）
