---
title: 习题 P1　自动柜员机（ATM）与银行中央计算机的应用层协议设计
short_title: P1 自动柜员机（ATM）与银行中央计算机的应用层协议设计
---

[返回第 1 章习题目录](problems.md)

## 题目

设计并描述在自动柜员机（ATM）和银行的中央计算机之间使用的一种应用层协议。你的协议应当允许验证用户卡和口令、查询账目结算（这些都在中央计算机中进行维护）、支取账目（即向用户支付）。你的协议实体应当能够处理取钱时账目中钱不够的常见问题。通过列出自动柜员机和银行中央计算机在报文传输和接收过程中交换的报文和采取的操作来定义你的协议。使用类似于图 1-2 所示的图，拟定在简单无差错取钱情况下该协议的操作。明确地阐述在该协议中关于底层端到端运输服务所做的假设。

::::{dropdown} 查看参考答案与解析

本题为开放性设计题，满足需求的协议方案不唯一。下面给出一种清晰、完整的应用层协议设计：

### 1. 协议报文定义

**ATM 客户端 → 银行中央服务器：**

| 报文格式 | 含义与触发动作 |
| --- | --- |
| `HELO <userid>` | 检测到用户插卡后发送，向服务器提交卡号/用户标识。 |
| `PASSWD <passwd>` | 用户输入密码（PIN）后发送给服务器验证。 |
| `BALANCE` | 用户请求查询账户当前余额。 |
| `WITHDRAWAL <amount>` | 用户请求支取指定金额 `<amount>`。 |
| `BYE` | 用户结束本次会话并退卡。 |

**银行中央服务器 → ATM 客户端：**

| 报文格式 | 含义与触发动作 |
| --- | --- |
| `PASSWD` | 确认卡号有效，提示 ATM 要求用户输入密码。 |
| `OK` | 上一步请求（`PASSWD` 验证或 `WITHDRAWAL` 扣款）成功；若是取款成功，ATM 随即出钞。 |
| `ERR <reason>` | 上一步请求失败（如密码错误或余额不足 `INSUFFICIENT_FUNDS`），ATM 显示错误提示且不出钞。 |
| `AMOUNT <amt>` | 响应 `BALANCE` 请求，返回当前余额 `<amt>` 供 ATM 屏幕显示。 |
| `BYE` | 确认会话结束，ATM 退卡并恢复欢迎界面。 |

### 2. 简单无差错取钱流程示意图

```mermaid
sequenceDiagram
    participant ATM as ATM 客户端
    participant Bank as 银行中央服务器
    ATM->>Bank: HELO <userid>
    Note over Bank: 核验卡号是否有效
    Bank-->>ATM: PASSWD
    ATM->>Bank: PASSWD <passwd>
    Note over Bank: 核验密码
    Bank-->>ATM: OK
    ATM->>Bank: BALANCE
    Bank-->>ATM: AMOUNT <amt>
    ATM->>Bank: WITHDRAWAL <amount>
    Note over Bank: 检查余额充足并扣账
    Bank-->>ATM: OK
    Note over ATM: ATM 出钞给用户
    ATM->>Bank: BYE
    Bank-->>ATM: BYE
```

当账户余额不足时，服务器收到 `WITHDRAWAL <amount>` 后返回 `ERR INSUFFICIENT_FUNDS`，ATM 屏幕提示余额不足且不出钞，随后可继续操作或发送 `BYE` 结束会话。

### 3. 对底层端到端运输服务的假设

1. **可靠且按序交付**：底层运输服务（如 TCP）保证所有报文无差错、不丢失、不重复且按发送顺序送达（避免取款指令重复执行导致重复扣款）。
2. **机密性与完整性保护**：由于涉及银行卡号、密码和金融交易，实际部署需在运输层之上使用 TLS/SSL 加密通道防止窃听与篡改。

::::

**来源**　中文翻译第 8 版第 46 页 · 英文第 9 版第 62 页 · 官方 8e 解答第 6–7 页
