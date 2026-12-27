---
title: 习题 11.16　判别规则、先验代价与误判率
short_title: 11.16 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

假定 $x$ 来自以下两个总体之一.

$\pi_{1}$ ：正态，均值 $\mu_{1}$ ，协方差阵 $\Sigma_{1}$

$\pi_{2}$ ：正态，均值 $\pmb{\mu}_{2}$ ，协方差阵 $\pmb{\Sigma}_{2}$

两个密度函数分别记为 $f_{1}(x)$ 和 $f_{2}(x)$ ，给出二次判别量

$$
Q = \ln \left[ \frac {f _ {1} (\boldsymbol {x})}{f _ {2} (\boldsymbol {x})} \right]
$$

的表达式. 如果 $\pmb{\Sigma}_{1} = \pmb{\Sigma}_{2} = \pmb{\Sigma}$ , 验证: $Q$ 变为

$$
(\mu_ {1} - \mu_ {2}) ^ {\prime} \Sigma^ {- 1} x - \frac {1}{2} (\mu_ {1} - \mu_ {2}) ^ {\prime} \Sigma^ {- 1} (\mu_ {1} + \mu_ {2})
$$

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

$$
\begin{aligned}
Q = \ln\left[\frac{f_1(\boldsymbol{x})}{f_2(\boldsymbol{x})}\right] &= -\frac{1}{2}\ln|\boldsymbol{\Sigma}_1| - \frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_1)'\boldsymbol{\Sigma}_1^{-1}(\boldsymbol{x} - \boldsymbol{\mu}_1) \\
&\quad + \frac{1}{2}\ln|\boldsymbol{\Sigma}_2| + \frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}_2^{-1}(\boldsymbol{x} - \boldsymbol{\mu}_2) \\
&= -\frac{1}{2}\boldsymbol{x}'(\boldsymbol{\Sigma}_1^{-1} - \boldsymbol{\Sigma}_2^{-1})\boldsymbol{x} + \boldsymbol{x}'\boldsymbol{\Sigma}_1^{-1}\boldsymbol{\mu}_1 - \boldsymbol{x}'\boldsymbol{\Sigma}_2^{-1}\boldsymbol{\mu}_2 - k,
\end{aligned}
$$

其中

$$
k = \frac{1}{2}\left[\ln\left(\frac{|\boldsymbol{\Sigma}_1|}{|\boldsymbol{\Sigma}_2|}\right) + \boldsymbol{\mu}_1'\boldsymbol{\Sigma}_1^{-1}\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}_2^{-1}\boldsymbol{\mu}_2\right].
$$

当 $\boldsymbol{\Sigma}_1 = \boldsymbol{\Sigma}_2 = \boldsymbol{\Sigma}$ 时，二次项与对数行列式项消去，于是

$$
\begin{aligned}
Q &= \boldsymbol{x}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_1 - \boldsymbol{x}'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_2 - \frac{1}{2}\left(\boldsymbol{\mu}_1'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}^{-1}\boldsymbol{\mu}_2\right) \\
&= (\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}\boldsymbol{x} - \frac{1}{2}(\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}^{-1}(\boldsymbol{\mu}_1 + \boldsymbol{\mu}_2).
\end{aligned}
$$

**来源**　中文教材 PDF 第 519 页 · 英文教材 PDF 第 658 页 · 英文解答 PDF 第 297 页
