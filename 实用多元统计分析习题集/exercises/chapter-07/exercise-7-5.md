---
title: 习题 7.5　最小二乘、多元回归与诊断
short_title: 7.5 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

证明式(7-50)， $\rho_{Y(Z)}^{2}=1-1/\rho^{YY}$

提示：由式(7-49)和练习4.11可得，

$$
1 - \rho_{Y(\mathbf{Z})}^{2} = \frac{\sigma_{YY} - \boldsymbol{\sigma}_{ZY}' \boldsymbol{\Sigma}_{ZZ}^{-1} \boldsymbol{\sigma}_{ZY}}{\sigma_{YY}} = \frac{|\boldsymbol{\Sigma}_{ZZ}|}{|\boldsymbol{\Sigma}_{ZZ}|} \frac{\left(\sigma_{YY} - \boldsymbol{\sigma}_{ZY}' \boldsymbol{\Sigma}_{ZZ}^{-1} \boldsymbol{\sigma}_{ZY}\right)}{\sigma_{YY}} = \frac{|\boldsymbol{\Sigma}|}{|\boldsymbol{\Sigma}_{ZZ}| \sigma_{YY}}
$$

根据结论2A.8(c)， $\sigma^{YY} = |\Sigma_{ZZ}| / |\Sigma|$ ，其中 $\sigma^{YY}$ 为 $\pmb{\Sigma}^{-1}$ 的第(1,1)位元素。由于（见练习2.23） $\rho = V^{-1/2}\Sigma V^{-1/2}$ 及 $\rho^{-1} = (V^{-1/2}\Sigma V^{-1/2})^{-1} = V^{1/2}\Sigma^{-1}V^{1/2}, \rho^{-1}$ 中第(1,1)位元素为 $\rho^{YY} = \sigma^{YY}\sigma_{YY}$ 。

关联题与数据　[习题 4.11](../chapter-04/exercise-4-11.md) · [习题 2.23](../chapter-02/exercise-2-23.md)

### 本题所用公式

**教材式（7-49）**

$$
\rho_{Y(\mathbf{Z})}^2 = \frac{\boldsymbol{\sigma}_{ZY}'\boldsymbol{\Sigma}_{ZZ}^{-1}\boldsymbol{\sigma}_{ZY}}{\sigma_{YY}}
$$

**教材式（7-50）**

$$
\rho_{Y(\mathbf{Z})}^2 = 1 - \frac{1}{\rho^{YY}}
$$

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

将联合协方差矩阵分块为 $\boldsymbol{\Sigma} = \begin{bmatrix} \sigma_{YY} & \boldsymbol{\sigma}_{ZY}' \\ \boldsymbol{\sigma}_{ZY} & \boldsymbol{\Sigma}_{ZZ} \end{bmatrix}$。由分块矩阵行列式公式（习题 4.11），有
$$
|\boldsymbol{\Sigma}| = |\boldsymbol{\Sigma}_{ZZ}|\left(\sigma_{YY} - \boldsymbol{\sigma}_{ZY}'\boldsymbol{\Sigma}_{ZZ}^{-1}\boldsymbol{\sigma}_{ZY}\right).
$$
代入式（7-49）得
$$
1 - \rho_{Y(\mathbf{Z})}^2 = \frac{\sigma_{YY} - \boldsymbol{\sigma}_{ZY}'\boldsymbol{\Sigma}_{ZZ}^{-1}\boldsymbol{\sigma}_{ZY}}{\sigma_{YY}} = \frac{|\boldsymbol{\Sigma}|}{|\boldsymbol{\Sigma}_{ZZ}|\sigma_{YY}}.
$$
再由分块矩阵求逆公式（结论 2A.8(c)），$\boldsymbol{\Sigma}^{-1}$ 的第 $(1,1)$ 位元素为 $\sigma^{YY} = |\boldsymbol{\Sigma}_{ZZ}| / |\boldsymbol{\Sigma}|$，于是
$$
1 - \rho_{Y(\mathbf{Z})}^2 = \frac{1}{\sigma^{YY}\sigma_{YY}}.
$$
另一方面，令 $\mathbf{V}^{1/2} = \operatorname{diag}(\sqrt{\sigma_{YY}}, \sqrt{\sigma_{Z_1 Z_1}}, \dots, \sqrt{\sigma_{Z_r Z_r}})$，由 $\boldsymbol{\rho} = \mathbf{V}^{-1/2}\boldsymbol{\Sigma}\mathbf{V}^{-1/2}$ 得 $\boldsymbol{\rho}^{-1} = \mathbf{V}^{1/2}\boldsymbol{\Sigma}^{-1}\mathbf{V}^{1/2}$，其第 $(1,1)$ 位元素为
$$
\rho^{YY} = \sqrt{\sigma_{YY}}\,\sigma^{YY}\sqrt{\sigma_{YY}} = \sigma^{YY}\sigma_{YY}.
$$
代入上式即得 $1 - \rho_{Y(\mathbf{Z})}^2 = 1/\rho^{YY}$，即 $\rho_{Y(\mathbf{Z})}^2 = 1 - 1/\rho^{YY}$。

**来源**　中文教材 PDF 第 338 页 · 英文教材 PDF 第 425 页 · 英文解答 PDF 第 141 页
