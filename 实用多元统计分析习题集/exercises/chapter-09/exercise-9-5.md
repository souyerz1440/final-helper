---
title: 习题 9.5　因子载荷、共同度与因子得分
short_title: 9.5 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

证明不等式(9-19)

提示：因为 $S - \widetilde{L}\widetilde{L}^{\prime} - \widetilde{\Psi}$ 在对角线上为0，

$(S - \widetilde{L}\widetilde{L}^{\prime} - \widetilde{\Psi}$ 元素的平方和） $\leqslant (S - \widetilde{L}\widetilde{L}^{\prime}$ 元素的平方和）

现在， $S-\widetilde{L}\widetilde{L}^{\prime}=\hat{\lambda}_{m+1}\hat{e}_{m+1}\hat{e}_{m+1}^{\prime}+\cdots+\hat{\lambda}_{p}\hat{e}_{p}\hat{e}_{p}^{\prime}=\hat{P}_{(2)}\hat{\Lambda}_{(2)}\hat{P}_{(2)}^{\prime}$ ，其中 $\hat{P}_{(2)}=\left[\hat{e}_{m+1}:\cdots:\hat{e}_{p}\right]$ 且 $\hat{\Lambda}_{(2)}$ 是对角元为 $\hat{\lambda}_{m+1},\cdots,\hat{\lambda}_{p}$ 的对角阵.

利用(A元素的平方和)= $\operatorname{tr}(AA')$ 及 $\operatorname{tr}[\hat{P}_{(2)}\hat{\Lambda}_{(2)}\hat{\Lambda}_{(2)}\hat{P}_{(2)}^{\prime}] = \operatorname{tr}[\hat{\Lambda}_{(2)}\hat{\Lambda}_{(2)}]$ .

### 本题所用公式

**教材式（9-19）**

$$
\big\lVert S-(\widehat L\widehat L^\top+\widehat\Psi)\big\rVert_F^2\le\hat\lambda_{m+1}^2+\cdots+\hat\lambda_p^2
$$

## 答案与解析

### 解题思路

用 $\Sigma \approx LL^{\mathsf T}+\Psi $ 表达共同与特殊变异，$\Psi $ 为对角矩阵。主成分法可由前 m 个特征对构造 $\hat{L}=E_{m}\Lambda _{m}^{1/2}$，再令 $\hat{\psi }_{j}=s_{jj}-\Sigma _{k}\hat{l}_{jk}^{2}$。极大似然法按多元正态模型拟合 L 和 $\Psi $。

比较所留因子累积解释量、残差矩阵和共同度。进行正交旋转时用 $\hat{L}Q$，逐项比较载荷和解释。若要求因子得分，用题目指定的加权最小二乘法或回归法，并保持中心化与尺度一致。

### 参考解答

$\widetilde{\Psi}$ 为对角阵，且 $S - \widetilde{L}\widetilde{L}' - \widetilde{\Psi}$ 的对角元为零，非对角元与 $S - \widetilde{L}\widetilde{L}'$ 相同。因此 $S - \widetilde{L}\widetilde{L}' - \widetilde{\Psi}$ 的元素平方和小于等于 $S - \widetilde{L}\widetilde{L}'$ 的元素平方和。由提示得 $S - \widetilde{L}\widetilde{L}' = \hat{P}_{(2)}\hat{\Lambda}_{(2)}\hat{P}_{(2)}'$，其中 $\hat{P}_{(2)}'\hat{P}_{(2)} = I$，其元素平方和为：

$$
\begin{aligned}
\operatorname{tr}\!\left[\hat{P}_{(2)}\hat{\Lambda}_{(2)}\hat{P}_{(2)}'\left(\hat{P}_{(2)}\hat{\Lambda}_{(2)}\hat{P}_{(2)}'\right)'\right]
&= \operatorname{tr}\!\left[\hat{P}_{(2)}\hat{\Lambda}_{(2)}\hat{\Lambda}_{(2)}'\hat{P}_{(2)}'\right] \\
&= \operatorname{tr}\!\left[\hat{\Lambda}_{(2)}\hat{\Lambda}_{(2)}'\hat{P}_{(2)}'\hat{P}_{(2)}\right] = \operatorname{tr}\!\left[\hat{\Lambda}_{(2)}^2\right] \\
&= \hat{\lambda}_{m+1}^{2} + \hat{\lambda}_{m+2}^{2} + \cdots + \hat{\lambda}_{p}^{2}
\end{aligned}
$$

因此

$$
(S - \widetilde{L}\widetilde{L}' - \widetilde{\Psi} \text{ 的元素平方和}) \leq \hat{\lambda}_{m+1}^{2} + \hat{\lambda}_{m+2}^{2} + \cdots + \hat{\lambda}_{p}^{2}
$$

**来源**　中文教材 PDF 第 424 页 · 英文教材 PDF 第 535 页 · 英文解答 PDF 第 207 页
