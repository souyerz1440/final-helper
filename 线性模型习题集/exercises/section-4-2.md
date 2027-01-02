---
title: 4.2　最小二乘估计的性质与分布
---

本节共收录 **21 题**（Wu & Wu 15 题 + Montgomery 6 题），涵盖极大似然估计、Gauss-Markov 定理与 BLUE（含线性零函数 LZF 刻画）、$\hat{\beta}_{\text{LS}}$ 与 $\text{RSS}$ 的独立性、UMVUE 与有效性、渐近正态性反例、辛普森悖论的经验版本，以及估计量、拟合值与残差的方差和协方差性质。

## Wu & Wu 习题（15 题）

- [4.2.4(1)　正态线性模型中 $\beta$ 与 $\sigma^2$ 的极大似然估计](section-4-2/exercise-4-2-1.md)
- [4.2.4(2)　证明 $\hat{\beta}_{\text{LS}}$ 与残差平方和 $\text{RSS}$ 相互独立](section-4-2/exercise-4-2-2.md)
- [4.2.4(3)　样本量增大时 $\operatorname{Var}(\hat{\beta}_{\text{LS}})$ 与 $\operatorname{Var}(\hat{\sigma}_{\text{LS}}^2)$ 的单调性](section-4-2/exercise-4-2-3.md)
- [4.2.4(4)　正态假设下 $\hat{\beta}$ 与 $S^2$ 的 UMVUE 性与有效性](section-4-2/exercise-4-2-4.md)
- [4.2.4(5)　违背渐近正态性条件时的反例构造](section-4-2/exercise-4-2-5.md)
- [4.2.4(6)　含测量误差时的密度参数 $\rho$ 极大似然估计](section-4-2/exercise-4-2-6.md)
- [4.2.4(7)　回归系数解释与辛普森悖论的经验版本](section-4-2/exercise-4-2-7.md)
- [4.2.4(8)　线性零函数（LZF）与 BLUE 的充要条件](section-4-2/exercise-4-2-8.md)
- [4.2.4(9)　BLUE 属于拟合值线性空间与 LZF 属于残差线性空间](section-4-2/exercise-4-2-9.md)
- [4.11(3)　一元线性回归中 $\hat{\beta}_0$ 与 $\hat{\beta}_1$ 不相关的充要条件](section-4-2/exercise-4-11-3.md)
- [4.11(4)　无截距二元回归中 $\hat{\beta}_1$ 与 $\hat{\beta}_2$ 独立的充要条件](section-4-2/exercise-4-11-4.md)
- [4.11(5)　正态随机样本均值的最佳线性无偏估计](section-4-2/exercise-4-11-5.md)
- [4.11(6)　残差方差估计 $S^2$ 的方差及最优均方误差缩放估计](section-4-2/exercise-4-11-6.md)
- [4.11(7)　拟合值方差之和 $\sum_{i=1}^n \operatorname{Var}(\hat{Y}_i)=p\sigma^2$](section-4-2/exercise-4-11-7.md)
- [4.11(8)　样本均值 $\bar{Y}$ 与残差平方和的统计独立性](section-4-2/exercise-4-11-8.md)

## Montgomery 精选习题（6 题）

- [M2.25　证明 $\operatorname{Cov}(\hat{\beta}_0,\hat{\beta}_1)=-\bar{x}\sigma^2/S_{xx}$ 与 $\operatorname{Cov}(\bar{y},\hat{\beta}_1)=0$](section-4-2/exercise-m2-25.md)
- [M2.26　证明 $E(\text{MS}_R)=\sigma^2+\beta_1^2 S_{xx}$ 与 $E(\text{MS}_{\text{Res}})=\sigma^2$](section-4-2/exercise-m2-26.md)
- [M2.28　误差方差极大似然估计 $\tilde{\sigma}^2$ 的偏误与大样本性质](section-4-2/exercise-m2-28.md)
- [M2.33　一元回归最小二乘残差方差 $\operatorname{Var}(e_i)$ 的非常数性](section-4-2/exercise-m2-33.md)
- [M2.38　由平方和分解计算误差方差估计 $\hat{\sigma}^2$](section-4-2/exercise-m2-38.md)
- [M3.27　证明拟合值协方差矩阵 $\operatorname{Var}(\hat{\mathbf{y}})=\sigma^2\mathbf{H}$](section-4-2/exercise-m3-27.md)
