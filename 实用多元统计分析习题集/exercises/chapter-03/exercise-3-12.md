---
title: 习题 3.12　广义方差与相关矩阵行列式的关系证明
short_title: 3.12 广义方差与相关矩阵行列式的关系证明
---

[第 3 章题目目录](../chapter-03.md)

## 题目

证明 $|\mathbf{S}| = (s_{11}s_{22}\dots s_{pp})|\mathbf{R}|$ .

提示：从式(3-30)， $S=D^{1/2}RD^{1/2}$ . 取行列式得 $|S|=|D^{1/2}||R||D^{1/2}|$ (参考结论2A.11). 再检查 $|D^{1/2}|$ .

### 本题所用公式

**教材式（3-30）**

$$
S=D^{1/2}RD^{1/2}
$$

## 答案与解析

::::{dropdown} 查看参考答案与解析

用 $S=D^{1/2}RD^{1/2}$，其中 $D=\operatorname{diag}(s_{11},\ldots ,s_{pp})$。取行列式，得到 $\operatorname{det}(S)=\operatorname{det}(D^{1/2})^{2} \operatorname{det}(R)=(\prod _{j}s_{jj}) \operatorname{det}(R)$。此处各变量的样本标准差应为正，以定义 R。

::::

**来源**　中文教材 PDF 第 124 页 · 英文教材 PDF 第 89 页
