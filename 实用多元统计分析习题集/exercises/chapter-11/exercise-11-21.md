---
title: 习题 11.21　最优判别方向与约束 Rayleigh 商
short_title: 11.21 最优判别方向与约束 Rayleigh 商
---

[第 11 章题目目录](../chapter-11.md)

## 题目

设 $\lambda_{1}\geqslant\lambda_{2}\geqslant\cdots\geqslant\lambda_{s}>0$ 为 $\Sigma^{-1}B_{\mu}$ 的 $s\leqslant\min(g-1,p)$ 个非零特征根，且 $e_{1},e_{2},\cdots,e_{s}$ 为相应的特征向量（标准化为 $e^{\prime}\Sigma e=1$ ）。试证：能使比值

$$
\frac {a ^ {\prime} B _ {\mu} a}{a ^ {\prime} \Sigma a} = \frac {a ^ {\prime} \left[ \sum_ {i = 1} ^ {g} (\mu_ {i} - \mu) (\mu_ {i} - \mu) ^ {\prime} \right] a}{a ^ {\prime} \Sigma a}
$$

最大化的系数向量为 $a_1 = e_1$ 。线性组合 $a_1'X$ 称为第一判别量。证明 $a_2 = e_2$ 在约束 $\operatorname{Cov}(a_1'X, a_2'X) = 0$ 的条件下使上述比值最大化。线性组合 $a_2'X$ 称为第二判别量。如此继续， $a_k = e_k$ 在约束 $0 = \operatorname{Cov}(a_k'X, a_i'X) (i < k)$ 的条件下使上述比值最大化。 $a_k'X$ 称为第 $k$ 判别量。还有 $\operatorname{Var}(a_i'X) = 1, i = 1, \dots, s[\text{见式(11-62)}]$ 。

提示：我们先把这个最大化问题转化为某个已解决的问题。由式(2-20)中的谱分解知 $\boldsymbol{\Sigma} = \boldsymbol{P}'\boldsymbol{\Lambda} \boldsymbol{P}$ ，其中 $\boldsymbol{\Lambda}$ 为对角矩阵，对角元为诸正元素 $\lambda_{i}$ 。令 $\boldsymbol{\Lambda}^{1 / 2}$ 为以 $\sqrt{\lambda_i}$ 为对角元的对角阵。由式(2-22)，对称平方根矩阵 $\boldsymbol{\Sigma}^{1 / 2} = \boldsymbol{P}'\boldsymbol{\Lambda}^{1 / 2}\boldsymbol{P}$ 及其逆 $\boldsymbol{\Sigma}^{-1 / 2} = \boldsymbol{P}'\boldsymbol{\Lambda}^{-1 / 2}\boldsymbol{P}$ 满足 $\boldsymbol{\Sigma}^{1 / 2}\boldsymbol{\Sigma}^{1 / 2} = \boldsymbol{\Sigma}$ ，

$\Sigma^{1/2}\Sigma^{-1/2} = I = \Sigma^{-1/2}\Sigma^{1/2}$ 和 $\Sigma^{-1/2}\Sigma^{-1/2} = \Sigma^{-1}$ . 然后，令

$$
\boldsymbol {u} = \Sigma^ {1 / 2} \boldsymbol {a}
$$

故 $u^{\prime}u = a^{\prime}\Sigma^{1 / 2}\Sigma^{1 / 2}a = a^{\prime}\Sigma a$ ，且 $u^{\prime}\Sigma^{-1 / 2}B_{\mu}\Sigma^{-1 / 2}u = a^{\prime}\Sigma^{1 / 2}\Sigma^{-1 / 2}B_{\mu}\Sigma^{-1 / 2}\Sigma^{1 / 2}a = a^{\prime}B_{\mu}a.$ 因此，上述最大化问题简化为使

$$
\frac {\boldsymbol {u} ^ {\prime} \Sigma^ {- 1 / 2} \boldsymbol {B} _ {\mu} \Sigma^ {- 1 / 2} \boldsymbol {u}}{\boldsymbol {u} ^ {\prime} \boldsymbol {u}}
$$

