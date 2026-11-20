# Negotiated Embodiment — Talk Script (Final, spoken version)

> 用法：引号里是可以直接照着讲的话，不用逐字背，记住每段第一句即可。
> 触发论文：Ho, Nith et al. "Generative Muscle Stimulation: Providing Users with Physical Assistance by Constraining Multimodal-AI with Embodied Knowledge." CHI 2026 (Best Paper Award), Lopes lab, UChicago.

---

**[开场 — 标题页]**

"Hi, thanks for having me. Today I want to share a research question I've been thinking about recently. It's still at the concept stage — no data, no system yet. But I think it's a real gap, and I'd love to get your reaction."

---

## The question

**第 1 段（出处：本体感受这条线）**

"So,  I've been reading a lot about EMS  work from UChicago. A big thread in their work is: when a machine interacts with your body, how do you preserve body ownership 

**第 2 段（触发器：CHI 2026 的 Generative Muscle Stimulation）**

"And then, from Lopes' lab itself, a paper at CHI this year — 'Generative Muscle Stimulation.' It won the best paper award. They combine EMS with a multimodal LLM: the AI watches the environment through a camera, figures out what the user needs, and fires the EMS to help them move — no pre-programming, it generates the muscle instructions on the fly. That paper is what triggered all of this."

**第 3 段（毒液：LLM 是"他者"，背后有人）**

"Because here's what struck me. An LLM is not just a controller — it's an *other*. It has something like an identity. Honestly, my first reaction was: this is Venom. There's a personality in there, and it's driving a human body.

But beyond the movie reference, there's a real difference from traditional EMS. Traditional EMS is anonymous — there's no one behind it. This system has someone behind it. So if you tell people 'an AI did this movement' — would they start to feel like the device itself has a personality? I find that question really interesting."

**第 4 段（ownership vs agency —— 和前面呼应）**

"Okay, so what does the literature say actually gets lost when a machine moves you? For years people worried about body ownership — 'does it still feel like my body?' And actually, the literature says: mostly fine. Your muscles, your skin, your sense of where your limbs are — all of that keeps reporting normally.

What collapses is something different: the sense of agency — the feeling of 'this is me acting.' And agency, at its core, is an attribution problem. Your arm rises, and you didn't intend it — your mind asks: who did that? With traditional EMS, there's no answer. But now there is a candidate answer: *it* did. And that changes everything — because now the question is no longer just technical. It's social."

**[图 1：ownership vs agency 分层图]**

"Here's the summary. Body ownership — 'this is my body' — survives EMS. Your senses all still report to you. But the sense of agency — 'this is me acting' — collapses, because there's no one to attribute the action to. And attribution, unlike sensation, is social territory."

**第 5 段（核心转折：既然背后有人，那就设计这个"人"）**

"So here's the question I keep coming back to. If there's going to be a 'someone' behind the movement anyway — what if we design that someone? Give it a face, a voice, and the ability to be refused. How would people react to it? Would being moved *through* such an agent feel more like collaboration than being moved by no one at all? And if it did — what modes of collaboration would even be possible, between a person and a system that can move them?"

---

## What research has tried so far

**过渡**

"Now, to be fair, the HCI community has known about this agency problem for years. When I looked at the existing literature, I found three responses. What's interesting is that all three stay inside the individual — none of them treats the system as a social partner."

**Avoid it（Preemptive Action, CHI 2019）**

"First: avoid the problem. Kasahara's group at CHI 2019 showed that if the stimulation lands within about 160 milliseconds after your own intention forms, the sense of agency survives. It's a beautiful result — but notice what it assumes: that you already intended to move. The fix is about timing, not about the relationship."

**Diagnose it（Lopes lab）**

"Second: diagnose it. Pedro Lopes' lab has located the neural signatures of agency under EMS — and in one striking study, they even manipulated it directly. They used Bayesian optimization to tune the stimulation timing, until electrically-actuated movements were reported as self-caused about half the time. So agency becomes a dial you can turn — but only if you have millisecond-precision hardware. Again: no one else enters the loop."

**Exploit it（possessed hand 做游戏道具）**

"Third: exploit it. A few systems just accept the loss and use it as a material. A deliberately 'possessed' hand becomes a game prop — the loss of agency is a feature, not a bug. But it's accepted, not repaired."

