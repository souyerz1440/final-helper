---
title: 习题 8.9　主成分、解释方差与得分
short_title: 8.9 主成分、解释方差与得分
---

[第 8 章题目目录](../chapter-08.md)

## 题目

（所有变量相互独立的检验.）

(a) 考虑正态理论似然比检验 $H_{0}$ : $\Sigma$ 为对角阵

$$
\left[ \begin{array}{c c c c} \sigma_ {1 1} & 0 & \dots & 0 \\ 0 & \sigma_ {2 2} & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & \sigma_ {p p} \end{array} \right], \quad \sigma_ {i i} > 0
$$

证明检验为：若

$$
\Lambda = \frac {| \textbf {S} | ^ {n / 2}}{\prod_ {i = 1} ^ {p} s _ {i i} ^ {n / 2}} = | \textbf {R} | ^ {n / 2} <   c
$$

则拒绝 $H_0$

对于大样本， $-2\ln \Lambda$ 近似 $\chi_{p(p - 1) / 2}^2$ 分布. 巴特利特[3]建议检验统计量以 $-2[1 - (2p + 11) / 6n]\ln \Lambda$ 取代 $-2\ln \Lambda$ . 这得出一个改善的 $\chi^2$ 近似. 大样本的 $\alpha$ 临界点为 $\chi_{p(p - 1) / 2}^2(\alpha)$ . 注意，检验 $\Sigma = \Sigma_0$ 与检验 $\rho = I$ 是一样的.

(b) 证明对似然比检验 $H_{0}: \Sigma = \sigma^{2} I$ ，当下式成立则拒绝 $H_{0}$

$$
\Lambda = \frac {| S | ^ {n / 2}}{(\mathrm{tr} (S) / p) ^ {n p / 2}} = \left[ \frac {\prod_ {i = 1} ^ {p} \hat {\lambda} _ {i}}{\left(\frac {1}{p} \sum_ {i = 1} ^ {p} \hat {\lambda} _ {i}\right) ^ {p}} \right] ^ {n / 2} = \left[ \frac {\text {几何均值} \hat {\lambda} _ {i}}{\text {算术均值} \hat {\lambda} _ {i}} \right] ^ {n p / 2} <   c
$$

对大容量样本，巴特利特[3]认为 $-2[1 - (2p^2 + p + 2) / 6pn]\ln \Lambda$ 近似服从 $\chi^{2}_{(p + 2)(p - 1) / 2}$ . 因此，该大样本的 $\alpha$ 临界点是 $\chi^{2}_{(p + 2)(p - 1) / 2}(\alpha)$ . 因为当 $\Sigma = \sigma^2 I$ 时，常数密度的轮廓线是球面，因此这个检验称为球性检验.

提示：

(a) $\max_{\mu, \Sigma} L(\mu, \Sigma)$ 由式(5-10)给出，并且 $\max L(\mu, \Sigma_0)$ 是单变量似然函数的积：

$$
\max _ {\mu , \sigma_ {i}} (2 \pi) ^ {- n / 2} \sigma_ {i i} ^ {- n / 2} \exp \Biggl [ - \sum_ {j = 1} ^ {n} (x _ {j i} - \mu_ {i}) ^ {2} / 2 \sigma_ {i i} \Biggr ]. \text {所以,} \hat {\mu} _ {i} = n ^ {- 1} \sum_ {j = 1} ^ {n} x _ {j i}
$$

且 $\hat{\sigma}_{ii} = (1 / n)\sum_{j = 1}^{n}(x_{ji} - \overline{x}_i)^2.$ 除数 $n$ 在 $\Lambda$ 中抵消，故可用 $S$

(b) 在 $H_0$ 下验证 $\hat{\sigma}^2 = \left[\sum_{j=1}^{n}(x_{j1} - \bar{x}_1)^2 + \dots + \sum_{j=1}^{n}(x_{jp} - \bar{x}_p)^2\right] / np$ .

在统计量中去掉除数 $n$ ，再验证仍然可用 $\pmb{S}$ .利用结论5.2计算 $\chi^2$ 的自由度

### 本题所用公式

**教材式（5-10）**

$$
\max_{\mu,\Sigma}L(\mu,\Sigma)=(2\pi)^{-np/2}\det(\widehat\Sigma)^{-n/2}e^{-np/2},\qquad \widehat\Sigma=(n-1)S/n
$$

## 答案与解析

### 解题思路

按题意使用协方差 S 或相关矩阵 R，将特征值从大到小排列。第 j 个系数为单位特征向量 $e_{j}$，第 j 个方差解释率为 $\lambda _{j}/\sum_k\lambda_k$。

