---
title: 习题 10.8　典型相关系数、载荷与显著性
short_title: 10.8 典型相关系数、载荷与显著性
---

[第 10 章题目目录](../chapter-10.md)

## 题目

（角测量值的相关系数.）有些观测值，比如风向是由角度表达的.角 $\theta_{2}$ 可用一对值 $\pmb{X}^{(2)} = [\cos (\theta_2),\sin (\theta_2)]'$ 来表示.

(a) 证明 $b^{\prime}X^{(2)} = \sqrt{b_1^2 + b_2^2}\cos (\theta_2 - \beta)$ ，其中 $b_{1} / \sqrt{b_{1}^{2} + b_{2}^{2}} = \cos (\beta)$ 且 $b_{2} / \sqrt{b_{1}^{2} + b_{2}^{2}} = \sin (\beta)$ .

提示： $\cos (\theta_2 - \beta) = \cos (\theta_2)\cos (\beta) + \sin (\theta_2)\sin (\beta).$

(b) 令 $X^{(1)}$ 只有单一成分 $X_{1}^{(1)}$ . 证明单一的典型相关系数为 $\rho_{1}^{*} = \max_{\beta} \operatorname{Corr}(X_{1}^{(1)}, \cos(\theta_{2} - \beta))$ . 挑选典型变量 $V_{1}$ 相当于为角度 $\theta_{2}$ 挑选一个新原点 $\beta$ (约翰逊) 和韦尔利 (Johnson and Wehrly, 见文献[7]).

(c) 令 $X_{1}^{(1)}$ 为臭氧(以百万分之一计)且 $\theta_{2} =$ 风向与北方的夹角. 在威斯康星州密尔沃基城取得的19个观测值, 给出该样本相关系数矩阵

$$
\boldsymbol{R} = \left[\begin{array}{c|c} \boldsymbol{R}_{11} & \boldsymbol{R}_{12} \\ \hline \boldsymbol{R}_{21} & \boldsymbol{R}_{22} \end{array}\right] = \left[\begin{array}{c|cc} 1.0 & 0.166 & 0.694 \\ \hline 0.166 & 1.0 & -0.051 \\ 0.694 & -0.051 & 1.0 \end{array}\right]
$$

求样本典型相关系数 $\hat{\rho_{1}^{*}}$ 和表示新原点 $\hat{\beta}$ 的典型变量 $\hat{V_{1}}$ .

(d) 假设 $X^{(1)}$ 也是角度测量值，形如 $X^{(1)} = [\cos (\theta_1), \sin (\theta_1)]'$ . 又有 $a' X^{(1)} = \sqrt{a_1^2 + a_2^2} \cdot \cos (\theta_1 - \alpha)$ . 证明

$$
\rho_ {1} ^ {*} = \max _ {\alpha , \beta} \operatorname{Corr} (\cos (\theta_ {1} - \alpha), \cos (\theta_ {2} - \beta))
$$

(e) 在早 6:00 和中午 12:00 测出的风向的 21 个观测值给出相关系数矩阵

$$
\cos \left(\theta_ {1}\right) \quad \sin \left(\theta_ {1}\right) \quad \cos \left(\theta_ {2}\right) \quad \sin \left(\theta_ {2}\right)
$$

$$
\boldsymbol{R} = \left[\begin{array}{cc|cc} 1.0 & -0.291 & 0.440 & 0.372 \\ -0.291 & 1.0 & -0.205 & 0.243 \\ \hline 0.440 & -0.205 & 1.0 & 0.181 \\ 0.372 & 0.243 & 0.181 & 1.0 \end{array}\right]
$$

求样本典型相关系数 $\hat{\rho}_{1}^{*}$ 和 $\hat{U}_{1},\hat{V}_{1}$

以下练习可能用到计算机.

## 答案与解析

### 解题思路

将协方差或相关矩阵按两组变量分块。分解白化交叉块 $M=S_{11}^{-1/2} S_{12} S_{22}^{-1/2}$，奇异值是典型相关系数，两侧奇异向量经对应的逆平方根转换为原变量的典型系数。

各组内部验证典型变量单位方差且互不相关。题目若要求显著性，用后续根的 $\prod (1-r_{j}^{2})$ 进行逐步检验；解释时列出变量与典型变量的结构相关，并核对实际关联由哪些变量驱动。

### 参考解答

