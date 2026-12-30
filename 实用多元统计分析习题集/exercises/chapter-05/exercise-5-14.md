---
title: 习题 5.14　单项与 Bonferroni 区间的宽度之比
short_title: 5.14 单项与 Bonferroni 区间的宽度之比
---

[第 5 章题目目录](../chapter-05.md)

## 题目

试建立一个类似于表5.4的新表，表中的元素为(单一 $t$ 区间的宽度)/(庞弗罗尼 $t$ 区间的宽度).

练习 5.15, 5.16 和 5.17 需要用到下面的知识：

人们感兴趣的总体特征通常全部或部分地表现为一些属性,这时总体中的每一个体可用它所具有的属性来描述.为方便起见,通常将属性按它们的存在与否进行数量化编码.若以变量 X 代表某一特定属性,我们便可通过如下定义来区别此种属性的有无:

$$
X = \left\{ \begin{array}{l l} 1 & \text {该属性存在} \\ 0 & \text {该属性不存在} \end{array} \right.
$$

用这种方式,我们就能给性质特征指定数值.

当属性用0—1变量进行数量化编码时，来自我们感兴趣总体的随机样本将导致两种不同计数，每一种代表具有不同特征的样本项目数，如果样本计数很大，不难将产生联合置信表示方法改写得适合于包括比例在内的情形.

考虑这样一种情形：一个具有某种特定属性组合的个体可归入 $q + 1$ 个互斥完备类之一，相应的概率分别为 $p_1, p_2, \dots, p_q, p_{q+1}$ . 因为这些类别包含了所有各种可能性，所以 $p_{q+1} = 1 - (p_1 + p_2 + \dots + p_q)$ . 来自第 $k$ 类的个体对应一个 $[(q+1) \times 1]$ 向量 $[0, \dots, 0, 1, 0, \dots, 0]'$ ，其中 1 出现在第 $k$ 个位置.

我们知道,来自由 $q+1$ 个互斥完备类中的个体组成的总体的样本观测值,其概率分布为多项分布,并有如下结构:

类别：$1,\; 2,\; \dots,\; k,\; \dots,\; q,\; q+1$

结果：

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \\ \vdots \\ 0 \\ 0 \end{bmatrix}, \quad \begin{bmatrix} 0 \\ 1 \\ 0 \\ \vdots \\ 0 \\ 0 \end{bmatrix}, \quad \dots, \quad \begin{bmatrix} 0 \\ \vdots \\ 1 \\ \vdots \\ 0 \\ 0 \end{bmatrix}, \quad \dots, \quad \begin{bmatrix} 0 \\ 0 \\ 0 \\ \vdots \\ 1 \\ 0 \end{bmatrix}, \quad \begin{bmatrix} 0 \\ 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix}
$$

$$
\text{概率（比例）：} \quad p_{1},\quad p_{2},\quad \dots,\quad p_{k},\quad \dots,\quad p_{q},\quad p_{q+1} = 1 - \sum_{i=1}^{q} p_{i}
$$

设 $X_{j}, j=1,2,\cdots,n$ 为来自多项分布总体的一个容量为 $n$ 的随机样本，若样本观测值（个体）来自第 $k$ 类，则 $X_{j}$ 的第 $k$ 个分量 $X_{jk}=1$ ，否则为 0.

随机样本 $X_{1}, X_{2}, \cdots, X_{n}$ 可变换成一个样本比例向量，该向量就前面数据的性质而论是一样本均值向量，故

$$
\hat{\boldsymbol{p}} = \begin{bmatrix} \hat{p}_{1} \\ \hat{p}_{2} \\ \vdots \\ \hat{p}_{q+1} \end{bmatrix} = \frac{1}{n} \sum_{j=1}^{n} \boldsymbol{X}_{j} \quad \text{且} \quad E(\hat{\boldsymbol{p}}) = \boldsymbol{p} = \begin{bmatrix} p_{1} \\ p_{2} \\ \vdots \\ p_{q+1} \end{bmatrix}
$$

及

$$
\operatorname{Cov}(\hat{\boldsymbol{p}}) = \frac{1}{n} \operatorname{Cov}(\boldsymbol{X}_{j}) = \frac{1}{n} \boldsymbol{\Sigma} = \frac{1}{n} \begin{bmatrix} \sigma_{11} & \sigma_{12} & \dots & \sigma_{1,q+1} \\ \sigma_{12} & \sigma_{22} & \dots & \sigma_{2,q+1} \\ \vdots & \vdots & \ddots & \vdots \\ \sigma_{1,q+1} & \sigma_{2,q+1} & \dots & \sigma_{q+1,q+1} \end{bmatrix}
$$

当 $n$ 充分大时，中心极限定理给出 $\hat{\boldsymbol{p}}$ 的近似抽样分布，即有

$$
\sqrt{n}(\hat{\boldsymbol{p}} - \boldsymbol{p}) \text{ 近似服从分布 } N(\boldsymbol{0}, \boldsymbol{\Sigma})
$$

