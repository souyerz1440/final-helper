---
title: 习题 5.18　使用存储过程/函数查询教师授课记录
short_title: 5.18 使用存储过程/函数查询教师授课记录
---

[第 5 章题目目录](../chapter-05.md)

## 题目

使用你所选用数据库系统的存储过程与函数语言，编写一个供大学管理员查询某位教师授课记录的存储过程或函数（注意：大多数数据库系统的语法与教材遵循的 SQL 标准有所不同，必要时请查阅对应系统的在线文档）。具体而言，接收教师 `ID` 作为参数，并按如下格式输出其授课记录：包含**课程所属系名（`dept_name`）、课程编号（`course_id`）、课程名称（`title`）、课程段编号（`sec_id`）、学期（`semester`）、学年（`year`）以及选课总人数（`total_enrollment`）**，并按 `dept_name, course_id, year, semester` 排序；若该教师不存在或从未讲授过任何课程，则输出相应的提示信息。（作为简化版本，也可以假设存在一张符合该模式的结果表并将结果插入其中，而不必处理错误参数值。）

::::{dropdown} 查看参考答案与解析

以下基于 **PostgreSQL（PL/pgSQL）** 实现存储函数 `get_instructor_history(inst_id VARCHAR(5))`：
- 先检查该教师是否存在，若不存在则通过 `RAISE NOTICE` 输出提示并返回空集；
- 使用 `LEFT OUTER JOIN takes` 统计每个课程段的选课人数（确保 0 人选修的课程段也能正确显示为 `0`）；
- 若该教师存在但没有任何授课记录，同样通过 `RAISE NOTICE` 给出提示。

```sql
CREATE OR REPLACE FUNCTION get_instructor_history(inst_id VARCHAR(5))
RETURNS TABLE (
    dept_name        VARCHAR(20),
    course_id        VARCHAR(8),
    course_title     VARCHAR(50),
    sec_id           VARCHAR(8),
    semester         VARCHAR(6),
    year             NUMERIC(4, 0),
    total_enrollment BIGINT
)
LANGUAGE plpgsql
AS $$
BEGIN
    -- 1. 检查教师是否存在
    IF NOT EXISTS (SELECT 1 FROM instructor WHERE ID = inst_id) THEN
        RAISE NOTICE 'No instructor found with ID = %.', inst_id;
        RETURN;
    END IF;

    -- 2. 检查该教师是否讲授过课程
    IF NOT EXISTS (SELECT 1 FROM teaches WHERE ID = inst_id) THEN
        RAISE NOTICE 'Instructor % has not taught any courses.', inst_id;
        RETURN;
    END IF;

    -- 3. 返回按 (dept_name, course_id, year, semester) 排序的授课记录
    RETURN QUERY
    SELECT c.dept_name,
           t.course_id,
           c.title,
           t.sec_id,
           t.semester,
           t.year,
           COUNT(tk.ID) AS total_enrollment
    FROM teaches AS t
         JOIN course AS c ON t.course_id = c.course_id
         LEFT OUTER JOIN takes AS tk
           ON t.course_id = tk.course_id
          AND t.sec_id    = tk.sec_id
          AND t.semester  = tk.semester
          AND t.year      = tk.year
    WHERE t.ID = inst_id
    GROUP BY c.dept_name, t.course_id, c.title, t.sec_id, t.semester, t.year
    ORDER BY c.dept_name, t.course_id, t.year, t.semester;
END;
$$;
```

调用方式：

```sql
SELECT * FROM get_instructor_history('10101');
```

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）的 PostgreSQL 实现存在四处问题，此处已全部修正：
1. **使用内连接丢失 0 人选修的课程段**：原查询对 `takes` 使用了 `NATURAL JOIN takes`，若某课程段没有任何学生选修，该课程段会被直接丢弃；应改为 `LEFT OUTER JOIN takes` 并用 `COUNT(tk.ID)` 统计。
2. **返回列类型不匹配**：在 PostgreSQL 中 `COUNT(...)` 返回 `BIGINT`，而原函数声明 `total_enrollment INTEGER` 会导致类型不匹配错误；且 `dept_name VARCHAR(10)`、`course_id VARCHAR(5)`、`course_title VARCHAR(20)` 与大学模式定义（`VARCHAR(20)`、`VARCHAR(8)`、`VARCHAR(50)`）不符。
3. **未检查教师是否存在或未授课**：原解答使用了纯 `LANGUAGE SQL` 函数（并非题述的 PL/pgSQL），未按题意对“教师不存在”或“从未授课”给出提示信息。
4. **未正确限定 `course.dept_name`**：原查询对中间结果做 `NATURAL JOIN course` 在此处虽无冲突，但显式 `JOIN course ON t.course_id = c.course_id` 更清晰安全。
:::

::::

**来源**　社区解答（`dsc-answers`）
