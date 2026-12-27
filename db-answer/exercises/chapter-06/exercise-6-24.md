---
title: 习题 6.24　航空公司预订、航班与座位分配数据库设计
short_title: 6.24 航空公司预订、航班与座位分配数据库设计
---

[第 6 章题目目录](../chapter-06.md)

## 题目

为一家航空公司设计数据库。该数据库必须能够跟踪：**客户及其预订（reservations）**、**航班及其状态（status）**、**各个具体航班上的座位分配（seat assignments）**，以及**未来航班的时刻表与航线安排（schedule and routing）**。

你的设计应包括：E-R 图、一组关系模式，以及包含主码和外码约束在内的约束清单。

::::{dropdown} 查看参考答案与解析

### 1. 需求分析与 E-R 模型设计

航空公司数据库的核心在于区分**航班时刻表/航线（`flight_schedule` / `flight_leg`）** 与**具体某天执飞的航班实例（`flight_instance`）**：
- 同一个航班号（如 `CA101`）按时刻表在每周固定日期执飞固定航线（可包含单段或多段经停航段 `flight_leg`）；
- 而某一天（如 `2026-05-01`）执飞的 `CA101` 是一个具体的**航班实例（`flight_instance`）**，拥有独立的实时状态（准点、延误、取消、已起飞、已到达）、执飞飞机以及乘客座位分配。

据此设计如下核心实体集与联系集（E-R 结构图以 Mermaid 展示）：

```mermaid
erDiagram
    AIRPORT {
        string airport_code PK
        string name
        string city
        string country
    }
    AIRCRAFT {
        string aircraft_id PK
        string model
        int total_seats
    }
    FLIGHT_SCHEDULE {
        string flight_no PK
        string days_of_week
    }
    FLIGHT_LEG {
        string flight_no PK, FK
        int leg_no PK
        string dep_airport FK
        string arr_airport FK
        time sched_dep_time
        time sched_arr_time
    }
    FLIGHT_INSTANCE {
        string flight_no PK, FK
        int leg_no PK, FK
        date flight_date PK
        string aircraft_id FK
        datetime actual_dep_time
        datetime actual_arr_time
        string status
    }
    CUSTOMER {
        string customer_id PK
        string name
        string phone_number
        string email
        string passport_no
    }
    RESERVATION {
        string reservation_id PK
        string customer_id FK
        datetime booking_time
        string booking_status
    }
    SEAT_ASSIGNMENT {
        string flight_no PK, FK
        int leg_no PK, FK
        date flight_date PK, FK
        string seat_no PK
        string reservation_id FK
        string cabin_class
    }

    FLIGHT_SCHEDULE ||--|{ FLIGHT_LEG : "has_leg (1..*)"
    AIRPORT ||--o{ FLIGHT_LEG : "departs_from"
    AIRPORT ||--o{ FLIGHT_LEG : "arrives_at"
    FLIGHT_LEG ||--o{ FLIGHT_INSTANCE : "scheduled_as"
    AIRCRAFT ||--o{ FLIGHT_INSTANCE : "operates"
    CUSTOMER ||--o{ RESERVATION : "makes"
    RESERVATION ||--|{ SEAT_ASSIGNMENT : "includes"
    FLIGHT_INSTANCE ||--o{ SEAT_ASSIGNMENT : "assigns"
```

---

### 2. 关系模式

（下划线标示主码）

1. **机场**：
   `airport`(<ins>`airport_code`</ins>, `name`, `city`, `country`)
2. **飞机**：
   `aircraft`(<ins>`aircraft_id`</ins>, `model`, `total_seats`)
3. **航班时刻表（主航班号）**：
   `flight_schedule`(<ins>`flight_no`</ins>, `days_of_week`)
4. **航班航段与航线（弱实体集，依赖于 `flight_schedule`，支持多段经停/中转航线）**：
   `flight_leg`(<ins>`flight_no`</ins>, <ins>`leg_no`</ins>, `dep_airport`, `arr_airport`, `sched_dep_time`, `sched_arr_time`)
5. **具体航班实例及实时状态（弱实体集，依赖于 `flight_leg`）**：
   `flight_instance`(<ins>`flight_no`</ins>, <ins>`leg_no`</ins>, <ins>`flight_date`</ins>, `aircraft_id`, `actual_dep_time`, `actual_arr_time`, `status`)
6. **客户**：
   `customer`(<ins>`customer_id`</ins>, `name`, `phone_number`, `email`, `passport_no`)
7. **预订订单**：
   `reservation`(<ins>`reservation_id`</ins>, `customer_id`, `booking_time`, `booking_status`)
8. **具体航班的座位分配**：
   `seat_assignment`(<ins>`flight_no`</ins>, <ins>`leg_no`</ins>, <ins>`flight_date`</ins>, <ins>`seat_no`</ins>, `reservation_id`, `cabin_class`)

---

### 3. 主码、外码与其他约束清单

1. **主码约束**：各关系模式中带下划线的属性为主码。
   - `seat_assignment` 以 `(flight_no, leg_no, flight_date, seat_no)` 为主码，从数据库约束层面直接保证**同一具体航班航段的同一个座位不会被分配给两个不同的预订**。
2. **外码约束**：
   - `flight_leg.flight_no` 参照 `flight_schedule(flight_no)`。
   - `flight_leg.dep_airport`、`flight_leg.arr_airport` 均参照 `airport(airport_code)`，且均为 `NOT NULL`。
   - `flight_instance.(flight_no, leg_no)` 参照 `flight_leg(flight_no, leg_no)`。
   - `flight_instance.aircraft_id` 参照 `aircraft(aircraft_id)`。
   - `reservation.customer_id` 参照 `customer(customer_id)`，且为 `NOT NULL`。
   - `seat_assignment.(flight_no, leg_no, flight_date)` 参照 `flight_instance(flight_no, leg_no, flight_date)`。
   - `seat_assignment.reservation_id` 参照 `reservation(reservation_id)`，且为 `NOT NULL`。
3. **检查约束（`CHECK`）与唯一性约束**：
   - `flight_leg`：`CHECK (dep_airport <> arr_airport)`（起飞机场与到达机场不同）。
   - `flight_instance`：`CHECK (status IN ('Scheduled', 'On Time', 'Delayed', 'Boarding', 'Departed', 'Arrived', 'Cancelled'))`。
   - `seat_assignment`：若一个订单在单个航班航段上仅对应一位乘客，可加 `UNIQUE (flight_no, leg_no, flight_date, reservation_id)`；若同一订单可为多名同行乘客订座，则可增加 `passenger_name` 属性。

:::{note} 答案复核与订正
社区解答（`dsc-answers`）仅提供了一个极度简化的三表草图（见下图 `solution_for_6.24.png`：`customer`、`flights`、`reservation`），甚至连作者自己也标注了“This is a very simplistic design”。该草图存在多处严重缺失：
1. **遗漏题目核心需求**：完全未建模**航班状态（status）**、**具体航班的座位分配（seat assignments）**，以及**未来航班的时刻表与航线（schedule and routing）**；
2. **缺少外码与约束清单**：题目明确要求给出包含主码和外码在内的约束清单，原解答未提供外码；
3. **图文属性名不一致**：原图中为 `source/destination/timestamp_source/timestamp_destination`，而文本模式中写成了 `src/dest/timestamp_src/timestamp_dest`。

因此，本文在正文中重新给出了完整、规范的航空公司数据库设计；以下保留原社区草图仅供参考对比：

![社区原简略草图（仅供参考）](../assets/ch06/solution_for_6.24.png)
:::

::::

**来源**　社区解答（`dsc-answers`，已全面重构与补全）
