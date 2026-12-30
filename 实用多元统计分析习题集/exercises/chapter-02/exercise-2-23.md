---
title: 习题 2.23　协方差矩阵与相关矩阵的转换
short_title: 2.23 协方差矩阵与相关矩阵的转换
---

[第 2 章题目目录](../chapter-02.md)

## 题目

设 $\pmb{\Sigma}$ 是 $p \times p$ 总体协方差矩阵[式(2-32)], $\pmb{\rho}$ 是 $p \times p$ 总体相关矩阵[式(2-34)]和 $V^{1/2}$ 是总体标准差矩阵[式(2-35)]. 证明关系式 $V^{1/2} \rho V^{1/2} = \Sigma$ 和 $\pmb{\rho} = (V^{1/2})^{-1} \Sigma (V^{1/2})^{-1}$ .

### 本题所用公式

**教材式（2-32）**

$$
\Sigma=E[(X-\mu)(X-\mu)^\top]=(\sigma_{ik})_{i,k=1}^p
$$

**教材式（2-34）**

$$
\rho=(\rho_{ik})_{i,k=1}^p,\qquad \rho_{ik}=\frac{\sigma_{ik}}{\sqrt{\sigma_{ii}\sigma_{kk}}},\quad \rho_{ii}=1
$$

**教材式（2-35）**

$$
V^{1/2}=\operatorname{diag}(\sqrt{\sigma_{11}},\ldots,\sqrt{\sigma_{pp}}),\qquad \Sigma=V^{1/2}\rho V^{1/2}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

令 $V^{1/2}=\operatorname{diag}(\sqrt{\sigma_{11}},\ldots,\sqrt{\sigma_{pp}})$，其中 $\sqrt{\sigma_{ii}}>0$。$V^{1/2}\rho V^{1/2}$ 的第 $(i,k)$ 元为 $\sqrt{\sigma_{ii}}\,\rho_{ik}\,\sqrt{\sigma_{kk}}=\sqrt{\sigma_{ii}}\,\frac{\sigma_{ik}}{\sqrt{\sigma_{ii}\sigma_{kk}}}\,\sqrt{\sigma_{kk}}=\sigma_{ik}=\operatorname{Cov}(X_{i},X_{k})$，因而 $V^{1/2}\rho V^{1/2}=\Sigma$。由于各对角元 $\sqrt{\sigma_{ii}}>0$，$V^{1/2}$ 可逆，左右各乘 $(V^{1/2})^{-1}$ 即得 $\rho=(V^{1/2})^{-1}\Sigma(V^{1/2})^{-1}$。

::::

**来源**　中文教材 PDF 第 92 页 · 英文教材 PDF 第 148 页
