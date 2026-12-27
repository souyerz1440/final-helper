---
title: 习题 6.20　习题 6.1、6.2、6.3 与 6.15 的关系模式转换
short_title: 6.20 习题 6.1、6.2、6.3 与 6.15 的关系模式转换
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为下列各题中的 E-R 图分别构造合适的关系模式（relation schemas）：

a. 习题 6.1

b. 习题 6.2

c. 习题 6.3

d. 习题 6.15

::::{dropdown} 查看参考答案与解析

以下各模式中，下划线标示主码（primary key），并同时列出关键外码（foreign key）约束。

### (a) 习题 6.1（汽车保险公司，图 6.101）

- `customer`(<ins>`customer_id`</ins>, `name`, `address`)
- `car`(<ins>`license_no`</ins>, `model`, `customer_id`)
  - 外码：`customer_id` 参照 `customer(customer_id)`，且为 `NOT NULL`（因为多对一联系 `owns` 已合并入 `car`，且每辆车必须属于一位客户）。
- `accident`(<ins>`report_id`</ins>, `date`, `place`)
- `participated`(<ins>`license_no`</ins>, <ins>`report_id`</ins>)
  - 外码：`license_no` 参照 `car(license_no)`；`report_id` 参照 `accident(report_id)`。
- `policy`(<ins>`policy_id`</ins>)
- `covers`(<ins>`license_no`</ins>, <ins>`policy_id`</ins>)
  - 外码：`license_no` 参照 `car(license_no)`；`policy_id` 参照 `policy(policy_id)`。
- `premium_payment`(<ins>`policy_id`</ins>, <ins>`payment_no`</ins>, `due_date`, `amount`, `received_on`)
  - 外码：`policy_id` 参照 `policy(policy_id)`（弱实体集的标识性联系 `payment` 已合并入 `premium_payment`，主码由标识实体主码 `policy_id` 与分辨符 `payment_no` 组成；若按题干补充时间段，还可加入 `period_start, period_end`）。

---

### (b) 习题 6.2（大学考试成绩数据库）

#### 方案 1：对应图 6.102（三元联系）

- `student`(<ins>`student_id`</ins>, `name`, `dept_name`, `tot_cred`)
- `course`(<ins>`course_id`</ins>, `title`, `credits`)
- `section`(<ins>`course_id`</ins>, <ins>`sec_id`</ins>, <ins>`semester`</ins>, <ins>`year`</ins>)
  - 外码：`course_id` 参照 `course(course_id)`（标识性联系 `sec_course` 已合并入弱实体集 `section`）。
- `exam`(<ins>`exam_id`</ins>, `name`, `place`, `time`)
- `exam_marks`(<ins>`student_id`</ins>, <ins>`course_id`</ins>, <ins>`sec_id`</ins>, <ins>`semester`</ins>, <ins>`year`</ins>, <ins>`exam_id`</ins>, `marks`)
  - 外码：`student_id` 参照 `student(student_id)`；`(course_id, sec_id, semester, year)` 参照 `section(course_id, sec_id, semester, year)`；`exam_id` 参照 `exam(exam_id)`。

#### 方案 2：对应图 6.103（仅二元联系 + 多值复合属性）

- `student`(<ins>`student_id`</ins>, `name`, `dept_name`, `tot_cred`)
- `course`(<ins>`course_id`</ins>, `title`, `credits`)
- `section`(<ins>`course_id`</ins>, <ins>`sec_id`</ins>, <ins>`semester`</ins>, <ins>`year`</ins>)
  - 外码：`course_id` 参照 `course(course_id)`。
- `exam_marks`(<ins>`student_id`</ins>, <ins>`course_id`</ins>, <ins>`sec_id`</ins>, <ins>`semester`</ins>, <ins>`year`</ins>)
  - 外码：`student_id` 参照 `student(student_id)`；`(course_id, sec_id, semester, year)` 参照 `section(course_id, sec_id, semester, year)`。
- `exam_marks_value`(<ins>`student_id`</ins>, <ins>`course_id`</ins>, <ins>`sec_id`</ins>, <ins>`semester`</ins>, <ins>`year`</ins>, <ins>`exam_id`</ins>, `marks`)
  - 外码：`(student_id, course_id, sec_id, semester, year)` 参照 `exam_marks(student_id, course_id, sec_id, semester, year)`。

*简化说明*：如果不需要单独记录“某学生注册了某教学班但尚未有任何考试成绩”的状态，可以省去仅含主码的 `exam_marks` 关系，直接保留 `exam_marks_value`（外码分别直接参照 `student` 和 `section`），从而简化模式。

---

### (c) 习题 6.3（运动队得分统计，图 6.104）

- `match`(<ins>`match_id`</ins>, `date`, `stadium`, `opponent`, `own_score`, `opp_score`)
- `player`(<ins>`player_id`</ins>, `name`, `age`)
  - *注*：派生属性 `season_score()` 不作为存储属性出现在关系模式中。
- `played`(<ins>`match_id`</ins>, <ins>`player_id`</ins>, `score`)
  - 外码：`match_id` 参照 `match(match_id)`；`player_id` 参照 `player(player_id)`。

---

### (d) 习题 6.15（医院患者、医生与检查日志）

#### 对应三元联系方案（`solution_for_6.15.png`）

- `patient`(<ins>`patient_id`</ins>, `name`, `phone_number`, `date_of_birth`, `address`, `blood_type`, `allergies`, `medications`, `organ_donor`, `emergency_contact`)
- `medical_doctor`(<ins>`doctor_id`</ins>, `name`, `phone_number`, `date_of_birth`, `address`)
- `tests_and_examinations`(<ins>`test_id`</ins>, `test_type`, `test_result`, `extra_remarks_by_doctor`, `timestamp`)
- `patient_tests`(<ins>`patient_id`</ins>, <ins>`doctor_id`</ins>, <ins>`test_id`</ins>)
  - 外码：`patient_id` 参照 `patient(patient_id)`；`doctor_id` 参照 `medical_doctor(doctor_id)`；`test_id` 参照 `tests_and_examinations(test_id)`。

（若采用习题 6.15 中的弱实体集方案，则 `tests_and_examinations` 合并了与 `patient` 的标识性联系，模式为 `tests_and_examinations`(<ins>`patient_id`</ins>, <ins>`test_no`</ins>, `test_type`, `test_result`, `extra_remarks_by_doctor`, `timestamp`)，并辅以联系表 `conducted_by`(<ins>`patient_id`</ins>, <ins>`test_no`</ins>, <ins>`doctor_id`</ins>)。）

:::{note} 答案复核与订正
社区解答（`dsc-answers`）中存在以下三处错误或疏漏，本文已全部订正：
1. **习题 6.2 图 6.103 的主码错误**：原解答将 `exam_marks_value` 的主码写为 `(student_id, course_id, sec_id, semester, year)`，**漏掉了 `exam_id`**！这会导致同一学生在同一教学班中只能记录一次考试成绩，违背了 6.2(b)“记录学生在不同考试中的成绩”的要求。正确的主码必须包含 `exam_id`（即 `(student_id, course_id, sec_id, semester, year, exam_id)`）。
2. **属性名笔误**：在习题 6.1 的 `premium_payment` 中原解答误将 `received_on` 拼写为 `received_no`；在习题 6.2 图 6.103 的 `exam_marks` 末尾多了一个逗号；在习题 6.15 中将 `extra_remarks_by_doctor` 简写成了 `extra_remarks`。
3. **补全外码约束**：原解答未列出各关系模式的外码约束，本文已逐一补全。
:::

::::

**来源**　社区解答（`dsc-answers`）
