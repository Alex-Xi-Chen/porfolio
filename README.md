# Sandy Cao 作品集网站

https://sandycaodesigner.com 的源代码。纯静态网站（HTML、CSS 和少量 JavaScript），没有构建步骤：把仓库根目录直接部署到 Vercel 即可。

- `index.html`：首页；`work/`：三个案例页；`404.html`：访问不存在的地址时显示的页面
- `assets/site.css`：全站样式；`assets/portfolio.js`：手机菜单和 York 示例练习的交互
- `assets/york/`：York 课程作品（PDF 原件和网页用的图片）
- `vercel.json`：把 sandycaodesigner.vercel.app 永久跳转到 sandycaodesigner.com（www 的跳转在 Vercel 后台设置）
- `.vercelignore`：不让这份说明文件出现在网站上。仓库是公开的，GitHub 上仍然可以看到

下文引号里的英文是网站上的原文，必须和网页上一致，所以保留英文，括号里是中文意思。

---

# 待完成和待确认的事项

截至 2026 年 12 月 2 日。完成一项就从这里删掉。

## 一、最重要：影响求职的内容（需要 Sandy 提供材料）

1. **York：实习和课程是什么关系。** 页面抬头写的是 "Learning Experience Designer (Internship), Sep 2026 – Apr 2027 (expected)"（学习体验设计师（实习），2026 年 9 月至 2027 年 4 月，预计），但页面上展示的作品都来自 CSLX1010 课程（课程名 Setting the Stage）的作业。
   - CSLX1010 属于实习、属于证书课程，还是两者都是？证书的正式名称是什么？
   - 实习本身有没有可以展示的作品？去掉敏感信息的截图也可以。如果都不能展示，也请说明。
2. **York：Sandy 和 Christine Brown 各做了什么。** 调查问卷、调查分析、同理心地图、问题陈述、人物画像、学习旅程地图、学习体验画布：每项一句话，写明谁主导、谁修改。再加一个 Sandy 亲自推动的决定和理由，例如把"前 3 分钟"单独设为一步。这段文字请 Christine 也看一下。
3. **一个真正做出来的学习体验。** 例如用 Rise、Storyline、H5P 或 Genially（课件制作工具）做的作品，在 Brightspace、Canvas 或 Google Classroom（学习管理系统）里搭建的课程模块，或者制作的视频。提供截图或 2–3 分钟的录屏。
   - 如果没有，可以把 York 那个模块的"前 3 分钟"和风险评估情景做成可以点击的原型，需要 Christine 和 ALZN 同意。
4. **Ontario Tech 的真实课程作品。** 这一页现在只有为作品集专门做的示例。需要 1–2 份真实作品，每份包括：
   - 课程名称和学期、作业要求
   - 提交的活动：说明文字、分组角色、时间安排、评分标准
   - 在学习管理系统里搭建的页面截图、制作的媒体
   - 个人作业还是小组作业，老师的评语或成绩
5. **TopBuilder 的实际设计过程。** 案例标题是 "From wireframe to handoff"（从线框图到开发交付），但页面上只有成品网站的截图。需要：
   - 3–5 张 Figma 画面：三步表单或厨房清单，从线框图到最终版
   - 一轮反馈：谁提了什么意见，因此改了什么
   - 一张真实的开发交付标注（键盘焦点顺序、选中和出错时的状态、手机布局），敏感信息可以去掉
   - Sandy 的角色：页面上的 5 个功能（房屋选择图、厨房清单、三步表单、3D 厨房、双向评价）她分别做了什么；全职还是兼职，团队有多少人
   - 页面上有一句 "Claude Code supported implementation and testing of the browser prototype"（Claude Code 协助实现和测试了浏览器原型）：具体指什么，是谁做的？
6. **TopBuilder 的 AI 助手。** Sandy 在其中负责什么：界面、回复的措辞，还是助手引用的那些指南内容？如果她参与了，可以加进 TopBuilder 案例页，截图可以从演示版里截。

## 二、加分项（有就提供）

- 可以公开引用的反馈：ALZN、老师或 TopBuilder 的书面评价（需要对方同意，并写明姓名和职位），或者成绩
- 一次真实的无障碍检查和修改，附修改前后的对比
- 一份 Sandy 独立完成的写作材料：脚本、故事板、培训引导手册、工作辅助工具、评分标准，或论文节选
- 一份去掉儿童和家庭信息的教学计划：观察 → 目标 → 活动 → 下次怎么改
- York 项目的补充材料：调查问题、情景文本、测验题、工作手册；ALZN 会不会真的制作这个模块
- Algonquin 学院用户体验（UX）证书的项目：问题、调研、线框图、可用性测试、最终画面

