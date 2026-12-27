---
title: 习题 6.15　医院患者、医生与检查日志的 E-R 图设计
short_title: 6.15 医院患者、医生与检查日志的 E-R 图设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为一家医院构造 E-R 图，该医院包含一组患者（`patient`）和一组医生（`medical_doctor`）。为每位患者关联一份记录其所做过的各项化验和检查（tests and examinations）的日志。

::::{dropdown} 查看参考答案与解析

### 方案一：使用三元联系集

一种可行的 E-R 图如下所示：

![医院患者、医生与检查日志 E-R 图](../assets/ch06/solution_for_6.15.png)

- **实体集**：
  - `Patient`：主码为 `patient_id`，包含姓名 `name`、电话 `phone_number`、出生日期 `date_of_birth`、地址 `address`、血型 `blood_type`、过敏史 `allergies`、用药记录 `medications`、器官捐献意愿 `organ_donor`、紧急联系人 `emergency_contact` 等属性。
  - `MedicalDoctor`：主码为 `doctor_id`，包含姓名 `name`、电话 `phone_number`、出生日期 `date_of_birth`、地址 `address` 等属性。
  - `testsAndExaminations`：主码为 `test_id`，包含检查类型 `test_type`、检查结果 `test_result`、医生备注 `extra_remarks_by_doctor`、时间戳 `timestamp` 等属性。
- **联系集**：
  - `patientTests`：连接 `Patient`、`MedicalDoctor` 和 `testsAndExaminations` 的三元联系集。如果同一条检查模板/群体检查记录可以同时关联多名患者，这种三元联系设计具有一定灵活性。

### 方案二：将检查日志建模为弱实体集（更贴合“患者个人日志”语义）

在绝大多数医院业务中，每一条检查记录（包含具体的 `test_result`、`timestamp`、`extra_remarks_by_doctor`）都唯一隶属于**某一位特定患者**。因此，更严谨的做法是：

1. 将 `testsAndExaminations`（或 `test_log`）建模为依赖于 `Patient` 的**弱实体集**，通过标识性联系 `has_test`（从 `test_log` 到 `Patient` 为多对一且 `test_log` 全部参与）与 `Patient` 关联，分辨符为 `test_no`（或 `timestamp`）。
2. 在 `testsAndExaminations` 与 `MedicalDoctor` 之间建立一个二元联系 `conducted_by`（或多对多，如果一项检查可由多名医生协同完成；或从检查到医生为多对一，如果每项检查由一名主检医生负责）。

这种方案能够从模型层面直接约束每条检查结果日志只属于**唯一一位患者**，语义更加清晰。

::::

**来源**　社区解答（`dsc-answers`）
