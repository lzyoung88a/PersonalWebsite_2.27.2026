# Mind-Adaptive Space — 渲染配置 & 实拍清单

## Part 1 · Unity 配置（可直接交给 AI 实现）

**目标**：把现在的白模场景调成"建筑事务所 white-clay / massing model"风格。渲染管线已是 URP，Linear 色彩空间。

### 1. 灯光
| 项目 | 设置 |
|---|---|
| Directional Light 旋转 | 仰角 35–40°，方位角让主光从画面左后方斜射（推荐 Rotation ≈ (50, -150, 0)，再以实际房间朝向微调） |
| 灯光颜色 | 略暖：`#FFF1E0` 左右；URP 里可勾选 Use Color Temperature，设 ~4500K |
| 强度 | 1.0–1.2 |
| 阴影 | Soft（PCF），Shadow Strength 0.85–0.95，Resolution High |

### 2. 环境
| 项目 | 设置 |
|---|---|
| Ambient Source | Skybox（或 Trilight：天空 `#C8CDD2` 偏冷 / 地面 `#8A8A8A`，制造暖光冷影） |
| Ambient Intensity | 0.7–1.0 |
| Skybox | Procedural 或 6-sided 垂直渐变：顶部接近白的暖灰 `#E8E4DE` → 底部 `#F5F3EF`，Exposure 0.8–1.0；**换掉默认天空盒** |
| Fog（可选）| Linear，颜色同天空底部，Start/End 拉开，极淡即可，增加纵深 |

### 3. 后处理（Global Volume，URP）
| 组件 | 参数 |
|---|---|
| Tonemapping | ACES（或 Neutral） |
| SSAO | Intensity 0.3–0.5，Radius 小，只让零件交界处有接触阴影，不要脏 |
| Bloom | Threshold 1.0 左右，Intensity ≤ 0.15，几乎不可察觉 |
| Color Adjustments | Contrast +5，Saturation −5（压一点饱和，强化白模感） |
| Vignette | 可选，Intensity 0.08 以内 |

### 4. 地面
- URP Lit：Base Color `#DCDCDC`，Smoothness 0.85，Metallic 0 → 柔和倒影
- 备选：贴一张极淡的径向渐变（中心亮、边缘暗 5–8%），把视线收进房间

### 5. 点缀色（克制，只此一个色相）
- 给"任务物体"（用户记忆/整理的对象）上一个低饱和色，如 muted orange `#D95D39` 或 muted green `#4E7A5A`，Emission 为 0
- 房间本体保持白/灰，不要第二个色相

### 6. Quest 2 性能约束
- 仅 1 盏实时光（就是这盏主光），其余全部烘焙；不要 Realtime GI
- SSAO 用最低档，Bloom 可关
- MSAA 4x，目标 72 FPS

**验收标准**：截图里房间像建筑模型照——暖光、冷影、亮面地板倒影、零件交界有接触阴影、没有任何"默认 Unity 灰"。

---

## Part 2 · 实拍 / 截图清单

### 必拍（Deployment 节两张图，替换现有 AI 图）

> 建议直接在 **Unity Editor 的 Game 视图**截：画质最高、分辨率可控、机位可精确复现。戴头显截（Quest 2：按住右手柄 Oculus 键 + 扳机）反而画质差、机位难对齐。

| # | 文件 | 画面内容 | 要求 |
|---|---|---|---|
| 1 | `vr-low-load.png` | **低 openness 状态**（唤醒不足时系统给的丰富空间）：隔断拉满、窗户小、天花板低、家具多 | 视点高度 1.6 m，斜 45° 望向房间深处，FOV 60–70，1920×1080 或更高 |
| 2 | `vr-high-load.png` | **高 openness 状态**（负荷高时系统给的简化空间）：无隔断、大窗、高天花板、几乎无家具 | **与 #1 完全同机位**（相机位置/朝向/焦距锁死，只改参数），这样两张并排在网页上对比最强烈 |

文件放回：`public/img/projects/mind-adaptive-space/`，覆盖同名文件即可，网页会自动更新。

### 选拍（加分项）
| # | 用途 | 内容 |
|---|---|---|
| 3 | Video 链接素材 | 在 Editor Play 模式下录一段 15–30 s 的变形：参数从一个极端滑到另一个极端，房间连续变化（OBS 录 Game 视图） |
| 4 | 真实感补充 | 一张真人戴 Muse 2 + Quest 2 的照片（侧面 45°，背景干净），可用于页首或 Deployment 文字旁 |
| 5 | 细节图 | 参数面板/Grasshopper 滑杆 + 实时渲染同框，展示"数值驱动空间" |

### 拍摄小抄
- 两张对比图唯一变量是 openness 参数，**光照、相机、场景里其他东西一律不动**
- 每拍一张就检查：地板有没有倒影、交界有没有阴影、天空是不是还是默认灰——没有就说明 Part 1 的配置没生效
