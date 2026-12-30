---
title: 习题 9.14　因子载荷、共同度与因子得分
short_title: 9.14 因子载荷、共同度与因子得分
---

[第 9 章题目目录](../chapter-09.md)

## 题目

极大似然因子载荷估计在式(9A-6)中由

$$
\hat{L} = \hat{\Psi}^{1/2} \hat{E} \hat{\Delta}^{1/2}
$$

给出. 对此选择验证

$$
\hat{L}' \hat{\Psi}^{-1} \hat{L} = \hat{\Delta}
$$

其中 $\hat{\Delta}=\tilde{\Lambda}-I$ 是对角阵.

### 本题所用公式

**教材式（9A-6）**

$$
\widehat L=\widehat\Psi^{1/2}\widehat E\widehat\Theta^{1/2}=\widehat\Psi^{1/2}\widehat E(\widehat\Delta-I)^{1/2}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

由于

$$
\hat{\Psi}^{1/2} \hat{\Psi}^{-1} \hat{\Psi}^{1/2} = I, \quad \hat{\Delta}^{1/2} \hat{\Delta}^{1/2} = \hat{\Delta} \quad \text{与} \quad \hat{E}' \hat{E} = I,
$$

$$
\hat{L}' \hat{\Psi}^{-1} \hat{L} = \hat{\Delta}^{1/2} \hat{E}' \hat{\Psi}^{1/2} \hat{\Psi}^{-1} \hat{\Psi}^{1/2} \hat{E} \hat{\Delta}^{1/2} = \hat{\Delta}^{1/2} \hat{E}' \hat{E} \hat{\Delta}^{1/2} = \hat{\Delta}^{1/2} \hat{\Delta}^{1/2} = \hat{\Delta}.
$$

::::

**来源**　中文教材 PDF 第 426 页 · 英文教材 PDF 第 538 页 · 英文解答 PDF 第 212 页
