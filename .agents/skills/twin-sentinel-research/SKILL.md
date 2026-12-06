---
name: twin-sentinel-research
description: Write, edit, translate, and prepare Twin Sentinel research articles, experiment reports, and team updates for the static bilingual website. Use when a user wants to draft or publish an article, present research findings, or add a piece to the research and updates section.
---

# Twin Sentinel 研究写作与发布

## 确定体裁和证据

- 先识别研究文章、研发笔记或团队动态。研究文章回答一个明确的问题，研发笔记说明正在验证的假设和当前进度，团队动态记录时间、参与者和已发生的工作。
- 从用户提供的记录、数据和来源核对事实。标出待核实内容，发布前处理缺失的证据或审批。概念图、模拟、受控试验和真实场景实测分别标明。
- 标题写清对象和问题。导语一到两句交代研究背景和读者能得到的答案。没有确定结果时，直接描述探索范围和当前阶段。

## 组织长文

- 按读者的问题排列正文。常用顺序为问题与范围、如何验证、观察结果、限制、下一步。短报道用自然段即可。
- 用具体问题或观察做小标题。每段处理一个论点，首次出现的术语用一句常用语解释。
- 让文字与图表交替承担信息。关键图表紧跟首次引用，提供简短图注和替代文本，必要时注明条件、单位、样本数与来源。装饰图可省略。
- 报告数字时给出基线、测试条件和适用范围。把观察、解释与后续假设分别写清。
- 中英文同步校对标题、日期、术语、单位、链接、图注和结论。英文可以调整语序和段落节奏，保留事实及限定条件。

## 应用站点排版

- 复用 `dist/site.css` 中的文章样式。英文大标题使用本地 Instrument Serif，导航、日期和图注使用 Inter，长文正文使用 Georgia。中文标题和正文使用思源宋体或系统宋体回退，界面文字用系统黑体。按语言校对字号、行距和断行。
- 长文正文最大宽度为 690px。图像可延伸至更宽的文章容器，标题、导语、正文和图注的间距由共享样式统一。
- 用语义化的 `article`、`h1`、`h2`、`time datetime`、`figure` 和 `figcaption`。长文有多个章节时，可用真实锚点加入目录。

## 加入静态站点

1. 参考 `dist/articles/first-project-workshop/index.html`，在 `dist/articles/<slug>/index.html` 建立静态文章。保留中文 HTML 正文，让关闭脚本的读者也能阅读。
2. 为标题、正文、图注和图片替代文本在 `dist/site.js` 增加中英文翻译，用现有的 `data-i18n` 属性绑定。为文章设置独立页面标题与摘要，链接共享 CSS 和 JS。
3. 在 `dist/research/index.html` 加入标题、日期、类别、摘要和文章链接，以实际发布时间排序。若它是近期主推内容，同步更新 `dist/index.html` 的近期动态。
4. 在仓库根目录运行 `python3 -m http.server 3000 --directory dist`。检查首页、目录和文章间的导航、两种语言的标题与行宽、键盘焦点，以及 320px 和桌面宽度的排版。确认事实和素材获准后，按用户指示发布。

## 参考样本

- 研究目录按主题和文章类型提供入口，方便读者扫描。[Anthropic Research](https://www.anthropic.com/research)
- 标题聚焦研究对象，导语解释研究动机，图示帮助读者理解抽象机制。[Mapping the Mind of a Large Language Model](https://www.anthropic.com/research/mapping-mind-language-model)
- 长文用问题式小标题和案例安排阅读节奏。将这一结构用于 Twin Sentinel 自己的研究问题、证据和图像。[Tracing the Thoughts of a Large Language Model](https://www.anthropic.com/research/tracing-thoughts-language-model)
