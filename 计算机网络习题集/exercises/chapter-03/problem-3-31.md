---
title: 习题 P31　5 个 SampleRTT 下的 EstimatedRTT、DevRTT 与 TimeoutInterval 计算
short_title: P31 5 个 SampleRTT 下的 EstimatedRTT、DevRTT 与 TimeoutInterval 计算
---

[返回第 3 章习题目录](problems.md)

## 题目

假设测量的 5 个 `SampleRTT` 值（参见 3.5.3 节）是 `106 ms`、`120 ms`、`140 ms`、`90 ms` 和 `115 ms`。在获得了每个 `SampleRTT` 值后计算 `EstimatedRTT`，使用 $\alpha = 0.125$ 并且假设在刚获得这 5 个样本之前 `EstimatedRTT` 的值为 `100 ms`。在获得每个样本之后，也计算 `DevRTT`，假设 $\beta = 0.25$，并且假设在刚获得这 5 个样本之前 `DevRTT` 的值为 `5 ms`。最后，在获得这些样本之后计算 TCP 的 `TimeoutInterval`。

::::{dropdown} 查看参考答案与解析

### 迭代公式（$\alpha = 0.125$，$\beta = 0.25$）

$$\text{DevRTT}_{\text{new}} = (1 - \beta)\,\text{DevRTT}_{\text{old}} + \beta\,|\text{SampleRTT} - \text{EstimatedRTT}_{\text{old}}|$$
$$\text{EstimatedRTT}_{\text{new}} = (1 - \alpha)\,\text{EstimatedRTT}_{\text{old}} + \alpha\,\text{SampleRTT}$$
$$\text{TimeoutInterval} = \text{EstimatedRTT}_{\text{new}} + 4 \times \text{DevRTT}_{\text{new}}$$

（注：官方解答手册在计算 `DevRTT` 时使用更新前的 `EstimatedRTT`；若用更新后的 `EstimatedRTT`，数值相差极微。）

### 逐样本详细计算过程

1. **样本 1：`SampleRTT = 106 ms`**
   - $\text{DevRTT} = 0.75 \times 5 + 0.25 \times |106 - 100| = 3.75 + 1.50 = \mathbf{5.25\text{ ms}}$
   - $\text{EstimatedRTT} = 0.875 \times 100 + 0.125 \times 106 = 87.50 + 13.25 = \mathbf{100.75\text{ ms}}$
   - $\text{TimeoutInterval} = 100.75 + 4 \times 5.25 = \mathbf{121.75\text{ ms}}$

2. **样本 2：`SampleRTT = 120 ms`**
   - $\text{DevRTT} = 0.75 \times 5.25 + 0.25 \times |120 - 100.75| = 3.9375 + 4.8125 = \mathbf{8.75\text{ ms}}$
   - $\text{EstimatedRTT} = 0.875 \times 100.75 + 0.125 \times 120 = 88.15625 + 15.00 = \mathbf{103.16\text{ ms}}$
   - $\text{TimeoutInterval} = 103.16 + 4 \times 8.75 = \mathbf{138.16\text{ ms}}$

3. **样本 3：`SampleRTT = 140 ms`**
   - $\text{DevRTT} = 0.75 \times 8.75 + 0.25 \times |140 - 103.16| = 6.5625 + 9.21 = \mathbf{15.77\text{ ms}}$
   - $\text{EstimatedRTT} = 0.875 \times 103.16 + 0.125 \times 140 = 90.265 + 17.50 = \mathbf{107.76\text{ ms}}$
   - $\text{TimeoutInterval} = 107.76 + 4 \times 15.77 = \mathbf{170.84\text{ ms}}$

4. **样本 4：`SampleRTT = 90 ms`**
   - $\text{DevRTT} = 0.75 \times 15.77 + 0.25 \times |90 - 107.76| = 11.8275 + 4.44 = \mathbf{16.27\text{ ms}}$
   - $\text{EstimatedRTT} = 0.875 \times 107.76 + 0.125 \times 90 = 94.29 + 11.25 = \mathbf{105.54\text{ ms}}$
   - $\text{TimeoutInterval} = 105.54 + 4 \times 16.27 = \mathbf{170.62\text{ ms}}$

5. **样本 5：`SampleRTT = 115 ms`**
   - $\text{DevRTT} = 0.75 \times 16.27 + 0.25 \times |115 - 105.54| = 12.2025 + 2.365 = \mathbf{14.57\text{ ms}}$
   - $\text{EstimatedRTT} = 0.875 \times 105.54 + 0.125 \times 115 = 92.3475 + 14.375 = \mathbf{106.72\text{ ms}}$
   - $\text{TimeoutInterval} = 106.72 + 4 \times 14.57 = \mathbf{165.00\text{ ms}}$

### 结果汇总表

| 步数 | `SampleRTT` | `EstimatedRTT` | `DevRTT` | `TimeoutInterval` |
| --- | --- | --- | --- | --- |
| 初始值 | — | 100.00 ms | 5.00 ms | 120.00 ms |
| 样本 1 | 106 ms | 100.75 ms | 5.25 ms | 121.75 ms |
| 样本 2 | 120 ms | 103.16 ms | 8.75 ms | 138.16 ms |
| 样本 3 | 140 ms | 107.76 ms | 15.77 ms | 170.84 ms |
| 样本 4 | 90 ms | 105.54 ms | 16.27 ms | 170.62 ms |
| 样本 5 | 115 ms | 106.72 ms | 14.57 ms | 165.00 ms |

::::

**来源**　中文翻译第 8 版第 193 页 · 英文第 9 版第 254 页 · 官方 8e 解答第 54–55 页
