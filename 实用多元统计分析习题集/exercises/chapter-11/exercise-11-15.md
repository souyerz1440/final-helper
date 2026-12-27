---
title: 习题 11.15　判别规则、先验代价与误判率
short_title: 11.15 判别规则、先验代价与误判率
---

[第 11 章题目目录](../chapter-11.md)

## 题目

设 $f_{1}(x)$ 和 $f_{2}(x)$ 为多元正态分布，均值向量分别为 $\pmb{\mu}_{1}$ 和 $\pmb{\mu}_{2}$ ，协方差矩阵分别为 $\pmb{\Sigma}_{1}$ 和 $\pmb{\Sigma}_{2}$ . 试由式(11-6)导出式(11-27).

### 本题所用公式

**教材式（11-6）**

$$
R_1=\left\{x:\frac{f_1(x)}{f_2(x)}\ge\frac{c(1\mid2)p_2}{c(2\mid1)p_1}\right\},\quad R_2=R_1^c
$$

**教材式（11-27）**

$$
R_2=\left\{x:q_1(x)-q_2(x)<\log\frac{c(1\mid2)p_2}{c(2\mid1)p_1}\right\},\quad q_i(x)=-\tfrac12\bigl[\log\det\Sigma_i+(x-\mu_i)^\top\Sigma_i^{-1}(x-\mu_i)\bigr]
$$

## 答案与解析

### 解题思路

共同协方差时由类内误差合并得到 $S_{p}$，取线性得分 $a^{\mathsf T}x$，$a=S_{p}^{-1}(\bar{x}_{1}-\bar{x}_{2})$。等先验等代价时阈值为 $a^{\mathsf T}(\bar{x}_{1}+\bar{x}_{2})/2$。若题设给出不同的先验或代价，将其写入对数密度比阈值。

若采用组别各自的协方差，用含对数行列式的二次判别规则。将预测类与真实类列成交叉表，说明 APER、留出法或交叉验证用的是哪批观测，再计算相应比例。

### 参考解答

式（11-6）中的分类区域

$$
\frac{f_1(\boldsymbol{x})}{f_2(\boldsymbol{x})} \ge \left[\frac{c(1\mid 2)}{c(2\mid 1)}\frac{p_2}{p_1}\right]
$$

取自然对数后定义相同的区域：

$$
\ln f_1(\boldsymbol{x}) - \ln f_2(\boldsymbol{x}) \ge \ln\left[\frac{c(1\mid 2)}{c(2\mid 1)}\frac{p_2}{p_1}\right].
$$

对于多元正态分布，有

$$
\ln f_i(\boldsymbol{x}) = -\frac{1}{2}\ln|\boldsymbol{\Sigma}_i| - \frac{p}{2}\ln(2\pi) - \frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_i)'\boldsymbol{\Sigma}_i^{-1}(\boldsymbol{x} - \boldsymbol{\mu}_i), \qquad i = 1, 2.
$$

因此

$$
\begin{aligned}
\ln f_1(\boldsymbol{x}) - \ln f_2(\boldsymbol{x}) &= -\frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_1)'\boldsymbol{\Sigma}_1^{-1}(\boldsymbol{x} - \boldsymbol{\mu}_1) + \frac{1}{2}(\boldsymbol{x} - \boldsymbol{\mu}_2)'\boldsymbol{\Sigma}_2^{-1}(\boldsymbol{x} - \boldsymbol{\mu}_2) - \frac{1}{2}\ln\left(\frac{|\boldsymbol{\Sigma}_1|}{|\boldsymbol{\Sigma}_2|}\right) \\
&= -\frac{1}{2}\Big[\boldsymbol{x}'\boldsymbol{\Sigma}_1^{-1}\boldsymbol{x} - 2\boldsymbol{\mu}_1'\boldsymbol{\Sigma}_1^{-1}\boldsymbol{x} + \boldsymbol{\mu}_1'\boldsymbol{\Sigma}_1^{-1}\boldsymbol{\mu}_1 \\
&\qquad - \boldsymbol{x}'\boldsymbol{\Sigma}_2^{-1}\boldsymbol{x} + 2\boldsymbol{\mu}_2'\boldsymbol{\Sigma}_2^{-1}\boldsymbol{x} - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}_2^{-1}\boldsymbol{\mu}_2\Big] - \frac{1}{2}\ln\left(\frac{|\boldsymbol{\Sigma}_1|}{|\boldsymbol{\Sigma}_2|}\right) \\
&= -\frac{1}{2}\boldsymbol{x}'(\boldsymbol{\Sigma}_1^{-1} - \boldsymbol{\Sigma}_2^{-1})\boldsymbol{x} + (\boldsymbol{\mu}_1'\boldsymbol{\Sigma}_1^{-1} - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}_2^{-1})\boldsymbol{x} - k,
\end{aligned}
$$

其中

$$
k = \frac{1}{2}\ln\left(\frac{|\boldsymbol{\Sigma}_1|}{|\boldsymbol{\Sigma}_2|}\right) + \frac{1}{2}\left(\boldsymbol{\mu}_1'\boldsymbol{\Sigma}_1^{-1}\boldsymbol{\mu}_1 - \boldsymbol{\mu}_2'\boldsymbol{\Sigma}_2^{-1}\boldsymbol{\mu}_2\right).
$$

从而得到式（11-27）的二次分类区域。

**来源**　中文教材 PDF 第 519 页 · 英文教材 PDF 第 657 页 · 英文解答 PDF 第 296 页