## 三、需要确认的事实

- **简历：Tic-Toc Day Care Centre 那份工作的职位名称和日期**，请对照注册幼儿教师（RECE）的注册日期核对。
- **简历的源文件**（Word、Google 文档或 LaTeX）：用来加上 York/ALZN 项目和 Canva，修正上一条，并导出屏幕阅读器可以读的无障碍 PDF。
- **"7+ years"（7 年以上经验）**：简历上的工作从 2018 年 8 月算起已有 8 年多，要不要改成 "8+ years"（8 年以上）？
- **York 证书的正式名称**（简历上写的是 "Certificate coursework in instructional technology and adult learning"，即教学技术与成人学习证书课程），以及要不要放进首页的学历列表。
- **York 作品上的署名和错别字**：PDF 和图片上仍是原文件上的署名；学习旅程地图里有两个拼写错误（"decison" 应为 decision，"princples" 应为 principles）。如果要改，请和 Christine 一起在 Canva 里改好后重新导出，替换 `assets/york/` 里的文件。
- **链接和出处**：要不要给 Christine Brown 和 ALZN 加链接？学习体验画布里引用的 Imagine Canada 和 Carleton University 的研究，要不要写明出处？
- **TopBuilder 表单的叫法**：简历写 "three-step project request form"（三步项目需求表），网站写 "matching form"（匹配表）。统一用哪一个？
- **其他可选信息**：要不要在网站上显示注册幼儿教师的注册号和查询链接、GPA（需要写明满分）、幼儿教育（ECE）文凭、Algonquin 证书的正式名称和日期。
- **www 跳转**：www.sandycaodesigner.com 跳到主域名是在 Vercel 后台设置的，不在代码里，请保持开启。

## 四、需要 Sandy 过目的文字

改版时新增或改写、Sandy 还没确认过的文字：

- 首页
  - 页眉："Instructional designer, Toronto"（多伦多，教学设计师）
  - 红笔批注："Which resources? Do what?"（哪些资源？做什么？）
  - 说明句："A sample instruction from my York case study, rewritten to name one action and where to take it:"（这是我 York 案例里的一条示例说明，改写后写明一个具体动作和去哪里做：）
  - 链接："Try the course-entry walkthrough"（试一试课程入口演示）
  - 标题："Three case studies"（三个案例）、"From teaching to instructional design"（从教学到教学设计）、"A 15-minute virtual coffee"（15 分钟线上咖啡聊天）
  - York 条目新加的一句话和图片说明
- York 页：标题 "Planning an AI governance module"（规划一个 AI 治理学习模块）、项目介绍、四份文件的说明文字、页面顶部图片的说明
- 各案例页："All case studies"（所有案例）、"Next case study: …"（下一个案例：…）；TopBuilder 页的网页标题 "From wireframe to handoff at TopBuilder — Sandy Cao"（在 TopBuilder 从线框图到开发交付）；Ontario Tech 页的 "A sample peer discussion activity"（一个同伴讨论活动示例）
- 404 页的文字
- 建议再改的两处：
  - 首页的示例句，以及首页 Ontario Tech 条目里的两个提示语，注明 "made for this portfolio"（为这个作品集制作），避免被当成真实的课程作业
  - 首页开头的 "At Centennial College, I plan learning activities"（我在 Centennial College 策划学习活动），改为写明是课前课后托管项目（Before & After School Program），对象是学龄儿童

## 五、到时间需要更新的内容

- **2026 年 12 月以后**：首页学历列表里 Ontario Tech 的 "expected December 2026"（预计 2026 年 12 月毕业）改为已毕业；Ontario Tech 案例页上的 "Educational Studies student"（教育学专业学生）
- **2027 年 1 月**：首页 UBC 的 "starting January 2027"（2027 年 1 月入学）改为在读；所有页面（包括 404 页）页脚的 "© 2026 Sandy Cao" 改为 2027
- **2027 年 4 月**：York 实习的 "Sep 2026 – Apr 2027 (expected)"（2026 年 9 月至 2027 年 4 月，预计）
- **每次修改页面以后**：`sitemap.xml`（网站地图）里对应网址的 `lastmod`（最后修改日期）
- **简历 PDF**：里面同样的日期