**设计空间已被绘制（一句带过）**

"And on the theory side, the design space has been mapped — Mueller and colleagues at TOCHI 2023 described this space along two dimensions, awareness and alignment, with roles from guardian angel to adversary. So we have a map. What we don't have is a mechanism."

---

## A direction I'm considering

**引入**

"So here's the direction I've been circling."

**第 1 段（核心假设：转化归因）**

"If agency is attribution, maybe the fix is not to restore the feeling 'I am acting' — the physics makes that nearly impossible. Maybe the fix is to give the movement a different subject. A personified agent — with a face, a voice, and the ability to be refused.

So the goal isn't 'my body, back under my control.' It's a shift in attribution — from *self* to *joint*."

**[图 2：归因分流图 I did / no one / we did]**

"Here's the picture. 'I did' — closed, the physics says no. 'No one did' — a nameless force, and that's the uncanny valley. And then there's a third option nobody has designed for: **'we did.'** Joint agency. A shared attribution — by design."

**第 2 段（joint agency 有文献基础）**

"And 'we did this' is not something I made up. It's a documented state in human joint action. When two people act together, the sense of acting together actually coexists with — and can even strengthen — the sense of acting at all. Pacherie wrote about this; Dewey, Pacherie and Knoblich showed it experimentally.

What's missing is: nobody has tried to design that state into the relationship between a person and the system moving their body. That's the gap."

**第 3 段（协商作为设计变量）**

"And the variable I want to study is not just the agent's appearance. It's **negotiation** — as a design variable. How much of it, in what form."

**[图 3：协商光谱 notify / negotiate / bargain]**

"Here's the spectrum. On the left: notify. 'I'll raise your arm now.' Can you refuse? No. And notice — every AI assistant on the market sits exactly here. In the middle: negotiate. 'May I raise your arm?' Refusal stops it. On the right: bargain. 'Just this once — please?' Refusal re-opens the conversation."

**第 4 段（反直觉预测 = 杀手锏）**

"And here's the prediction that makes this more than a chatbot with electrodes.

An agent that notifies you but cannot be refused might be worse than no agent at all. Because a vague loss of control is frightening — but a clear, named manipulator that politely informs you before it acts? That's arguably worse. It converts confusion into violation.

If that prediction holds, the conclusion cuts at every 'your AI assistant did this for you' product: **personification is not the ingredient. Negotiability is.**"

**第 5 段（具体设想与边界）**

"Concretely, the setup I keep sketching: real EMS on the forearm, in a real scene, and the agent is soft, plush-like — present through a passthrough headset. A companion, not a puppeteer.

One thing I'm deliberately leaving out of scope: an agent that acts *after* being refused. That study would be about AI ethics. This one is about agency."

---

**[结尾]**

"That's where I am — concept stage, no data yet. If you work on EMS hardware, actuation timing, or measuring agency, I'd really love to talk."

---

### 备用：可能被问到的问题 & 一句话回答

- **"这和给 AI 套个卡通皮有什么区别？"** → "Skin is decoration. The variable I'm manipulating is whether the user can refuse — that's structure, not appearance."
- **"为什么用毛绒/抱枕形态？"** → "Softness signals non-threatening intent. A humanoid face might trigger higher agency expectations that negotiation can't meet."
- **"EMS 安全吗？被试能接受吗？"** → "EMS is well-established in HCI — the Lopes lab has run hundreds of participants. Comfort thresholds are the practical constraint, and the forearm is the most tolerable placement."
- **"怎么测量 agency？"** → "SoA rating scales, plus the implicit intentional-binding measure from the joint-action literature."
- **"为什么排除'被拒绝后仍行动'的条件？"** → "Because it confounds two questions. Acting after refusal tests whether people tolerate AI overrule — that's ethics. I want to first isolate whether negotiation repairs agency at all."
- **"Generative Muscle Stimulation 那篇已经讲了用户能纠正 AI 的错误，你的点不就被覆盖了吗？"** → "That paper shows users can *recover from* erroneous instructions — that's error handling. My question is different: when the AI is *right*, and it moves you anyway, who does the movement belong to? Recovery is about correctness; agency is about authorship."
