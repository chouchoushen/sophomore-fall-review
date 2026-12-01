window.ANALOG_INTEGRATED_OPAMP_CHAPTER = {
  id: "integrated-opamps",
  number: "05",
  title: "集成运算放大电路",
  english: "Integrated Operational Amplifiers",
  accent: "indigo",
  summary: "从集成电路的器件限制和四级内部结构出发，理解电流源偏置、差分输入级、共模抑制与理想运放模型，形成“读结构—分信号—算增益—判工作区”的分析主线。",
  examFocus: [
    "运放内部四级结构",
    "镜像与比例电流源",
    "微电流源",
    "差分与共模信号",
    "差模/共模增益",
    "共模抑制比",
    "虚短与虚断",
    "线性区与饱和区"
  ],
  themes: [
    {
      id: "opamp-overview",
      title: "集成电路特点与运放基本结构",
      summary: "集成运放本质上是一套高增益、直接耦合的多级放大电路；输入、中间、输出和偏置四级各自承担不同任务。",
      figures: [
        {
          src: "./assets/source/integrated-opamps/overview-and-structure.jpg",
          title: "集成运放特点与基本组成",
          caption: "课堂提纲：集成电路特点、模拟集成类型，以及输入级、中间级和输出级的职责"
        }
      ],
      cards: [
        {
          id: "opamp-integrated-circuit-and-types",
          type: "definition",
          title: "集成电路与两类常用模拟集成器件",
          source: "据新增集成运放课堂提纲整理",
          body: [
            "<strong>集成电路（IC）</strong>把大量晶体管、二极管和电阻制作在同一块半导体基片上。模拟集成电路通常更依赖器件匹配、对称布局和内部偏置，而不是大容量电容或高阻值电阻。",
            "本章重点是<strong>集成运算放大器</strong>；集成比较器利用运放的高开环增益比较两个输入电压。二者内部结构相近，但比较器通常工作在开环或正反馈状态，重点是快速翻转和输出电平，不能默认套用“虚短”。"
          ],
          bullets: [
            "看到“使两输入近似相等”的闭环负反馈电路，优先考虑运放。",
            "看到输出只有高、低两态、用于阈值判断，优先考虑比较器。"
          ]
        },
        {
          id: "opamp-integrated-features",
          type: "property",
          title: "模拟集成电路的结构特点",
          body: [
            "集成电路中的相邻器件由同一工艺制作，参数一致性较好，因此特别适合构造对称差分结构。",
            "片上电阻通常限制在几十欧到几十千欧量级，大阻值往往不经济，也不容易保证精度；因此常以晶体管电流源代替高阻值负载。"
          ],
          bullets: [
            "级间多采用<strong>直接耦合</strong>，没有大耦合电容，所以低频响应好，但零点漂移会逐级传递。",
            "NPN 管与横向 PNP 管的电流增益可能相差很大；提纲强调集成 PNP 管常见较低的 $\\beta$，分析时要按器件模型取值，不能默认两类管完全相同。",
            "元件越对称，差分输入级对温漂和共模干扰的抑制越有利。"
          ]
        },
        {
          id: "opamp-direct-coupled-multistage",
          type: "definition",
          title: "集成运放的本质",
          body: [
            "集成运放可以看成一个具有很高开环电压增益的多级直接耦合放大电路。内部不设置大容量级间电容，低频信号可以直接从前级传到后级。",
            "直接耦合也意味着前级的静态误差和温漂会被后级继续放大，所以输入级必须具有较低的失调、较大的差模增益和较强的共模抑制能力。"
          ],
          formula: String.raw`A_{od}=\frac{u_o}{u_{i+}-u_{i-}}
\qquad(\text{开环差模电压增益})`
        },
        {
          id: "opamp-input-stage-role",
          type: "application",
          title: "输入级：差分放大与抑制漂移",
          body: [
            "输入级位于最前面，通常采用差分放大电路。它同时承担输入电阻、差模增益、共模抑制和失调控制等关键任务。",
            "提纲强调输入级的理想特征是：输入电阻 $R_i$ 大、差模增益大、共模增益小、温漂抑制能力强，同时静态电流尽量小。"
          ],
          bullets: [
            "输入端直接面对信号源，所以输入电阻过小会加重信号源负载。",
            "输入级的失调和漂移会被后续各级继续放大，是集成运放精度的重要来源。",
            "对称差分结构接收有用的差模信号，并尽量压低两输入端共同变化的共模信号。"
          ]
        },
        {
          id: "opamp-middle-stage-role",
          type: "application",
          title: "中间级：提供主要电压增益",
          body: [
            "中间级是主放大级，常采用共射放大电路。为了在片上获得足够大的电压增益，常用复合晶体管提高电流增益，并用恒流源作为集电极有源负载。",
            "恒流源等效交流电阻很高，可在有限电源电压下提供较大的交流负载电阻，因此比普通低阻值片上电阻更容易得到高增益。"
          ]
        },
        {
          id: "opamp-output-stage-role",
          type: "application",
          title: "输出级：低输出电阻与足够输出摆幅",
          body: [
            "输出级属于功率级，常采用互补对称输出电路。它的目标是输出电阻 $R_o$ 小、最大不失真输出电压尽量大、非线性失真小，并具备足够的负载驱动能力。",
            "前两级主要解决“增益”和“抑制干扰”，输出级主要解决“带负载”。判断内部结构时，不能把中间级的高增益目标与输出级的低阻输出目标混为一谈。"
          ]
        },
        {
          id: "opamp-bias-stage-role",
          type: "definition",
          title: "偏置电路：用电流源设置各级工作点",
          body: [
            "偏置电路决定输入级、中间级和输出级所需的静态电流。集成电路常用晶体管电流源完成偏置，因为它占用芯片面积小，且等效交流电阻高。",
            "偏置电流不仅决定静态工作点，还影响输入级跨导、带宽、输出驱动能力和功耗。某一支偏置异常时，故障可能同时表现为多处工作点偏移。"
          ]
        },
        {
          id: "opamp-internal-signal-chain",
          type: "judgment",
          title: "读运放内部结构时的信号链",
          body: [
            "先定位输入级，看它如何把两输入端之差转换为中间变量；再看中间级如何提供主要增益；最后看输出级如何降低输出电阻并驱动负载。",
            "偏置电路贯穿各级，但它通常不承担主信号传递。分析交流增益时，应在合理近似下把理想恒流源看作交流开路，不能把“提供直流电流”误判为“为交流信号提供短路通道”。"
          ],
          note: "口诀：输入级管“准”，中间级管“大”，输出级管“稳而有力”，偏置级管“工作点”。"
        }
      ]
    },
    {
      id: "opamp-current-sources",
      title: "偏置电路与电流源",
      summary: "电流源负责设置静态电流，也可作为高交流阻抗的有源负载。镜像、比例、微电流和多路电流源都由同一个基准支路派生。",
      figures: [
        {
          src: "./assets/source/integrated-opamps/bias-and-current-sources.jpg",
          title: "偏置电路与电流源提纲",
          caption: "课堂提纲：镜像电流源、比例电流源、微电流源、多路电流源与有源负载"
        }
      ],
      cards: [
        {
          id: "opamp-mirror-source",
          type: "definition",
          title: "镜像电流源的基本思想",
          body: [
            "基准支路先产生参考电流 $I_{REF}$。对称连接的第二只晶体管复制这只基准管的基极—发射极电压，使输出支路电流近似等于参考电流。",
            "“镜像”依赖器件参数匹配和两只晶体管处于相同工作区。若两管的 $\\beta$、饱和电流或温度特性差异较大，镜像比例就会偏离。"
          ]
        },
        {
          id: "opamp-mirror-reference-current",
          type: "formula",
          title: "镜像电流源的参考电流",
          body: [
            "基准支路中，电阻 $R$ 上的电压约等于电源电压减去二极管的 $U_{BE}$。因此先用欧姆定律确定参考电流，再由匹配关系得到输出电流。",
            "若两管几何尺寸和工作状态完全相同，才有 $I_{C2}\\approx I_{REF}$。实际计算时还要注意基极电流分流造成的误差。"
          ],
          formula: String.raw`I_{REF}\approx\frac{V_{CC}-U_{BE1}}{R},
\qquad I_{C2}\approx I_{REF}
\quad(\text{对称匹配时})`
        },
        {
          id: "opamp-proportional-source",
          type: "formula",
          title: "比例电流源",
          body: [
            "若基准管和输出管连接的电阻不同，两管电流不再按 1:1 镜像，而由电阻比例决定。",
            "比例关系建立在两管 $U_{BE}$ 近似相等、器件匹配且忽略基极电流的前提上。比例电流源适合给不同内部支路分配不同的静态电流。"
          ],
          formula: String.raw`I_{REF}R_1\approx I_{C2}R_2,
\qquad
I_{C2}\approx I_{REF}\frac{R_1}{R_2}`
        },
        {
          id: "opamp-micro-current-source",
          type: "formula",
          title: "微电流源：用发射极电阻产生小电流",
          body: [
            "在镜像电流源基础上给输出管发射极串联 $R_e$，只需很小的 $I_{E2}R_e$ 电压差，就会使两管 $U_{BE}$ 不同。由于晶体管 $U_{BE}$ 与电流近似呈对数关系，这个较小的电压差可以对应很小的输出电流。",
            "分析顺序是：先写发射极回路电压关系，再代入晶体管对数关系。求得的 $I_{C2}$ 通常需要数值求解，不能简单套成线性分压。"
          ],
          formula: String.raw`\begin{aligned}
U_{BE1}&=U_{BE2}+I_{E2}R_e\\
U_T\ln\frac{I_{C1}}{I_{C2}}&\approx I_{C2}R_e\\
&\Rightarrow I_{C2}\ll I_{C1}\quad(\text{合适的 }R_e)
\end{aligned}`
        },
        {
          id: "opamp-multiple-current-sources",
          type: "application",
          title: "多路电流源",
          body: [
            "以比例电流源为基础，可让一个基准支路同时驱动多只输出管，为各级设置不同的偏置电流。",
            "多路输出仍依赖各管匹配和相同工作区。某一路负载改变后，若基准电压和镜像关系足够理想，其他支路电流应近似稳定。"
          ],
          formula: String.raw`I_RR_1=I_{C1}R_2=I_{C2}R_3=\cdots
\qquad(\text{同一提纲的近似比例关系})`
        },
        {
          id: "opamp-active-load",
          type: "application",
          title: "恒流源作为有源负载",
          body: [
            "恒流源的直流电阻不必很大，却能提供很大的交流等效电阻。把它放在放大管集电极代替 $R_C$，可以在相同静态电流下显著提高电压增益。",
            "有源负载还会改变输出节点阻抗，使输出电流更接近恒流特性。阅读电路时，要把“直流静态值”和“交流大信号电阻”分开判断。"
          ],
          formula: String.raw`|\dot A_u|\approx g_mR_{\mathrm{out}},
\qquad R_{\mathrm{out}}\text{ 为输出节点等效交流电阻}`
        },
        {
          id: "opamp-current-source-workflow",
          type: "judgment",
          title: "电流源题的分析顺序",
          bullets: [
            "先找基准支路和参考电流 $I_{REF}$，再确认哪只管子是输出管。",
            "判断两管是否匹配、几何比例是否改变、发射极是否接入电阻 $R_e$。",
            "写基极—发射极回路方程；普通镜像用 $U_{BE1}=U_{BE2}$，微电流源要用对数关系。",
            "最后检查工作区、输出管是否饱和，以及基极电流、有限 $\\beta$ 和器件失配对近似的影响。"
          ]
        }
      ]
    },
    {
      id: "opamp-differential-input",
      title: "差分放大输入级",
      summary: "差分放大电路把两输入拆成差模与共模分量：放大有用差值，同时尽量压低两者共同变化的部分。",
      figures: [
        {
          src: "./assets/source/integrated-opamps/differential-signals.jpg",
          title: "差分信号与共模信号分解",
          caption: "课堂提纲：基本差分结构、差模输入、共模输入与任意输入分解"
        },
        {
          src: "./assets/source/integrated-opamps/differential-gain-and-cmrr.jpg",
          title: "差分增益、共模增益与 CMRR",
          caption: "课堂提纲：差模/共模放大作用、输出叠加、共模抑制比及基本差分电路局限"
        }
      ],
      cards: [
        {
          id: "opamp-basic-diffamp-topology",
          type: "definition",
          title: "基本差分放大电路的结构",
          body: [
            "典型基本差分放大电路由左右对称的共射放大电路组成，两管共享或分别连接尾端元件，具有两个输入端子。",
            "理想对称条件下，两管的静态工作点相同。输出可以取两端之间的电压差，也可以在后续电路中转换为单端输出。"
          ]
        },
        {
          id: "opamp-diffamp-static-balance",
          type: "property",
          title: "零差输入时的静态平衡",
          body: [
            "当两输入端静态电压相等且电路完全对称时，两管集电极静态电流相同，两个集电极静态电位也相同。",
            "若双端输出电压定义为两集电极电位之差，则零差输入时输出为零。这里的“零”来自对称抵消，不代表每只三极管的集电极对地电压为零。"
          ],
          formula: String.raw`u_{i1}=u_{i2}
\Longrightarrow
u_{o1}=u_{o2},
\qquad u_o=u_{o1}-u_{o2}=0
\quad(\text{理想对称})`
        },
        {
          id: "opamp-differential-mode",
          type: "formula",
          title: "差模输入信号",
          body: [
            "差模分量描述两个输入端方向相反、大小相同的变化。差分放大电路最希望放大的就是这一部分。",
            "把差模信号写成两输入之差，并根据零共模条件分配到两个输入端。"
          ],
          formula: String.raw`u_{id}=u_{i1}-u_{i2},
\qquad
u_{i1}=\frac{u_{id}}2,\quad
u_{i2}=-\frac{u_{id}}2
\quad(u_{ic}=0)`
        },
        {
          id: "opamp-common-mode",
          type: "formula",
          title: "共模输入信号",
          body: [
            "共模分量是两个输入端同时出现、方向相同的平均变化。温度漂移、电源波动和外部干扰常以共模形式出现。",
            "差分输入级的理想目标不是放大共模，而是尽可能抑制共模。"
          ],
          formula: String.raw`u_{ic}=\frac{u_{i1}+u_{i2}}2,
\qquad
u_{i1}=u_{i2}=u_{ic}
\quad(u_{id}=0)`
        },
        {
          id: "opamp-arbitrary-signal",
          type: "formula",
          title: "任意输入都拆成差模加共模",
          body: [
            "任意一组两输入信号都可以唯一拆成差模分量与共模分量。先求差、和，再把平均量加到两个输入端。",
            "这一分解是差分放大器计算的核心入口；只要分解正确，后续就可以分别使用差模增益和共模增益。"
          ],
          formula: String.raw`\begin{aligned}
u_{id}&=u_{i1}-u_{i2},&
u_{ic}&=\frac{u_{i1}+u_{i2}}2\\
u_{i1}&=\frac{u_{id}}2+u_{ic},&
u_{i2}&=-\frac{u_{id}}2+u_{ic}
\end{aligned}`
        },
        {
          id: "opamp-differential-gain",
          type: "formula",
          title: "差模电压增益",
          body: [
            "差模增益衡量输入差值变化时，输出变化多少。对有用小信号，应尽量提高 $|A_{ud}|$。",
            "若输出取双端差值，大小常与单端增益相差 2 倍；若输出取某一侧对地电压，则要使用相应的单端定义。做题时必须先确认输出端点和增益定义。"
          ],
          formula: String.raw`A_{ud}=\frac{\Delta u_o}{\Delta u_{id}},
\qquad
u_{id}=u_{i1}-u_{i2}`
        },
        {
          id: "opamp-common-mode-gain",
          type: "formula",
          title: "共模电压增益",
          body: [
            "共模增益衡量两输入端同步变化时输出受到多少影响。该增益的绝对值越小，对温度和共模干扰的抑制越好。",
            "完全对称且无尾端失配时，双端输出的理想共模增益为零；实际器件误差会使它不为零。"
          ],
          formula: String.raw`A_{uc}=\frac{\Delta u_o}{\Delta u_{ic}},
\qquad
|A_{uc}|\text{ 越小越好}`
        },
        {
          id: "opamp-output-superposition",
          type: "formula",
          title: "任意输入下的输出叠加公式",
          body: [
            "把输入拆成差模与共模后，在线性小信号条件下分别计算输出，再叠加。这个公式是差分输入级最稳定的计算落点。",
            "公式中的增益必须与同一个输出定义对应。如果 $A_{ud}$ 使用双端输出定义，$u_o$ 也必须是双端输出电压。"
          ],
          formula: String.raw`u_o=A_{ud}u_{id}+A_{uc}u_{ic}`
        },
        {
          id: "opamp-cmrr",
          type: "formula",
          title: "共模抑制比 CMRR",
          body: [
            "共模抑制比把差模增益与共模增益相比，用来描述“有用差值放大得足够大、共同干扰压得足够小”的程度。",
            "数值形式直接取两者绝对值之比；分贝形式再取 $20\\lg$。CMRR 越大，抑制温漂和共模干扰的能力越强。"
          ],
          formula: String.raw`K_{CMR}=\left|\frac{A_{ud}}{A_{uc}}\right|,
\qquad
K_{CMR}(\mathrm{dB})=20\lg\left|\frac{A_{ud}}{A_{uc}}\right|`
        },
        {
          id: "opamp-cmrr-warning",
          type: "warning",
          title: "理想 CMRR 是无穷大，不是零",
          body: [
            "当共模增益 $A_{uc}=0$ 而差模增益有限时，$|A_{ud}/A_{uc}|$ 趋于无穷大。因此完全对称差分电路的理想共模抑制比应为 $K_{CMR}\\to\\infty$。",
            "新增提纲中理想指标处出现了 $K_{CMR}=0$，与 CMRR 的定义和“越大越好”的性质矛盾，应判定为笔误。"
          ]
        },
        {
          id: "opamp-basic-diffamp-limits",
          type: "warning",
          title: "基本差分电路的局限",
          body: [
            "基本形式的单只三极管集电极对地电压仍会随温度漂移；左右完全对称只能在双端相减时抵消一部分共同漂移，并不能让每一个单端输出都不漂移。",
            "有限尾端电阻、器件失配和单端输出都会削弱共模抑制。因此实际集成运放输入级需要恒流源尾端、有源负载和更精细的匹配。"
          ]
        },
        {
          id: "opamp-improved-input-structures",
          type: "application",
          title: "长尾、恒流源尾端与有源负载",
          body: [
            "增大公共发射极尾端等效电阻会加强共模负反馈，使共模增益下降，但高阻值电阻在集成电路中不易实现。",
            "用恒流源代替长尾电阻可提供很大的交流等效电阻，稳定静态电流并增强共模抑制。中间级再用恒流源作有源负载，可进一步提高电压增益。",
            "新增提纲还列出了长尾式、恒流源式和输入/输出接法的折叠例题，但没有展开题干与答案；本页不补造数值题，只保留可由提纲确认的结构结论。"
          ]
        }
      ]
    },
    {
      id: "opamp-models-metrics",
      title: "技术指标、理想模型与工作区",
      summary: "实际运放用开环增益、输入/输出电阻、共模抑制比、失调和温漂描述；理想模型则把它们推向极限，得到虚短与虚断。",
      figures: [
        {
          src: "./assets/source/integrated-opamps/stages-metrics-and-offset.jpg",
          title: "集成运放后级、符号与主要指标",
          caption: "课堂提纲：有源负载、保护电路、开环差模增益与输入失调电压"
        },
        {
          src: "./assets/source/integrated-opamps/ideal-and-saturation-models.jpg",
          title: "理想运放、线性区与饱和区",
          caption: "课堂提纲：理想参数、虚短虚断、传输特性与非线性输出"
        }
      ],
      cards: [
        {
          id: "opamp-symbol",
          type: "definition",
          title: "运放符号与输入极性",
          body: [
            "运放符号有两个输入端和一个输出端。标有负号的端子为反相输入端：在闭环线性工作条件下，该端电压增加会使输出朝相反方向变化。",
            "标有正号的端子为同相输入端：在闭环线性工作条件下，该端电压增加会使输出朝相同方向变化。不能把符号中的“+”和“−”当成电源正负端。"
          ]
        },
        {
          id: "opamp-open-loop-gain",
          type: "formula",
          title: "开环差模电压增益",
          body: [
            "开环差模增益 $A_{od}$ 是未加外部负反馈时，输出电压与两输入差电压之比。集成运放通常具有很高的开环增益。",
            "工程指标常以分贝表示。符号和图上的输入极性只说明理想变化趋势，真实开环电路因增益很大，很容易进入饱和。"
          ],
          formula: String.raw`A_{od}=\frac{u_o}{u_{i+}-u_{i-}},
\qquad
A_{od}(\mathrm{dB})=20\lg|A_{od}|`
        },
        {
          id: "opamp-input-offset-voltage",
          type: "definition",
          title: "输入失调电压 $U_{IO}$",
          body: [
            "实际运放的内部差分输入级不可能完全对称，所以两输入端短接时，输出不一定严格为零。为了把输出调回零，需要在输入端额外施加的等效补偿电压称为输入失调电压。",
            "提纲给出一般运放的典型输入失调电压约 $1\\sim10\\,\\mathrm{mV}$，高质量运放可小于 $1\\,\\mathrm{mV}$。具体数值仍应以器件手册为准。"
          ],
          formula: String.raw`U_{IO}\approx1\sim10\,\mathrm{mV}
\quad(\text{一般运放典型范围})`
        },
        {
          id: "opamp-offset-drift",
          type: "formula",
          title: "输入失调电压温漂",
          body: [
            "失调还会随温度变化。温漂用输入失调电压对温度的变化率描述，数值越小，直流精度和长期稳定性越好。",
            "温漂的单位常写作 $\\mu\\mathrm V/\\mathrm{^\\circ C}$。它表示折算到输入端的漂移，输出端实际影响还要乘以闭环或开环增益。"
          ],
          formula: String.raw`\alpha_{UIO}=\frac{\mathrm dU_{IO}}{\mathrm dT}`
        },
        {
          id: "opamp-real-metrics",
          type: "property",
          title: "实际运放的主要技术指标",
          bullets: [
            "开环差模增益 $A_{od}$：越大，闭环误差通常越小。",
            "差模输入电阻 $r_{id}$ 与输出电阻 $r_o$：分别希望很大和很小。",
            "共模抑制比 $K_{CMR}$：越大，共模干扰与温漂抑制越强。",
            "输入失调电压 $U_{IO}$、输入偏置电流与失调电流：决定直流误差。",
            "失调温漂、共模输入范围、输出摆幅、带宽和转换速率：决定实际可用范围与动态性能。"
          ],
          note: "指标之间需要权衡。不能只凭一个“高增益”或“低失调”参数判断整个运放是否适合某电路。"
        },
        {
          id: "opamp-ideal-parameters",
          type: "formula",
          title: "理想运放参数",
          body: [
            "理想模型把对理想应用有利的参数分别推向极限：差模增益和输入电阻无穷大，输出电阻趋于零，共模抑制比无穷大，输入失调与输入电流为零。",
            "理想化只用于抓住主要关系。当题目要求考虑有限增益、失调、带宽或输出摆幅时，必须回到实际指标。"
          ],
          formula: String.raw`\begin{aligned}
A_{od}&\to\infty,&r_{id}&\to\infty,&r_o&\to0\\
K_{CMR}&\to\infty,&U_{IO}&=0,&I_{i+}=I_{i-}&=0
\end{aligned}`
        },
        {
          id: "opamp-virtual-short-open",
          type: "formula",
          title: "线性区：虚短与虚断",
          body: [
            "理想运放与外部负反馈共同构成闭环线性放大时，有限输出电压对应两输入差值趋于零，因此 $u_+=u_-$，称为<strong>虚短</strong>。",
            "理想输入电阻无穷大，使两输入端电流都趋于零，称为<strong>虚断</strong>。虚短表示两端电压近似相等，虚断表示两端电流近似为零；两者不是同一种“短路”。"
          ],
          formula: String.raw`\begin{aligned}
u_+&\approx u_-&&(\text{负反馈且未饱和})\\
i_+&\approx i_-\approx0&&(\text{理想输入电阻})
\end{aligned}`
        },
        {
          id: "opamp-saturation-region",
          type: "warning",
          title: "饱和区：输出接近电源轨且不再虚短",
          body: [
            "当输入差值把输出推到正、负输出摆幅极限后，运放进入非线性饱和区。输出只剩接近正、负电源轨的两个极限电平。",
            "此时输入电压差不再被强行压到零，<strong>虚短不成立</strong>；但理想输入电流仍近似为零，因此虚断仍成立。比较器和开环运放正是利用这一工作区判断输入大小。"
          ],
          formula: String.raw`\begin{aligned}
u_+>u_-&\Longrightarrow u_o\approx+U_{OPP}\\
u_+<u_-&\Longrightarrow u_o\approx-U_{OPP}
\end{aligned}`
        }
      ]
    },
    {
      id: "opamp-exam-workflow",
      title: "全章解题主线",
      summary: "先识别电路级间功能，再做差模/共模分解，随后判断运放工作区，最后依据增益、CMRR 和输出定义完成计算。",
      cards: [
        {
          id: "opamp-diagnostic-order",
          type: "judgment",
          title: "拿到集成运放题的判断顺序",
          bullets: [
            "先看题目在问内部结构、偏置电流、差分增益，还是外部闭环应用。",
            "遇到差分输入，先把任意两端信号拆成 $u_{id}$ 与 $u_{ic}$，并确认输出是单端还是双端。",
            "遇到镜像/比例/微电流源，先找基准支路；有发射极电阻时写电压回路和对数关系。",
            "遇到理想运放，先确认是否存在负反馈以及是否仍在输出摆幅内；只有线性区才能使用虚短。",
            "最后检查输出极性、单位、增益定义、共模抑制比和器件工作区。"
          ]
        },
        {
          id: "opamp-calculation-order",
          type: "formula",
          title: "差模/共模计算的固定落点",
          body: [
            "先分解输入，再分别乘增益，最后叠加并计算 CMRR。若题目只给共模增益和 CMRR，可先由定义反求差模增益。",
            "不要把两个输入电压直接相加或相减后随意套一个增益；增益必须与信号定义和输出端定义同时匹配。"
          ],
          formula: String.raw`\begin{aligned}
u_{id}&=u_{i1}-u_{i2},&
u_{ic}&=\frac{u_{i1}+u_{i2}}2\\
u_o&=A_{ud}u_{id}+A_{uc}u_{ic}\\
K_{CMR}&=\left|\frac{A_{ud}}{A_{uc}}\right|
\end{aligned}`
        },
        {
          id: "opamp-common-mistakes",
          type: "warning",
          title: "新增内容中最容易混淆的五点",
          bullets: [
            "把集成运放与集成比较器完全等同；比较器通常处于开环或正反馈，不能默认虚短。",
            "把恒流源的“直流电流稳定”与“交流电阻为零”混淆；作为有源负载时它的交流等效电阻很大。",
            "在双端/单端输出定义之间随意切换，导致差模增益多算或少算 2 倍。",
            "把理想共模抑制比写成 0；正确的是 $K_{CMR}\\to\\infty$。",
            "在任何运放电路上都使用虚短；只有负反馈、线性、未饱和时才成立。"
          ]
        },
        {
          id: "opamp-formula-chain",
          type: "formula",
          title: "第 5 章公式链",
          body: [
            "电流源解决偏置，差分输入级分解并放大信号，CMRR 描述共模抑制，理想模型给出闭环分析所需的虚短虚断。",
            "考试写题时先写适用条件，再写公式，能让结论即使在近似失效时仍然可判分。"
          ],
          formula: String.raw`\begin{aligned}
I_{REF}&\approx\frac{V_{CC}-U_{BE}}{R}\\
u_{i1},u_{i2}&\longrightarrow
\{u_{id},u_{ic}\}\\
u_o&=A_{ud}u_{id}+A_{uc}u_{ic}\\
K_{CMR}&=\left|\frac{A_{ud}}{A_{uc}}\right|\\
\text{线性负反馈}&\Longrightarrow
u_+\approx u_-,\quad i_+=i_-\approx0
\end{aligned}`
        }
      ]
    }
  ]
};
