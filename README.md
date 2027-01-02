# Final Helper · 期末复习习题集整合站

将三门核心课程的 MyST Book 习题与解析整合为统一的静态网站，并自动部署至 GitHub Pages：

- **导航首页**：`https://souyerz1440.github.io/final-helper/`
- **实用多元统计分析**（12 章 · 173 题精选）：`https://souyerz1440.github.io/final-helper/multivariate/`
- **线性模型习题集**（Wu & Wu 第 4–5 章 + Montgomery 第 6 版 · 104 题）：`https://souyerz1440.github.io/final-helper/linear-models/`
- **数据库系统概念**（12 章 · 245 题）：`https://souyerz1440.github.io/final-helper/db/`
- **计算机网络：自顶向下方法**（6 章 · 601 题，含 41 道交互题与 208 道自测题）：`https://souyerz1440.github.io/final-helper/network/`
- **金工练习室**（金融工程第 1–8 章 · 81 类参数化计算题 + 26 组概念辨析 + 89 道自测题）：`https://souyerz1440.github.io/final-helper/fineng/`

每本 MyST Book 顶部菜单栏均已配置跨模块导航，支持随时返回导航首页或切换其他课程模块。

## 目录结构

```text
final-helper/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与部署工作流
├── portal/                        # 导航首页（index.html, favicon.svg）
├── scripts/build_site.py          # 统一构建脚本（设置 BASE_URL 并修正交互题路径）
├── start_site.py                  # 本地预览服务器
├── 实用多元统计分析习题集/          # MyST Book 模块 -> /multivariate/
├── 线性模型习题集/                  # MyST Book 模块 -> /linear-models/
├── db-answer/                     # MyST Book 模块 -> /db/
└── 计算机网络习题集/                # MyST Book 模块 -> /network/
```

## 本地构建与预览

```bash
pip install jupyter-book==2.1.6
python scripts/build_site.py --base-path /final-helper --output dist
python start_site.py
```

## GitHub Pages 部署说明

推送到 `main` 分支后，GitHub Actions 会自动构建三个 MyST Book 并发布到 GitHub Pages。
首次部署时请在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。
