# 与 Yudai Tanaka 的谈话准备（周五早上）

> 性质：一对一研究交流，不是答辩。目标是把项目和研究兴趣讲清楚、讲自然，然后让对话流动起来。
> 核心策略：**准备的是"乐高积木"（可拼装的段落和句子），不是逐字稿**。对方打断就顺着聊，不打断就按顺序走。

---

## 一、整体结构（建议 30–60 min 的谈话）

| 阶段 | 时长 | 内容 |
|---|---|---|
| 1. 寒暄 | ~5 min | 感谢 + 一句具体的、和他工作相关的开场 |
| 2. 过渡 | 一句话 | 从他做的事滑到自己的项目 |
| 3. 项目介绍 | 3–5 min | 个人经验 → openness → 闭环系统 → 反思（照网页叙事走，但口语化） |
| 4. 研究兴趣 | 1–2 min | 用"好奇"而非"志向"的口吻，收束到"我还想继续探索什么" |
| 5. 开放讨论 | 剩余全部 | 主动抛 2–3 个问题给他，进入双向交流 |

**关键心态**：前 10 分钟你说，之后尽量让他说。一场好的研究聊天，结束时对方聊得很开心比你自己讲得完整重要。

---

## 二、逐段讲稿（中文 + 自然英文）

### 1. 寒暄与开场

**中文思路**：感谢对方抽时间 + 提到他某一篇你真正读过的论文/某个具体工作（不要泛泛的 "I admire your work"），说明你一直在关注什么。

**English 参考**（换成他真实的工作内容）：

> "Thanks so much for making time — I've been looking forward to this. I actually came across your work on [具体主题] a while back, and the way you [具体细节，比如 handled X / framed Y] really stuck with me. So when I had this project going, I thought it'd be great to get your thoughts."

**自然度提醒**：英文口语里**具体 > 礼貌**。说 "the way you combined X and Y in that paper" 远比 "your research is very impressive" 真诚且可信。

### 2. 过渡句（一句话就够）

**中文**：说到这个，正好有个项目，和我刚才说的一直好奇的事情是连着的。

**English 参考**：

> "Which is actually a nice segue — there's a project I've been working on that sits right in that area. Can I walk you through it? Should take five minutes."

"Can I walk you through it? Should take five minutes." 这两句特别好用：给对方预期和控制感，研究者很吃这套。

### 3. 项目介绍（3–5 min，五个节拍）

**节拍 1 · 个人经验（30 秒）——决定成败的开头**
> 中文：这个项目其实是从我自己的一个观察开始的。我在不同空间里学习效率完全不一样——有时候在咖啡馆、图书馆学得特别进去，有时候又想躲进一个完全没有打扰的房间。
>
> English: "So this project started from a pretty personal observation. My study efficiency changes a lot depending on where I am. Sometimes I focus best in a café or a library, where there's a bit of ambient distraction — other times I just want to lock myself in a completely quiet room."

**节拍 2 · 收敛到 openness（45 秒）**
> 中文：后来我就问：一个虚拟空间能不能感知我的状态、自己调节？但"调节"能调的东西太多了——光、声音、温度。我回头看最初的经验：这些空间真正在变的是什么？我的答案是进入我感知范围的外部信息量。顺着这个往下找，什么属性控制信息进入的量，就收敛到了 openness。
>
> English: "So I asked: could a virtual space sense my state and adapt itself? But 'adapt' could mean so many things — light, sound, temperature. So I went back to the original experience and asked: what's actually changing between these spaces? My answer was the amount of external information reaching my perception. A café keeps streaming stimuli in; an empty room has almost none. And once you ask which spatial property controls that inflow, it converges on one variable — openness."

**节拍 3 · 理论锚点 + 四个变量（30 秒）**
> 中文：认知负荷理论里正好有对应的概念——外在认知负荷，就是环境强加给你的那部分。openness 越高，进来的潜在刺激越少，外在负荷越低。然后我把 openness 拆成四个可以数值驱动的空间变量：层高、隔断、窗户、家具占比。
>
> English: "Cognitive load theory has a precise match for this — extraneous load, the part of your load that's imposed by the environment, not the task. Higher openness means fewer competing stimuli, so lower extraneous load. Then I decomposed openness into four numerically controllable variables: ceiling height, partitions, window size, and furniture density."

