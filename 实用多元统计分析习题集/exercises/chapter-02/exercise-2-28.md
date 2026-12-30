---
title: 习题 2.28　两个线性组合的协方差
short_title: 2.28 两个线性组合的协方差
---

[第 2 章题目目录](../chapter-02.md)

## 题目

证明

$$
\operatorname{Cov} \left(c_{11} X_{1} + c_{12} X_{2} + \dots + c_{1p} X_{p}, c_{21} X_{1} + c_{22} X_{2} + \dots + c_{2p} X_{p}\right) = c_{1}^{\prime} \Sigma_{X} c_{2}
$$

其中 $c_{1}^{\prime}=\left[c_{11},c_{12},\cdots,c_{1p}\right]$ 及 $c_{2}^{\prime}=\left[c_{21},c_{22},\cdots,c_{2p}\right]$ . 这可以验证如果 $c_{1}\neq c_{2}$ ，式(2-45)中的 $C\Sigma_{X}C^{\prime}$ 的非对角线元素或 $c_{1}=c_{2}$ 时对角线元素是正确的.

提示：由式(2-43)， $Z_{1}-E(Z_{1})=c_{11}(X_{1}-\mu_{1})+\cdots+c_{1p}(X_{p}-\mu_{p})$ 和 $Z_{2}-E(Z_{2})=c_{21}(X_{1}-\mu_{1})+\cdots+c_{2p}(X_{p}-\mu_{p})$ . 因此，

$$
\begin{array}{r l} \mathrm{Cov} (Z _ {1}, Z _ {2}) & = E [ (Z _ {1} - E (Z _ {1})) (Z _ {2} - E (Z _ {2})) ] = E [ (c _ {1 1} (X _ {1} - \mu_ {1}) + \dots \\ & \quad + c _ {1 p} (X _ {p} - \mu_ {p})) (c _ {2 1} (X _ {1} - \mu_ {1}) + c _ {2 2} (X _ {2} - \mu_ {2}) + \dots + c _ {2 p} (X _ {p} - \mu_ {p})) ] \end{array}
$$

乘积

$$
\begin{array}{r l} & (c _ {1 1} (X _ {1} - \mu_ {1}) + c _ {1 2} (X _ {2} - \mu_ {2}) + \dots \\ & \quad + c _ {1 p} (X _ {p} - \mu_ {p})) (c _ {2 1} (X _ {1} - \mu_ {1}) + c _ {2 2} (X _ {2} - \mu_ {2}) + \dots + c _ {2 p} (X _ {p} - \mu_ {p})) \\ & = \left(\sum_ {l = 1} ^ {p} c _ {1 l} (X _ {l} - \mu_ {l})\right) \left(\sum_ {m = 1} ^ {p} c _ {2 m} (X _ {m} - \mu_ {m})\right) \\ & = \sum_ {l = 1} ^ {p} \sum_ {m = 1} ^ {p} c _ {1 l} c _ {2 m} (X _ {l} - \mu_ {l}) (X _ {m} - \mu_ {m}) \end{array}
$$

有期望值

$$
\sum_{l=1}^{p} \sum_{m=1}^{p} c_{1l} c_{2m} \sigma_{lm} = [c_{11}, \dots, c_{1p}] \Sigma [c_{21}, \dots, c_{2p}]^{\prime}
$$

根据矩阵乘法的定义证明最后一步. 对所有元素相同步骤成立.

### 本题所用公式

**教材式（2-43）**

$$
E(c^\top X)=c^\top\mu,\qquad \operatorname{Var}(c^\top X)=c^\top\Sigma c
$$

**教材式（2-45）**

$$
Z=CX,\qquad E(Z)=CE(X),\qquad \operatorname{Cov}(Z)=C\Sigma_X C^\top
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

写 $Z_{1}=c_{1}^{\mathsf T}X$、$Z_{2}=c_{2}^{\mathsf T}X$。中心化后 $Z_{i}-E(Z_{i})=c_{i}^{\mathsf T}(X-\mu )$。相乘并求期望，常量系数提到期望外，得到 $\operatorname{Cov}(Z_{1},Z_{2})=c_{1}^{\mathsf T} E[(X-\mu )(X-\mu )^{\mathsf T}]c_{2}=c_{1}^{\mathsf T}\Sigma c_{2}$。令 $c_{1}=c_{2}$ 就得到方差。

::::

**来源**　中文教材 PDF 第 93 页 · 英文教材 PDF 第 149 页
