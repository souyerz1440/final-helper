---
title: 习题 4.23　由经理角色而非个人用户授予权限的原因
short_title: 4.23 由经理角色而非个人用户授予权限的原因
---

[第 4 章题目目录](../chapter-04.md)

## 题目

解释为什么当一位经理（例如 Satoshi）授予一项权限时，应当由“经理角色”（`manager` role）来执行授权，而不是由个人用户 Satoshi 来执行授权。

::::{dropdown} 查看参考答案与解析

如果授权是由个人用户 Satoshi 直接执行的，那么在授权图（authorization graph）中，所有被授权员工的权限边都将以 Satoshi 为起点。将来如果 Satoshi 离职或调岗，数据库管理员（DBA）撤销 Satoshi 的账户或权限时，**级联撤销**（cascading revocation）会导致所有由 Satoshi 授予过权限的员工一并失去相应的访问权限，从而中断正常业务。

相反，如果通过 `GRANT ... GRANTED BY CURRENT_ROLE` 由 `manager` 角色授予权限，则授权记录归属于 `manager` 角色本身。即使 Satoshi 离开公司并被移出 `manager` 角色，只要 `manager` 角色本身仍保留这些权限，其他员工获得的权限就会继续有效，不受个别人员变动的影响。

::::

**来源**　社区解答（`dsc-answers`）
