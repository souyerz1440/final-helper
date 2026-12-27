---
title: 习题 7.4　最小二乘、多元回归与诊断
short_title: 7.4 最小二乘、多元回归与诊断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

用练习7.3中的加权最小二乘估计量导出如下模型的参数估计表达式： $Y_{j}=\beta z_{j}+\varepsilon_{j}, j=1,2,\cdots,n$ ，其中(a) $\mathrm{Var}(\varepsilon_{j})=\sigma^{2}$ ，(b) $\mathrm{Var}(\varepsilon_{j})=\sigma^{2}z_{j}$ ，及(c) $\mathrm{Var}(\varepsilon_{j})=\sigma^{2}z_{j}^{2}$ 。对不相等的误差方差对 $\hat{\beta}_{w}$ 最佳选择的影响方式作出评论。

关联题与数据　[习题 7.3](../chapter-07/exercise-7-3.md)

## 答案与解析

### 解题思路

建立 $Y=ZB+E$，含截距时给 Z 加一列 1。最小二乘满足 $Z^{\mathsf T}Z \hat{B}=Z^{\mathsf T}Y$，拟合值为 $Z\hat{B}$，残差为 $Y-Z\hat{B}$。用残差交叉乘积 $\hat{E}^{\mathsf T}\hat{E}$ 和误差自由度评估拟合。

需要比较约简模型时，用两模型的残差平方和或残差平方和矩阵构造 F 或 Wilks 检验。点预测为 $z_{0}^{\mathsf T}\hat{B}$。均值响应的方差乘数为 $z_{0}^{\mathsf T}(Z^{\mathsf T}Z)^{-1}z_{0}$，新观测的预测区间或椭圆要再加 1。

对题目要求的残差分析，查看 Q–Q 图、残差对拟合值图和记录顺序图。用杠杆值辅助寻找对回归面影响较大的观测，再说明保留或剔除对拟合和预测的影响。

### 参考解答

设设计矩阵为 $\mathbf{z} = (z_1, z_2, \dots, z_n)'$，响应向量为 $\mathbf{y} = (y_1, y_2, \dots, y_n)'$。

**（a）** 当 $\mathbf{V} = \mathbf{I}$ 时，
$$
\hat{\beta}_{w} = (\mathbf{z}'\mathbf{z})^{-1}\mathbf{z}'\mathbf{y} = \frac{\sum_{j=1}^{n} z_j y_j}{\sum_{j=1}^{n} z_j^2}.
$$

**（b）** 当 $\mathbf{V} = \operatorname{diag}(z_1, \dots, z_n)$ 时，$\mathbf{V}^{-1}$ 为对角矩阵，第 $j$ 个对角元为 $1/z_{j}$，因此
$$
\hat{\beta}_{w} = (\mathbf{z}'\mathbf{V}^{-1}\mathbf{z})^{-1}\mathbf{z}'\mathbf{V}^{-1}\mathbf{y} = \frac{\sum_{j=1}^{n} y_j}{\sum_{j=1}^{n} z_j} = \frac{\bar{y}}{\bar{z}}.
$$

**（c）** 当 $\mathbf{V} = \operatorname{diag}(z_1^2, \dots, z_n^2)$ 时，$\mathbf{V}^{-1}$ 为对角矩阵，第 $j$ 个对角元为 $1/z_{j}^{2}$，因此
$$
\hat{\beta}_{w} = (\mathbf{z}'\mathbf{V}^{-1}\mathbf{z})^{-1}\mathbf{z}'\mathbf{V}^{-1}\mathbf{y} = \frac{1}{n}\sum_{j=1}^{n} \frac{y_j}{z_j}.
$$

**评论**：将三种估计量写成各点斜率 $y_j/z_j$ 的加权平均形式 $\hat{\beta}_w = \sum_{j=1}^n w_j (y_j / z_j)$，其权重 $w_j$ 分别正比于 $z_j^2$、$z_j$ 和 $1$。由此可见，当误差方差随 $z_j$ 增大而增大（异方差）时，加权最小二乘会相应降低大 $z_j$（高方差）观测的权重、提高小 $z_j$（高精度）观测的权重，从而在所有线性无偏估计中获得最小方差。

**来源**　中文教材 PDF 第 338 页 · 英文教材 PDF 第 425 页 · 英文解答 PDF 第 141 页
