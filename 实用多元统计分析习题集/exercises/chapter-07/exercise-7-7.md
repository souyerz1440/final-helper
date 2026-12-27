---
title: 习题 7.7　最小二乘、多元回归与诊断
short_title: 7.7 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

假定经典回归模型写为

$$
\underset{(n \times 1)}{\mathbf{Y}} = \underset{(n \times (q + 1))}{\mathbf{Z}_{1}} \underset{((q + 1) \times 1)}{\boldsymbol{\beta}_{(1)}} + \underset{(n \times (r - q))}{\mathbf{Z}_{2}} \underset{((r - q) \times 1)}{\boldsymbol{\beta}_{(2)}} + \underset{(n \times 1)}{\boldsymbol{\varepsilon}}
$$

其中秩 $(\mathbf{Z}) = r + 1$ ，意味着秩 $(\mathbf{Z}_1) = q + 1$ ，秩 $(\mathbf{Z}_2) = r - q.$ 若事先确定的参数 $\beta_{(2)}$ 为所关心的参数，证明 $\beta_{(2)}$ 的 $100(1 - \alpha)\%$ 置信域为

$$
\begin{array}{r l} (\hat {\boldsymbol {\beta}} _ {(2)} - \boldsymbol {\beta} _ {(2)}) ^ {\prime} [ \mathbf {Z} _ {2} ^ {\prime} \mathbf {Z} _ {2} - \mathbf {Z} _ {2} ^ {\prime} \mathbf {Z} _ {1} (\mathbf {Z} _ {1} ^ {\prime} \mathbf {Z} _ {1}) ^ {- 1} \mathbf {Z} _ {1} ^ {\prime} \mathbf {Z} _ {2} ] (\hat {\boldsymbol {\beta}} _ {(2)} - \boldsymbol {\beta} _ {(2)}) \\ & \leqslant s ^ {2} (r - q) F _ {r - q, n - r - 1} (\alpha) \end{array}
$$

提示：在练习4.12中，将1和2交换，有

$$
\mathbf {C} ^ {2 2} = \left[ \mathbf {Z} _ {2} ^ {\prime} \mathbf {Z} _ {2} - \mathbf {Z} _ {2} ^ {\prime} \mathbf {Z} _ {1} \left(\mathbf {Z} _ {1} ^ {\prime} \mathbf {Z} _ {1}\right) ^ {- 1} \mathbf {Z} _ {1} ^ {\prime} \mathbf {Z} _ {2} \right] ^ {- 1},
$$

其中 $(\mathbf{Z}'\mathbf{Z})^{-1} = \begin{bmatrix} \mathbf{C}^{11} & \mathbf{C}^{12} \\ \mathbf{C}^{21} & \mathbf{C}^{22} \end{bmatrix}$. 两边同时乘以 $(\mathbf{C}^{22})^{-1/2}$, 并证明 $(\mathbf{C}^{22})^{-1/2}(\hat{\boldsymbol{\beta}}_{(2)} - \boldsymbol{\beta}_{(2)}) / \sigma$ 为 $N(\mathbf{0}, \mathbf{I})$, 故

$$
(\hat {\pmb {\beta}} _ {(2)} - \pmb {\beta} _ {(2)}) ^ {\prime} (\pmb {C} ^ {2 2}) ^ {- 1} (\hat {\pmb {\beta}} _ {(2)} - \pmb {\beta} _ {(2)}) \text{为} \sigma^ {2} \chi_ {r - q} ^ {2}
$$

关联题与数据　[习题 4.12](../chapter-04/exercise-4-12.md)

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

将参数向量与设计矩阵分块为

$$
\boldsymbol{\beta} = \begin{bmatrix} \boldsymbol{\beta}_{(1)} \\ \boldsymbol{\beta}_{(2)} \end{bmatrix} \quad \text{与} \quad \mathbf{Z} = \left[\mathbf{Z}_1 \mid \mathbf{Z}_2\right].
$$

由结论 7.4，$\hat{\boldsymbol{\beta}} = \begin{bmatrix} \hat{\boldsymbol{\beta}}_{(1)} \\ \hat{\boldsymbol{\beta}}_{(2)} \end{bmatrix} = (\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Y} \sim N_{r+1}\left(\boldsymbol{\beta}, \sigma^2(\mathbf{Z}'\mathbf{Z})^{-1}\right)$，且独立于服从 $\sigma^2\chi^{2}_{n-r-1}$ 的 $n\hat{\sigma}^2 = (n-r-1)s^2$。

取边际分布，有 $\hat{\boldsymbol{\beta}}_{(2)} \sim N_{r-q}(\boldsymbol{\beta}_{(2)}, \sigma^2\mathbf{C}^{22})$，其中由分块求逆公式（习题 4.12），
$$
(\mathbf{C}^{22})^{-1} = \mathbf{Z}_2'\mathbf{Z}_2 - \mathbf{Z}_2'\mathbf{Z}_1(\mathbf{Z}_1'\mathbf{Z}_1)^{-1}\mathbf{Z}_1'\mathbf{Z}_2.
$$
令 $\mathbf{W} = (\mathbf{C}^{22})^{-1/2}(\hat{\boldsymbol{\beta}}_{(2)} - \boldsymbol{\beta}_{(2)})/\sigma$，则 $E(\mathbf{W}) = \mathbf{0}$，$\operatorname{Cov}(\mathbf{W}) = (\mathbf{C}^{22})^{-1/2}(\sigma^2\mathbf{C}^{22})(\mathbf{C}^{22})^{-1/2}/\sigma^2 = \mathbf{I}_{r-q}$，即 $\mathbf{W} \sim N_{r-q}(\mathbf{0}, \mathbf{I})$。故
$$
\mathbf{W}'\mathbf{W} = \frac{1}{\sigma^2}(\hat{\boldsymbol{\beta}}_{(2)} - \boldsymbol{\beta}_{(2)})'(\mathbf{C}^{22})^{-1}(\hat{\boldsymbol{\beta}}_{(2)} - \boldsymbol{\beta}_{(2)}) \sim \chi^{2}_{r-q},
$$
且由于 $\hat{\boldsymbol{\beta}}$ 与 $s^2$ 独立，该二次型与 $(n-r-1)s^2/\sigma^2 \sim \chi^2_{n-r-1}$ 相互独立。两独立卡方变量分别除以自由度后取比，即得
$$
\frac{(\hat{\boldsymbol{\beta}}_{(2)} - \boldsymbol{\beta}_{(2)})'\left[\mathbf{Z}_2'\mathbf{Z}_2 - \mathbf{Z}_2'\mathbf{Z}_1(\mathbf{Z}_1'\mathbf{Z}_1)^{-1}\mathbf{Z}_1'\mathbf{Z}_2\right](\hat{\boldsymbol{\beta}}_{(2)} - \boldsymbol{\beta}_{(2)})}{(r - q)s^2} \sim F_{r-q,\, n-r-1}.
$$
由此即得 $\boldsymbol{\beta}_{(2)}$ 的 $100(1-\alpha)\%$ 置信域为题目所给出的不等式。

**来源**　中文教材 PDF 第 338 页 · 英文教材 PDF 第 426 页 · 英文解答 PDF 第 142 页
