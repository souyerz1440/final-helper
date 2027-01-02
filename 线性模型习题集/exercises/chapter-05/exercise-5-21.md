---
title: 习题 5.10(21)　等相关 Student t 变量最大模分布的蒙特卡洛近似算法
short_title: 5.10(21) 等相关 t 变量最大模分布的近似算法
---

[第 5 章题目目录](../chapter-05.md)

## 题目

设 $(T_1, T_2, \dots, T_k)'$ 服从自由度为 $\nu$、均值为 $\mathbf{0}$、且任意两个不同分量均具有相同相关系数 $\rho \ge 0$（更一般地，$-(k-1)^{-1} < \rho < 1$）的多元 Student $t$ 分布，即 $\mathbf{T} = \mathbf{U} / \sqrt{V/\nu}$，其中 $\mathbf{U} \sim N(\mathbf{0}, \mathbf{R})$，$V \sim \chi^2_\nu$ 与 $\mathbf{U}$ 独立，$\mathbf{R} = (1 - \rho)\mathbf{I}_k + \rho\mathbf{1}_k\mathbf{1}_k'$。

设计一个数值/蒙特卡洛算法，用于近似计算最大模随机变量

$$
M = \max_{1 \le i \le k} |T_i|
$$

的分布函数 $F_M(c) = P\left(\max_{1\le i\le k}|T_i| \le c\right)$ 及上 $\alpha$ 分位数 $u^\alpha_{k,\nu,\rho}$。

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 方法一：直接蒙特卡洛模拟（利用因子分解结构，适用于 $\rho \ge 0$）

当 $\rho \ge 0$ 时，等相关正态向量 $\mathbf{U} \sim N(\mathbf{0}, (1-\rho)\mathbf{I}_k + \rho\mathbf{1}_k\mathbf{1}_k')$ 具有极其简洁的**单因子生成表示**：

令 $Z_0, Z_1, \dots, Z_k \stackrel{\text{i.i.d.}}{\sim} N(0, 1)$，则

$$
U_i = \sqrt{1 - \rho}\,Z_i + \sqrt{\rho}\,Z_0, \qquad i = 1, 2, \dots, k
$$

精确满足 $\operatorname{Var}(U_i) = 1$ 且 $\operatorname{Cov}(U_i, U_j) = \rho\ (i \neq j)$！（无需对 $k \times k$ 矩阵做 Cholesky 分解，单次生成复杂度仅为 $O(k)$。）

（若 $-\frac{1}{k-1} < \rho < 0$，则对 $\mathbf{R}$ 做 Cholesky 分解 $\mathbf{R} = \mathbf{L}\mathbf{L}'$，生成 $\mathbf{U} = \mathbf{L}\mathbf{Z}$，$\mathbf{Z} \sim N(\mathbf{0}, \mathbf{I}_k)$。）

**算法步骤**：
1. 设定模拟次数 $B$（例如 $B = 10^5$）。
2. 对 $b = 1, 2, \dots, B$：
   - 独立生成 $Z_0^{(b)}, Z_1^{(b)}, \dots, Z_k^{(b)} \stackrel{\text{i.i.d.}}{\sim} N(0, 1)$，并生成 $V^{(b)} \sim \chi^2_\nu$；
   - 计算 $U_i^{(b)} = \sqrt{1 - \rho}\,Z_i^{(b)} + \sqrt{\rho}\,Z_0^{(b)}$ 与 $T_i^{(b)} = \dfrac{U_i^{(b)}}{\sqrt{V^{(b)}/\nu}}\ (i=1,\dots,k)$；
   - 记录最大模 $M^{(b)} = \max_{1\le i\le k} |T_i^{(b)}|$。
3. **近似分布函数与分位数**：
   - 对任意 $c > 0$，分布函数估计为 $\hat{F}_M(c) = \dfrac{1}{B}\sum_{b=1}^B \mathbf{I}_{\{M^{(b)} \le c\}}$；
   - 将 $\{M^{(1)}, \dots, M^{(B)}\}$ 升序排列为 $M_{(1)} \le \dots \le M_{(B)}$，取第 $\lceil (1-\alpha)B \rceil$ 个顺序统计量作为上 $\alpha$ 分位数 $u^\alpha_{k,\nu,\rho}$ 的近似值。

### 方法二：Rao-Blackwell 化（条件积分降方差法，精度极高）

当 $\rho \ge 0$ 时，固定公共因子 $Z_0 = z$ 与卡方变量 $V = v$（记 $s = \sqrt{v/\nu}$），$T_1, \dots, T_k$ 在条件 $(Z_0 = z, V = v)$ 下**相互独立**！

计算条件概率：

$$
\begin{aligned}
P\big(\max_{1\le i\le k}|T_i| \le c \mid Z_0 = z, V = v\big) &= \prod_{i=1}^k P\big(|U_i| \le c s \mid Z_0 = z\big) \\
&= \left[P\left(\frac{-cs - \sqrt{\rho}\,z}{\sqrt{1-\rho}} \le Z_1 \le \frac{cs - \sqrt{\rho}\,z}{\sqrt{1-\rho}}\right)\right]^k \\
&= \left[\Phi\!\left(\frac{cs - \sqrt{\rho}\,z}{\sqrt{1-\rho}}\right) - \Phi\!\left(\frac{-cs - \sqrt{\rho}\,z}{\sqrt{1-\rho}}\right)\right]^k,
\end{aligned}
$$

其中 $\Phi(\cdot)$ 为标准正态分布函数。因此精确分布函数可化为一个**二维确定性积分**：

$$
F_M(c) = \int_0^\infty \int_{-\infty}^{+\infty} \left[\Phi\!\left(\frac{c\sqrt{v/\nu} - \sqrt{\rho}\,z}{\sqrt{1-\rho}}\right) - \Phi\!\left(\frac{-c\sqrt{v/\nu} - \sqrt{\rho}\,z}{\sqrt{1-\rho}}\right)\right]^k \phi(z)\,f_{\chi^2_\nu}(v)\,\mathrm{d}z\,\mathrm{d}v.
$$

**算法步骤**：
1. 直接使用二维高斯求积（如 Gauss-Hermite 与 Gauss-Laguerre 求积），或仅抽样 $(Z_0^{(b)}, V^{(b)})$ 做 Rao-Blackwell 蒙特卡洛平均：
   $$
   \tilde{F}_M(c) = \frac{1}{B}\sum_{b=1}^B \left[\Phi\!\left(\frac{c\sqrt{V^{(b)}/\nu} - \sqrt{\rho}\,Z_0^{(b)}}{\sqrt{1-\rho}}\right) - \Phi\!\left(\frac{-c\sqrt{V^{(b)}/\nu} - \sqrt{\rho}\,Z_0^{(b)}}{\sqrt{1-\rho}}\right)\right]^k.
   $$
2. 由于 $\tilde{F}_M(c)$ 是关于 $c$ 的严格单调光滑函数，求分位数 $u^\alpha_{k,\nu,\rho}$ 只需用二分法（或 Newton 法）求解方程 $\tilde{F}_M(c) = 1 - \alpha$ 即可。该方法计算量与 $k$ 无关（$O(1)$），且方差远小于直接模拟法。

::::

**来源**　Wu & Wu《An Introduction to Regression Analysis》第 5.10 节第 21 题（教材第 220 页）