用同一中心化或标准化规则形成数据矩阵，得分为各行乘 $e_{j}$。若要解读变量与成分的关系，可比较载荷及方向，并说明得分图中的组别、离群点或主要变化轴。

### 参考解答

**（a）** 根据式（5-10），

$$
\max_{\boldsymbol{\mu}, \boldsymbol{\Sigma}} L(\boldsymbol{\mu}, \boldsymbol{\Sigma}) = \frac{e^{-\frac{n p}{2}}}{(2 \pi)^{\frac{p n}{2}} \left(\frac{n - 1}{n}\right)^{\frac{p n}{2}} |\mathbf{S}|^{\frac{n}{2}}}
$$

将同一结论分别用于各个变量，得

$$
\max_{\mu_{i}, \sigma_{ii}} L(\mu_{i}, \sigma_{ii}) = \frac{e^{-\frac{n}{2}}}{(2 \pi)^{\frac{n}{2}} \left(\frac{n - 1}{n}\right)^{\frac{n}{2}} s_{ii}^{\frac{n}{2}}}
$$

在 $H_{0}$ 下，

$$
\max_{\boldsymbol{\mu}, \boldsymbol{\Sigma}_{0}} L(\boldsymbol{\mu}, \boldsymbol{\Sigma}_{0}) = \prod_{i = 1}^{p} \max_{\mu_{i}, \sigma_{ii}} L(\mu_{i}, \sigma_{ii}) = \frac{e^{-\frac{n p}{2}}}{(2 \pi)^{\frac{p n}{2}} \left(\frac{n - 1}{n}\right)^{\frac{p n}{2}} \prod_{i = 1}^{p} s_{ii}^{\frac{n}{2}}}
$$

相应的似然比统计量为

$$
\Lambda = \frac{\max_{\boldsymbol{\mu}, \boldsymbol{\Sigma}_{0}} L(\boldsymbol{\mu}, \boldsymbol{\Sigma}_{0})}{\max_{\boldsymbol{\mu}, \boldsymbol{\Sigma}} L(\boldsymbol{\mu}, \boldsymbol{\Sigma})} = \frac{|\mathbf{S}|^{\frac{n}{2}}}{\prod_{i = 1}^{p} s_{ii}^{\frac{n}{2}}} = |\mathbf{R}|^{\frac{n}{2}}
$$

**（b）** 当 $\boldsymbol{\Sigma} = \sigma^2 \mathbf{I}$ 时，应用式（4-16）与（4-17）得

$$
\max_{\boldsymbol{\mu}} L(\boldsymbol{\mu}, \sigma^{2} \mathbf{I}) = \frac{1}{(2 \pi)^{\frac{n p}{2}} (\sigma^{2})^{\frac{n p}{2}}} \exp\!\left\{-\frac{1}{2 \sigma^{2}} \operatorname{tr}\!\left[(n - 1)\mathbf{S}\right]\right\}
$$

在 $\hat{\sigma}^2 = \frac{n-1}{np}\operatorname{tr}(\mathbf{S})$ 处取得极大值，因此

$$
\begin{aligned}
\max_{\boldsymbol{\mu}, \sigma^{2}} L(\boldsymbol{\mu}, \sigma^{2} \mathbf{I}) &= \frac{(n p)^{n p / 2} e^{-n p / 2}}{(2 \pi)^{n p / 2} (n - 1)^{n p / 2} \bigl(\operatorname{tr}(\mathbf{S})\bigr)^{n p / 2}} \\
&= \frac{e^{-n p / 2}}{(2 \pi)^{n p / 2} \left(\frac{n - 1}{n}\right)^{n p / 2} \left(\frac{1}{p} \operatorname{tr}(\mathbf{S})\right)^{n p / 2}}
\end{aligned}
$$

与无约束极大似然值作比即得 $\Lambda = \frac{|\mathbf{S}|^{n/2}}{(\operatorname{tr}(\mathbf{S})/p)^{np/2}}$，结论由此成立。在 $H_0$ 下有 $p$ 个均值参数 $\mu_i$ 和 $1$ 个方差参数 $\sigma^2$，参数空间的维数为 $v_0 = p + 1$。

无约束模型的维数为 $v = p + p(p+1)/2$，所以 $\chi^2$ 的自由度为 $v - v_0 = p(p+1)/2 - 1 = (p+2)(p-1)/2$。
**来源**　中文教材 PDF 第 377 页 · 英文教材 PDF 第 477 页 · 英文解答 PDF 第 173 页