对 u 最大化的问题. 由式(2-51)知这个比值的最大值为 $\Sigma^{-1/2}B_{\mu}\Sigma^{-1/2}$ 的最大特征值 $\lambda_{1}$ . 当 $u=e_{1}$ (对应 $\lambda_{1}$ 的标准化特征向量) 时出现此最大值. 由于 $e_{1}=u=\Sigma^{1/2}a_{1}$ 或 $a_{1}=\Sigma^{-1/2}e_{1},\operatorname{Var}(a_{1}^{\prime}X)=a_{1}^{\prime}\Sigma a_{1}=e_{1}^{\prime}\Sigma^{-1/2}\Sigma\Sigma^{-1/2}e_{1}=e_{1}^{\prime}\Sigma^{-1/2}\Sigma^{1/2}\Sigma^{1/2}\Sigma^{-1/2}e_{1}=e_{1}^{\prime}e_{1}=1$ . 由式(2-52)知, 当 $u=e_{2}$ (对应于 $\lambda_{2}$ 的标准化特征向量) 时, $u\perp e_{1}$ 使上述比值最大化. 对这个选择我们有 $a_{2}=\Sigma^{-1/2}e_{2}$ 和 $\operatorname{Cov}(a_{2}^{\prime}X,a_{1}^{\prime}X)=a_{2}^{\prime}\Sigma a_{1}=e_{2}^{\prime}\Sigma^{-1/2}\Sigma\Sigma^{-1/2}e_{1}=e_{2}^{\prime}e_{1}=0$ (因 $e_{2}\perp e_{1}$ ). 类似的, $\operatorname{Var}(a_{2}^{\prime}X)=a_{2}^{\prime}\Sigma a_{2}=e_{2}^{\prime}e_{2}=1$ . 对其余判别量可继续按这种方式进行处理. 注意, 若 $\lambda$ 和 e 为 $\Sigma^{-1/2}B_{\mu}\Sigma^{-1/2}$ 的特征值和相应的特征向量, 则有

$$
\boldsymbol {\Sigma} ^ {- 1 / 2} \boldsymbol {B} _ {\mu} \boldsymbol {\Sigma} ^ {- 1 / 2} e = \lambda e
$$

将两边同时左乘 $\pmb{\Sigma}^{-1 / 2}$ ，得到

$\Sigma^{-1/2}\Sigma^{-1/2}B_{\mu}\Sigma^{-1/2}e = \lambda\Sigma^{-1/2}e$ 或 $\Sigma^{-1}B_{\mu}(\Sigma^{-1/2}e) = \lambda(\Sigma^{-1/2}e)$ . 这样 $\Sigma^{-1}B_{\mu}$ 与 $\Sigma^{-1/2}B_{\mu}\Sigma^{-1/2}$ 有相同特征值，但对应的特征向量与 $\Sigma^{-1/2}e = a$ 成比例.

### 本题所用公式

**教材式（2-20）**

$$
A=P\Lambda P^\top=\sum_{i=1}^k\lambda_i e_i e_i^\top,\qquad P^\top P=I
$$

**教材式（2-22）**

$$
A^{1/2}=P\Lambda^{1/2}P^\top=\sum_{i=1}^p\sqrt{\lambda_i}\,e_i e_i^\top
$$

**教材式（2-51）**

$$
\max_{x\ne0}\frac{x^\top Bx}{x^\top x}=\lambda_1\qquad (x=e_1)
$$

**教材式（2-52）**

$$
\max_{x\ne0,\,x^\top e_1=\cdots=x^\top e_k=0}\frac{x^\top Bx}{x^\top x}=\lambda_{k+1}\qquad (x=e_{k+1})
$$

**教材式（11-62）**

$$
\frac{a^\top Ba}{a^\top Wa},\quad B=\sum_i n_i(\bar x_i-\bar x)(\bar x_i-\bar x)^\top,\quad W=\sum_i\sum_j(x_{ij}-\bar x_i)(x_{ij}-\bar x_i)^\top
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $\boldsymbol{w} = \boldsymbol{\Sigma}^{1/2}\boldsymbol{a}$、$\boldsymbol{B} = \boldsymbol{\Sigma}^{-1/2}\boldsymbol{B}_{\mu}\boldsymbol{\Sigma}^{-1/2}$。原目标变为 $\boldsymbol{w}^{\mathsf T}\boldsymbol{B}\boldsymbol{w}/(\boldsymbol{w}^{\mathsf T}\boldsymbol{w})$。设 $\boldsymbol{B}$ 的正交单位特征向量为 $\boldsymbol{q}_j$。展开 $\boldsymbol{w} = \sum_j c_j \boldsymbol{q}_j$，商为 $\sum_j \lambda_j c_j^2 / \sum_j c_j^2$，最大值 $\lambda_1$ 由 $\boldsymbol{w} = \boldsymbol{q}_1$ 取得。

继续求下一方向时，$\operatorname{Cov}(\boldsymbol{a}^{\mathsf T}\boldsymbol{X}, \boldsymbol{a}_j^{\mathsf T}\boldsymbol{X}) = \boldsymbol{w}^{\mathsf T}\boldsymbol{q}_j$。使它为 0 等价于令前面已选方向上的 $c_j$ 消失，剩余最大根为 $\lambda_k$，由 $\boldsymbol{w} = \boldsymbol{q}_k$ 取得。换回 $\boldsymbol{a}_k = \boldsymbol{\Sigma}^{-1/2}\boldsymbol{q}_k$，此向量是 $\boldsymbol{\Sigma}^{-1}\boldsymbol{B}_{\mu}$ 的对应特征向量，且 $\boldsymbol{a}_k^{\mathsf T}\boldsymbol{\Sigma}\boldsymbol{a}_k = 1$。

::::

**来源**　中文教材 PDF 第 520 页 · 英文教材 PDF 第 659 页