**节拍 4 · 闭环系统（60 秒）**
> 中文：技术上就是闭环的四步：Grasshopper 参数化建模加 Unity 实时渲染，让空间变成"函数的输出"；Muse 2 采 EEG，用额区 θ/α 估计认知负荷——这里我后来改成了先做 N-back 标定，只保留随负荷单调变化的特征；映射是双向的，负荷高了空间调得更开阔、更简单，唤醒不足了就调得更丰富，变速率限制；整套跑在 Quest 2 上。
>
> English: "Technically it's a closed loop with four stages. Grasshopper plus Unity turns the space into a function — you can regenerate it at any moment. A Muse 2 headband streams EEG, and I estimate load from the frontal theta-alpha ratio — I later switched to calibrating each person with an N-back task first and keeping only features that respond monotonically to load. The mapping is bidirectional: high load pushes the space toward openness — simpler, calmer; low arousal makes it richer and more enclosed; transitions are rate-limited. And the whole loop runs live on a Quest 2."

**节拍 5 · 反思（45 秒，展示 maturity，别省）**
> 中文：但我一直在想 openness 的泛化性。它其实只是一个更一般的量的一个通道——外部信息进入感知的速率。噪音是听觉通道的同一个量。而且这个范式里，系统不需要先验正确，它需要可纠正——因为最优刺激因人而异、因时刻而异。下一步我想把这个环扩到第二个通道，大概率是听觉。
>
> English: "That said, I keep questioning whether openness generalizes. It's really just one channel of a broader quantity — the rate of external information reaching perception. Ambient noise is the same quantity in the auditory channel. And I think that's where the closed-loop paradigm earns its keep: the system doesn't need to be right a priori — it needs to be correctable, because the optimal level of stimulation varies from person to person and from moment to moment. So my next step is extending the loop to a second channel, most likely the auditory one."

### 4. 研究兴趣（说"好奇"，不说"志向"）

**中文思路**：不自大的关键，是把"我要建模人类意图"翻译成"有一个问题我一直放不下"。

> 中文：顺着这个项目往下说——其实我真正感兴趣的是一个更大的问题：人每时每刻的生理和行为状态里，藏着很多系统读得懂、但人自己说不清楚的信号。我好奇的是，如果我们能把这些信号建模出来，系统是不是就能不只是响应指令，而是真正理解人此刻的状态，然后和人形成一种双向的配合。这个项目是我朝这个方向迈的第一小步。
>
> English: "So, zooming out a bit — the bigger question I keep coming back to is this. Our physiological and behavioral signals carry a lot of information that systems could read, but that we ourselves can't always articulate. I'm curious whether, if we could model those signals properly, a system could go beyond responding to commands — actually understanding what state a person is in, and working with them rather than just for them. This project is a first, small step in that direction."

**语气要点**：
- "I'm curious whether..." / "I keep coming back to..." / "a first, small step" —— 这三个结构天然谦逊
- 绝对避免："My research vision is to..." / "I aim to revolutionize..." / "My ultimate goal is..."

### 5. 抛回给对方的问题（准备 2–3 个）

- "I'd love to hear how you think about [他在做的方向] — especially [具体细节]。Has your thinking on that changed over time?"
- "From your perspective, is the EEG-based approach worth the noise, or would you start from behavior or interaction data instead?"
- "If you were extending this beyond spatial openness, which channel would you pick first?"

---

## 三、可能的追问 & 参考答法

### A. 概念层面

**Q: 为什么更 enclosed 的空间会提高负荷/唤醒？低 openness 提高的还是"认知负荷"吗，还是其实是 arousal/engagement？**
> 这是最容易被 challenge 的点，要诚实。中文：问得对，严格说这更接近唤醒和投入度的调节，我用 extraneous load 做锚点是因为它有成熟理论支撑，但这两个 construct 的边界我没有完全厘清，这也是我想在后续实验里用主观量表和表现指标分开测量的原因。
>
> EN: "That's a fair challenge. Strictly speaking, the low-openness direction is closer to regulating arousal and engagement. I used extraneous load as the anchor because it has a solid theoretical basis, but I don't think I've fully resolved where one construct ends and the other begins — which is exactly why the next study separates the measures: EEG, task performance, and subjective ratings."