其中 $\boldsymbol{\Sigma}$ 的元素为 $\sigma_{kk} = p_k(1 - p_k)$，$\sigma_{ik} = -p_i p_k$（$i\neq k$）。当 $\sigma_{kk}$ 用 $\hat{\sigma}_{kk} = \hat{p}_k(1 - \hat{p}_k)$ 来估计，$\sigma_{ik}$ 用 $\hat{\sigma}_{ik} = -\hat{p}_i\hat{p}_k$（$i\neq k$）来估计时，正态近似仍有效.

由于每一个体属于且仅属于某一类，故 $X_{q+1,j} = 1 - (X_{1j} + X_{2j} + \dots + X_{qj})$ ，从而 $\hat{p}_{q+1} = 1 - (\hat{p}_1 + \hat{p}_2 + \dots + \hat{p}_q)$ 且 $\hat{\boldsymbol{\Sigma}}$ 的秩为 $q$ . 尽管此时 $\hat{\boldsymbol{\Sigma}}$ 的逆阵不存在，但我们仍可构造所有线性组合 $a^{\prime}p$ 的 $100(1 - \alpha)\%$ 联合置信区间.

结论 设 $X_{1}, X_{2}, \cdots, X_{n}$ 为来自具有 $q+1$ 类的多项分布总体， $P[X_{jk}=1]=p_{k}, k=1, 2, \cdots, q+1, j=1, 2, \cdots, n$ ，假如 $n-q$ 充分大，那么，对所有线性组合 $a^{\prime}p=a_{1}p_{1}+a_{2}p_{2}+\cdots+a_{q+1}p_{q+1}$ ，其近似的 $100(1-\alpha)\%$ 联合置信区间为

$$
a^{\prime} \hat{p} \pm \sqrt{\chi_{q}^{2}(\alpha)} \sqrt{\frac{a^{\prime} \hat{\Sigma} a}{n}}
$$

其中 $\hat{p} = (1 / n)\sum_{j = 1}^{n}\mathbf{X}_j$ ，且 $\hat{\boldsymbol{\Sigma}} = \{\hat{\sigma}_{ik}\}$ 是一个 $(q + 1)\times (q + 1)$ 矩阵，满足 $\hat{\sigma}_{kk} = \hat{p}_k(1 - \hat{p}_k)$ 与 $\hat{\sigma}_{ik} = -\hat{p}_i\hat{p}_k,i\neq k$ ，而 $\chi_q^2(\alpha)$ 则为自由度为 $q$ 的 $\chi^2$ 分布的上 $100\alpha$ 百分位数.

在此结论中，要求 $n - q$ 充分大可理解为对每一类有 $n\hat{p}_k\geqslant 20.$

在这里,我们仅略微涉及分析分类数据的可能性问题,对这个问题的完整讨论,读者可从文献[1]与文献[4]中得到.

关联题与数据　[习题 5.15](../chapter-05/exercise-5-15.md) · 英文教材表 5.4（PDF 第 239 页）

### 本题所用教材表格

**教材表 5.4 · Bonferroni 区间长度与同时区间长度之比**

| 样本量 | 同时比较 2 项 | 同时比较 4 项 | 同时比较 10 项 |
| --- | --- | --- | --- |
| 15 | .88 | .69 | .29 |
| 25 | .90 | .75 | .48 |
| 50 | .91 | .78 | .58 |
| 100 | .91 | .80 | .62 |
| $\infty$ | .91 | .81 | .66 |

## 答案与解析

::::{dropdown} 查看参考答案与解析

### 由区间宽度消去标准误

对同一个线性组合，单项 95% $t$ 区间宽为 $2t_{n-1;0.975}\mathrm{SE}$。同时保护 $m$ 项时给每项分配双尾错误率 $0.05/m$，所以 Bonferroni 区间宽为 $2t_{n-1;1-0.05/(2m)}\mathrm{SE}$。两者之比为
$$
R(n,m)=\frac{t_{n-1;0.975}}{t_{n-1;1-0.05/(2m)}}.
$$
用表 5.4 相同的样本量和比较项数计算。最后一行用标准正态分位数。

| 样本量 | 2 项 | 4 项 | 10 项 |
| --- | --- | --- | --- |
| 15 | 0.8546 | 0.7489 | 0.6449 |
| 25 | 0.8632 | 0.7643 | 0.6678 |
| 50 | 0.8691 | 0.7749 | 0.6836 |
| 100 | 0.8718 | 0.7799 | 0.6910 |
| $\infty$ | 0.8744 | 0.7847 | 0.6982 |

固定 $n$ 时，保护的项目数越多，Bonferroni 临界值越大，宽度之比越小。

::::

**来源**　中文教材 PDF 第 212 页 · 英文教材 PDF 第 268 页 · 英文解答 PDF 第 84 页