**（a）** 令 $\cos(\beta) = \dfrac{b_1}{\sqrt{b_1^2 + b_2^2}}$、$\sin(\beta) = \dfrac{b_2}{\sqrt{b_1^2 + b_2^2}}$，则

$$
\mathbf{b}'\mathbf{X}^{(2)} = b_1\cos(\theta_2) + b_2\sin(\theta_2) = \sqrt{b_1^2 + b_2^2}\big[\cos(\theta_2)\cos(\beta) + \sin(\theta_2)\sin(\beta)\big] = \sqrt{b_1^2 + b_2^2}\cos(\theta_2 - \beta)
$$

**（b）** 当 $\mathbf{X}^{(1)} = X_1^{(1)}$ 为一维变量时，第一典型相关系数为

$$
\rho_1^* = \max_{\mathbf{b} \neq \mathbf{0}} \operatorname{Corr}\!\left(X_1^{(1)}, \mathbf{b}'\mathbf{X}^{(2)}\right) = \max_{\beta} \operatorname{Corr}\!\left(X_1^{(1)}, \sqrt{b_1^2 + b_2^2}\cos(\theta_2 - \beta)\right) = \max_{\beta} \operatorname{Corr}\!\left(X_1^{(1)}, \cos(\theta_2 - \beta)\right)
$$

因为正标量因子 $\sqrt{b_1^2 + b_2^2}$ 不改变相关系数，所以确定典型变量 $V_1$ 等价于为角度 $\theta_2$ 选取使相关系数最大的新原点 $\beta$。

**（c）** 由 $\mathbf{R}_{12}\mathbf{R}_{22}^{-1}\mathbf{R}_{21} = 0.52230$，得样本典型相关系数为

$$
\hat{\rho}_1^* = \sqrt{0.52230} = 0.7227 \approx 0.72
$$

单位方差的样本典型变量为

$$
\hat{V}_1 = 0.2794 Z_1^{(2)} + 0.9745 Z_2^{(2)}
$$

（若不作单位方差归一化，仅取比例向量 $\mathbf{R}_{22}^{-1}\mathbf{R}_{21} = [0.2019, 0.7043]'$，其系数恰为 $\hat{\rho}_1^* \approx 0.7227$ 倍，方向相同）。对应的新原点角度为

$$
\hat{\beta} = \arctan\!\left(\frac{0.9745}{0.2794}\right) = \arctan(3.488) \approx 74.0^\circ \approx 1.292\text{ rad}
$$

**（d）** 由（a）可知 $\mathbf{a}'\mathbf{X}^{(1)} = \sqrt{a_1^2 + a_2^2}\cos(\theta_1 - \alpha)$、$\mathbf{b}'\mathbf{X}^{(2)} = \sqrt{b_1^2 + b_2^2}\cos(\theta_2 - \beta)$。因为正标量缩放不影响相关系数，故

$$
\rho_1^* = \max_{\mathbf{a}, \mathbf{b} \neq \mathbf{0}} \operatorname{Corr}\!\left(\mathbf{a}'\mathbf{X}^{(1)}, \mathbf{b}'\mathbf{X}^{(2)}\right) = \max_{\alpha, \beta} \operatorname{Corr}\!\left(\cos(\theta_1 - \alpha), \cos(\theta_2 - \beta)\right)
$$

**（e）** 对 $4 \times 4$ 相关矩阵分块求解，得样本典型相关系数 $\hat{\rho}_1^* = 0.5666 \approx 0.57$（第二典型相关系数 $\hat{\rho}_2^* = 0.3436 \approx 0.34$）。第一对标准化典型变量为

$$
\begin{aligned}
\hat{U}_1 &= 1.0321 Z_1^{(1)} + 0.4584 Z_2^{(1)} \approx 1.03 \cos\theta_1 + 0.46 \sin\theta_1 \\
\hat{V}_1 &= 0.4936 Z_1^{(2)} + 0.7849 Z_2^{(2)} \approx 0.49 \cos\theta_2 + 0.78 \sin\theta_2
\end{aligned}
$$

对应的新原点角度分别为 $\hat{\alpha} = \arctan(0.4584 / 1.0321) \approx 23.95^\circ \approx 0.418\text{ rad}$，$\hat{\beta} = \arctan(0.7849 / 0.4936) \approx 57.84^\circ \approx 1.009\text{ rad}$。

**来源**　中文教材 PDF 第 453 页 · 英文教材 PDF 第 573 页 · 英文解答 PDF 第 271 页