**Q: openness 为什么选这四个变量？有没有依据？**
> EN: "Partly theoretical — each one directly gates how much visual information can enter your field of perception — and partly practical: they map cleanly onto Grasshopper parameters. But I'll admit the decomposition is a design decision, not a validated construct. If I were to redo it, I'd validate the four variables against subjective ratings of openness first."

**Q: 为什么用 VR 而不是真实房间？**
> EN: "Control. In a real room you can't change ceiling height on the fly, and even lighting changes come with confounds. VR lets me isolate the variable. The tradeoff is ecological validity, of course — but for testing whether adaptation itself has an effect, isolation matters more than realism at this stage."

### B. 技术层面

**Q: 为什么用 Muse 2？干电极、只有几个通道，数据质量够吗？**
> EN: "Honestly, trade-offs. Muse 2 is cheap, comfortable, and streams in real time over Bluetooth — which matters because the whole point is a closed loop running on a headset. The four channels are enough for a frontal theta-alpha estimate. For a lab-grade signal I'd want more electrodes, but for this stage, wearability beat precision. The N-back calibration is partly there to compensate — it tells us whether the signal carries any load information for that person at all."

**Q: θ/α 作为负荷指标可靠吗？文献里证据是混合的。**
> EN: "Right, the evidence is mixed, and I don't want to claim more than the data shows. The calibration step is my answer to that: if the ratio doesn't respond monotonically to N-back load levels for a given participant, that participant's data gets flagged rather than force-fit. It's a pragmatic, per-person validity check rather than a strong claim about the metric."

**Q: 闭环里你在测 EEG 的同时也在改环境——怎么排除"环境变化本身污染 EEG"？**
> EN: "That's the main reason the new study has a yoked condition. In the yoked condition the space changes on exactly the same trace, but driven by someone else's state — so any effect of adaptation itself, versus just spatial change, shows up as the difference between adaptive and yoked."

**Q: 样本量和统计功效？**
> EN: "The first study was 10 participants — exploratory, honestly. The revision targets 24 to 30, based on a power analysis on the within-subject contrast. I wouldn't over-claim anything from the first study beyond 'the loop runs and behaves sensibly.'"

### C. 关于你

**Q: 这个项目之后你想做什么 / 你的下一步是什么？**
> 照实说 auditory channel + 更一般的 information inflow 框架，最后加一句："I'd love to hear if you see angles I don't."

**Q: 你接下来想去哪里 / 有什么计划？**
> 按你的真实情况答。如果不确定，不确定本身没关系："I'm still figuring that out — conversations like this one are part of how I'm figuring it out." 这种回答在研究圈里完全得体。

---

## 四、英文自然度速查（避免 AI 腔）

**说这些**（口语特征）：
- "So...", "Actually...", "The thing is...", "I guess...", "kind of / sort of"（适量）
- 短句。一段超过两句就拆。
- "started from a pretty personal observation" / "my answer was..." / "I keep coming back to..."

**避免这些**（AI/书面腔）：
- 段首 "Moreover / Furthermore / In conclusion"
- "delve into", "leverage", "revolutionize", "seamlessly"
- "I would like to take this opportunity to..."
- 完美平衡的从句套从句——真人说话会断、会改口，允许自己说 "which — actually, let me put it this way —"

---

## 五、谈话前一晚的检查清单

- [ ] 把他最近一篇论文/项目页再翻一遍，寒暄的"具体细节"要能脱口而出
- [ ] 网页（mind-adaptive-space）在电脑里开好，随时能屏幕共享——图文比纯口述效率高得多
- [ ] 五分钟项目介绍**出声练两遍**，掐表
- [ ] 想好结束语："This was really helpful — I'd love to stay in touch." + 要不要问后续合作/读博的可能性（按你真实意图，别硬问）
