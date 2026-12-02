# Sandy Cao 作品集网站

https://sandycaodesigner.com 的源代码。纯静态网站（HTML、CSS 和少量 JavaScript），没有构建步骤：把仓库根目录直接部署到 Vercel 即可。

- `index.html` 首页；`work/` 三个案例页；`404.html` 地址不存在时显示的页面
- `assets/site.css` 全站样式；`assets/portfolio.js` 手机菜单和 York 示例练习的交互
- `assets/york/` York 课程作品（PDF 原件和网页用图片）
- `vercel.json` 把 sandycaodesigner.vercel.app 永久跳转到 sandycaodesigner.com（www 的跳转在 Vercel 后台设置）
- `.vercelignore` 不让这份 README 出现在网站上。仓库是公开的，GitHub 上仍然可以看到

---

# 待完成和待确认的事项

截至 2026 年 12 月 2 日。完成一项就从这里删掉。

## 一、最重要：影响求职的内容（需要 Sandy 提供材料）

1. **York：实习和课程的关系。** 页面抬头写的是 "Learning Experience Designer (Internship), Sep 2026 – Apr 2027 (expected)"，但页面上的作品都来自 CSLX1010（Setting the Stage）课程作业。
   - CSLX1010 属于实习、属于证书课程，还是两者都是？证书的正式名称是什么？
   - 实习本身有没有可以展示的作品？去掉敏感信息的截图也可以。如果都不能展示，也请说明。
2. **York：Sandy 和 Christine Brown 各做了什么。** 调查问卷、调查分析、同理心地图、问题陈述、人物画像、旅程地图、LX 画布：每项一句话，写明谁主导、谁修改。再加一个 Sandy 亲自推动的决定和原因，例如把"前 3 分钟"单独设为一步。这段措辞请 Christine 也看一下。
3. **一个真正做出来的学习体验。** 例如 Rise、Storyline、H5P 或 Genially 作品，在 Brightspace、Canvas 或 Google Classroom 里搭建的模块，或者制作的视频。提供截图或 2–3 分钟录屏。
   - 如果没有，可以把 York 那个模块的"前 3 分钟"和风险评估情景做成可点击的原型，需要 Christine 和 ALZN 同意。
4. **Ontario Tech 的真实课程作品。** 这一页现在只有为作品集做的示例。需要 1–2 份真实作品，每份包括：
   - 课程名称和学期、作业要求
   - 提交的活动：说明文字、分组角色、时间安排、评分标准
   - 在 LMS 里搭建的页面截图、制作的媒体
   - 是个人还是小组作业，老师的评语或成绩
5. **TopBuilder 的实际设计过程。** 标题是 "From wireframe to handoff"，但页面上只有成品截图。需要：
   - 3–5 张 Figma 画面：三步表单或厨房清单，从线框到最终版
   - 一轮反馈：谁提了什么，因此改了什么
   - 一张真实的开发交付标注（焦点顺序、选中和错误状态、手机布局），敏感信息可以去掉
   - Sandy 的角色：页面上 5 个功能（房屋选择图、厨房清单、三步表单、3D 厨房、双向评价）各做了什么；全职还是兼职，团队多大
   - 页面上有一句 "Claude Code supported implementation and testing of the browser prototype"：具体指什么，谁做的？
6. **TopBuilder 的 AI 助手。** Sandy 在其中负责什么：界面、回复措辞，还是助手引用的指南内容？如果参与了，可以加进 TopBuilder 案例页，截图可以从演示版里截。

## 二、加分项（有就提供）

- 可以公开引用的反馈：ALZN、老师或 TopBuilder 的书面评价（需要对方同意，并写明姓名和职位），或者成绩
- 一次真实的无障碍检查和修改，附修改前后对比
- 一份 Sandy 独立写的材料：脚本、故事板、引导手册、工作辅助工具、评分标准，或论文节选
- 一份去掉儿童和家庭信息的教学计划：观察 → 目标 → 活动 → 下次怎么改
- York 项目的补充材料：调查问题、情景文本、测验题、工作手册；ALZN 是否会真的制作这个模块
- Algonquin UX 证书的项目：问题、调研、线框、可用性测试、最终画面

## 三、需要确认的事实

- **简历：Tic-Toc Day Care Centre 那份工作的职位名称和日期**，请对照 RECE 注册日期核对。
- **简历源文件**（Word、Google Docs 或 LaTeX）：用来加上 York/ALZN 项目和 Canva，修正上一条，并导出无障碍 PDF。
- **"7+ years"**：简历上的工作从 2018 年 8 月到现在已有 8 年多，要不要改成 "8+ years"？
- **York 证书的正式名称**（简历上写的是 "Certificate coursework in instructional technology and adult learning"），以及要不要放进首页的 Background。
- **York 作品上的署名和错别字**：PDF 和图片上仍是原文件的署名；旅程地图里有两个错别字（"decison"、"princples"）。如果要改，和 Christine 一起在 Canva 里改好后重新导出，再替换 `assets/york/` 里的文件。
- **链接和出处**：Christine Brown 和 ALZN 要不要加链接？LX 画布里引用的 Imagine Canada 和 Carleton University 研究要不要写出处？
- **TopBuilder 表单的叫法**：简历写 "three-step project request form"，网站写 "matching form"。统一用哪个？
- **其他可选信息**：要不要在网站上显示 RECE 注册号和查询链接、GPA（要写明满分）、ECE 文凭、Algonquin 证书的正式名称和日期。
- **www 跳转**：www.sandycaodesigner.com 跳到主域名是在 Vercel 后台设置的，不在代码里，请保持开启。

## 四、需要 Sandy 过目的文案

改版时新增或改写、Sandy 还没确认过的文字：

- 首页
  - 页眉："Instructional designer, Toronto"
  - 红笔批注："Which resources? Do what?"
  - 说明句："A sample instruction from my York case study, rewritten to name one action and where to take it:"
  - 链接："Try the course-entry walkthrough"
  - 标题："Three case studies"、"From teaching to instructional design"、"A 15-minute virtual coffee"
  - York 条目新加的一句话和图片说明
- York 页：标题 "Planning an AI governance module"、项目介绍、四份文件的说明文字、页面顶部图片的说明
- 各案例页："All case studies"、"Next case study: …"；TopBuilder 页的网页标题 "From wireframe to handoff at TopBuilder — Sandy Cao"；Ontario Tech 页的 "A sample peer discussion activity"
- 404 页的文字
- 建议再改的两处：
  - 首页的示例句和首页 Ontario Tech 条目里的两个提示语，注明 "made for this portfolio"，避免被当成真实课程作业
  - 首页开头的 "At Centennial College, I plan learning activities"，改为写明是 Before & After School Program、对象是学龄儿童

## 五、到时间需要更新的内容

- **2026 年 12 月以后**：首页 Background 里 Ontario Tech 的 "expected December 2026" 改为已毕业；Ontario Tech 案例页的 "Educational Studies student"
- **2027 年 1 月**：首页 UBC 的 "starting January 2027" 改为在读；所有页面（包括 404）页脚的 "© 2026 Sandy Cao" 改为 2027
- **2027 年 4 月**：York 实习的 "Sep 2026 – Apr 2027 (expected)"
- **每次修改页面后**：`sitemap.xml` 里对应网址的 `lastmod`
- **简历 PDF**：里面同样的日期
