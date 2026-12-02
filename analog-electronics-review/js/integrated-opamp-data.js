window.ANALOG_INTEGRATED_OPAMP_CHAPTER = {
  id: "integrated-opamps",
  number: "05",
  title: "集成运算放大电路",
  english: "Integrated Operational Amplifiers",
  accent: "indigo",
  summary: "从集成电路的器件限制和四级内部结构出发，理解电流源偏置、差分输入级、共模抑制与理想运放模型，形成“读结构—分信号—算增益—判工作区”的分析主线。",
  examFocus: [
    "运放内部四级结构",
    "镜像/比例/微电流源",
    "差分与共模信号",
    "差模/共模增益",
    "共模抑制比",
    "长尾式与恒流源式",
    "中间级有源负载",
    "失调与输入偏置电流",
    "带宽与转换速率",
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
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-01.jpg",
              title: "镜像电流源课件",
              caption: "参考电流、基极电流分流以及有限 β 对镜像精度的修正"
            }
          ],
          body: [
            "基准支路先产生参考电流 $I_{REF}$。对称连接的第二只晶体管复制这只基准管的基极—发射极电压，使输出支路电流近似等于参考电流。",
            "“镜像”依赖器件参数匹配和两只晶体管处于相同工作区。若两管的 $\\beta$、饱和电流或温度特性差异较大，镜像比例就会偏离。",
            "基准支路中，电阻 $R$ 上的电压约等于电源电压减去二极管的 $U_{BE}$。因此先用欧姆定律确定参考电流，再由匹配关系得到输出电流。",
            "若两管完全相同，基极支路要同时提供两管的基极电流，因此参考电流中有 $2I_B$ 被分流。只有在 $\\beta\\gg2$ 时，才有 $I_{C2}\\approx I_{REF}$。"
          ],
          formula: String.raw`\begin{aligned}
I_{REF}&\approx\frac{V_{CC}-U_{BE1}}{R}\\
I_{C2}&=I_{REF}-2I_B
=I_{REF}\frac{1}{1+2/\beta}\\
\beta\gg2&\Longrightarrow I_{C2}\approx I_{REF}
\end{aligned}`
        },
        {
          id: "opamp-proportional-source",
          type: "formula",
          title: "比例电流源",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-02.jpg",
              title: "比例电流源课件",
              caption: "两管发射极电阻决定集电极电流比例"
            }
          ],
          body: [
            "若基准管和输出管连接的电阻不同，两管电流不再按 1:1 镜像，而由电阻比例决定。",
            "比例关系建立在两管 $U_{BE}$ 近似相等、器件匹配且忽略基极电流的前提上。比例电流源适合给不同内部支路分配不同的静态电流。"
          ],
          formula: String.raw`\begin{aligned}
U_{BE1}+I_{E1}R_1&\approx U_{BE2}+I_{E2}R_2\\
I_{E1}R_1&\approx I_{E2}R_2\\
I_{C2}&\approx I_{C1}\frac{R_1}{R_2}\approx I_{REF}\frac{R_1}{R_2}
\end{aligned}`
        },
        {
          id: "opamp-micro-current-source",
          type: "formula",
          title: "微电流源：用发射极电阻产生小电流",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-03.jpg",
              title: "微电流源课件",
              caption: "在镜像电流源的输出管发射极接入 Re，使 UBE2<UBE1，从而得到较小的 IC2"
            }
          ],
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
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-04.jpg",
              title: "多路电流源与有源负载课件",
              caption: "多路电流源按发射极电阻分配电流；恒流源替代 Rc 可提高交流等效负载"
            }
          ],
          body: [
            "以比例电流源为基础，可让一个基准支路同时驱动多只输出管，为各级设置不同的偏置电流。",
            "多路输出仍依赖各管匹配和相同工作区。某一路负载改变后，若基准电压和镜像关系足够理想，其他支路电流应近似稳定。"
          ],
          formula: String.raw`I_{C1}R_{e1}\approx I_{C2}R_{e2}
\approx I_{C3}R_{e3}\approx\cdots
\qquad(U_{BE}\text{ 近似相同})`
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
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-05.jpg",
              title: "基本差分放大电路课件",
              caption: "双端输入、双端输出的完全对称基本差分放大电路"
            }
          ],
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
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-06.jpg",
              title: "差模与共模信号课件",
              caption: "差模输入两端大小相等、极性相反；共模输入两端大小相等、极性相同"
            }
          ],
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
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-07.jpg",
              title: "任意输入信号分解课件",
              caption: "任模信号=差模分量+共模分量"
            }
          ],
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
            "本页下一部分已根据完整课件补齐长尾式、恒流源式的静态与动态分析方法，并把例题 1～4 单独整理成知识卡。"
          ]
        },
        {
          id: "opamp-example-diff-common",
          type: "example",
          title: "例 1：由两输入电压同时求差模、共模与输出",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-08.jpg",
              title: "差分放大电路例 1",
              caption: "两输入分别为 5.0005 V 和 4.9995 V；比较理想与有限 CMRR 时的输出"
            }
          ],
          body: [
            "$u_{i1}=5.0005\\,\\mathrm V$、$u_{i2}=4.9995\\,\\mathrm V$，所以 $u_{id}=0.001\\,\\mathrm V$，$u_{ic}=5\\,\\mathrm V$。",
            "$A_{ud}=80\\,\\mathrm{dB}=10^4$。若 $K_{CMR}\\to\\infty$，则 $A_{uc}=0$，$u_o=10\\,\\mathrm V$。",
            "若 $K_{CMR}=100\\,\\mathrm{dB}=10^5$，则 $A_{uc}=A_{ud}/K_{CMR}=0.1$，输出还要叠加 $5\\times0.1=0.5\\,\\mathrm V$，得到 $10.5\\,\\mathrm V$。"
          ]
        },
        {
          id: "opamp-example-ecg-cmrr",
          type: "example",
          title: "例 2：心电图信号与 50 Hz 共模干扰",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-09.jpg",
              title: "差分放大电路例 2",
              caption: "由有用差模信号和共模噪声的允许输出反推所需 CMRR"
            }
          ],
          body: [
            "心电信号约 $2\\,\\mathrm{mV}$，要求输出 $5\\,\\mathrm V$，所需差模增益为 $A_{ud}=5/0.002=2500$。",
            "共模噪声约 $5\\,\\mathrm{mV}$，输出允许不超过 $50\\,\\mathrm{mV}$，所以共模增益最大为 $A_{uc}=0.05/0.005=10$。",
            "$K_{CMR}=20\\lg(2500/10)=47.96\\,\\mathrm{dB}$。LM741 的典型 CMRR 约 $96\\,\\mathrm{dB}$，满足要求。"
          ]
        },
        {
          id: "opamp-example-output-voltage",
          type: "example",
          title: "例 3：由输入、差模增益和 CMRR 求输出",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-10.jpg",
              title: "差分放大电路例 3",
              caption: "先由 CMRR 反求共模增益，再用差模/共模叠加求输出电压"
            }
          ],
          body: [
            "$u_{i1}=12\\,\\mathrm{mV}$、$u_{i2}=4\\,\\mathrm{mV}$，故 $u_{id}=8\\,\\mathrm{mV}$、$u_{ic}=8\\,\\mathrm{mV}$。",
            "$A_{uc}=A_{ud}/K_{CMR}=75/150=0.5$，所以 $u_o=0.008\\times75+0.008\\times0.5=0.604\\,\\mathrm V$。"
          ]
        },
        {
          id: "opamp-example-coefficients",
          type: "example",
          title: "例 4：由输出电压表达式反求增益",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-11.jpg",
              title: "差分放大电路例 4",
              caption: "由 uo=1000ui1−999ui2 的系数反求 Aud、Auc 与 CMRR"
            }
          ],
          body: [
            "把 $u_o=1000u_{i1}-999u_{i2}$ 与 $u_o=(A_{ud}+A_{uc}/2)u_{i1}-(A_{ud}-A_{uc}/2)u_{i2}$ 对比，可得两个方程。",
            "相加得 $2A_{ud}=1999$，故 $A_{ud}=999.5$；两式相减得 $A_{uc}=1$。因此 $K_{CMR}=999.5$，约 $59.99\\,\\mathrm{dB}$。"
          ]
        }
      ]
    },
    {
      id: "opamp-long-tail",
      title: "长尾式与恒流源式差分电路",
      summary: "公共发射极尾端元件只对共模信号形成强负反馈，对差模信号近似不提供负反馈；由此在保留差模增益的同时压低共模漂移。",
      figures: [
        {
          src: "./assets/source/integrated-opamps/courseware/lecture-12.jpg",
          title: "长尾式差分放大电路",
          caption: "长尾电阻 Re 引入共模负反馈，同时负电源补偿尾端直流压降"
        },
        {
          src: "./assets/source/integrated-opamps/courseware/lecture-16.jpg",
          title: "恒流源式差分放大电路",
          caption: "以恒流管 VT3 替代长尾电阻，提供很大的交流等效电阻"
        }
      ],
      cards: [
        {
          id: "opamp-long-tail-topology",
          type: "definition",
          title: "长尾式差分电路与共模负反馈",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-12.jpg",
              title: "长尾式差分电路课件",
              caption: "公共发射极电阻 Re 称长尾电阻；负电源 -VEE 补偿其直流压降"
            }
          ],
          body: [
            "两只输入管共享公共发射极电阻 $R_e$，该电阻称为“长尾电阻”。它使两管发射极电流之和受到约束，从而对两输入端共同变化的共模信号形成强负反馈。",
            "差模输入使一管电流增加、另一管电流减少，总发射极电流近似不变，因此 $R_e$ 对差模信号近似没有负反馈。",
            "$R_e$ 越大，共模负反馈越强，共模增益和单管零漂越小；负电源用于补偿 $R_e$ 上的直流压降，维持合适偏置。"
          ]
        },
        {
          id: "opamp-long-tail-static",
          type: "formula",
          title: "长尾式电路静态工作点",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-13.jpg",
              title: "长尾式差分电路静态分析",
              caption: "利用左右对称和尾端电流 2IEQ 写基极回路电压方程"
            }
          ],
          body: [
            "零差输入时，左右完全对称，两管静态量相等，尾端电流为 $2I_{EQ}$。",
            "先由基极回路求 $I_{BQ}$，再求 $I_{CQ}$、集电极对地电位和基极对地电位。"
          ],
          formula: String.raw`\begin{aligned}
I_{BQ}&=\frac{V_{EE}-U_{BEQ}}
{R+2(1+\beta)R_e}\\
I_{CQ}&\approx\beta I_{BQ}\\
U_{CQ}&=V_{CC}-I_{CQ}R_C\\
U_{BQ}&\approx-I_{BQ}R
\end{aligned}`
        },
        {
          id: "opamp-long-tail-dynamic",
          type: "formula",
          title: "长尾式电路的差模动态分析",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-14.jpg",
              title: "长尾式差分电路交流通路",
              caption: "差模条件下尾端节点近似交流地，可拆成两个对称半电路"
            }
          ],
          body: [
            "差模交流分析时，尾端节点总电流变化近似为零，可视为交流地。每半个电路都等效为带 $R_C$ 的共射放大器。",
            "负载 $R_L$ 跨接在两个集电极之间，对每个半电路等效为 $R_L/2$。两集电极电压变化方向相反。"
          ],
          formula: String.raw`\begin{aligned}
\Delta u_{C1}
&=-\frac{\beta\left(R_C\parallel R_L/2\right)}
{R+r_{be}}\Delta u_{i1}\\
\Delta u_o&=\Delta u_{C1}-\Delta u_{C2}\\
A_d&=\frac{\Delta u_o}{\Delta u_{i1}-\Delta u_{i2}}
=-\frac{\beta(R_C\parallel R_L/2)}{R+r_{be}}
\end{aligned}`
        },
        {
          id: "opamp-long-tail-ports",
          type: "formula",
          title: "长尾式电路的输入、输出电阻",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-15.jpg",
              title: "长尾式差分电路增益与端口电阻",
              caption: "双端输入电阻由两个半电路串联计；双端输出电阻为两只 Rc 串联"
            }
          ],
          body: [
            "差模输入时两个基极—发射极支路串联，因此差模输入电阻约为两个半电路输入电阻之和。",
            "双端输出时，从两个集电极之间看进去，两个 $R_C$ 串联。若输出只取一侧，则端口电阻应改成单端定义。"
          ],
          formula: String.raw`R_{id}=2(R+r_{be}),
\qquad R_o=2R_C
\quad(\text{双端输出})`
        },
        {
          id: "opamp-constant-current-tail-static",
          type: "formula",
          title: "恒流源式差分电路的静态分析",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-17.jpg",
              title: "恒流源式差分电路静态分析",
              caption: "先求 VT3 的尾端电流，再由左右对称各分得一半"
            }
          ],
          body: [
            "三极管 $VT_3$ 作为尾端恒流管，偏置由 $R_{b1}$、$R_{b2}$、$R_e$ 决定。忽略 $VT_3$ 基极电流时，先求分压得到 $U_{R_{b1}}$。",
            "随后由 $VT_3$ 发射极电阻求尾端电流，左右输入管在对称条件下各承担一半。"
          ],
          formula: String.raw`\begin{aligned}
U_{R_{b1}}&\approx
\frac{R_{b1}}{R_{b1}+R_{b2}}(V_{CC}+V_{EE})\\
I_{CQ3}&\approx I_{EQ3}
=\frac{U_{R_{b1}}-U_{BEQ3}}{R_e}\\
I_{CQ1}&=I_{CQ2}\approx\frac12I_{CQ3}
\end{aligned}`
        },
        {
          id: "opamp-constant-current-tail-dynamic",
          type: "application",
          title: "恒流源式电路的动态等效",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-18.jpg",
              title: "恒流源式差分电路动态分析",
              caption: "恒流管对差模信号相当于阻值很大的长尾电阻"
            }
          ],
          body: [
            "理想恒流源对交流信号具有很大的等效电阻，并对共模变化提供强烈负反馈；对差模信号的影响仍近似可忽略。",
            "因此恒流源式差分电路的差模交流通路和基本公式与长尾式相同，主要优势是用有限电源和芯片面积获得更高的共模抑制。"
          ],
          formula: String.raw`A_d\approx-\frac{\beta(R_C\parallel R_L/2)}{R+r_{be}},
\qquad
R_{id}\approx2(R+r_{be}),
\quad R_o\approx2R_C`
        },
        {
          id: "opamp-tail-structure-comparison",
          type: "judgment",
          title: "基本式、长尾式、恒流源式的选择",
          bullets: [
            "<strong>基本式</strong>：结构最简单，但单端输出温漂和有限共模抑制是明显缺点。",
            "<strong>长尾式</strong>：用大 $R_e$ 引入共模负反馈，CMRR 提高；但大电阻占用芯片面积且需要合适直流压降。",
            "<strong>恒流源式</strong>：以恒流管提供大交流等效电阻，兼顾静态电流稳定和高 CMRR，是集成运放输入级的常用结构。",
            "题目若给出尾端电阻 $R_e$，按长尾式求静态与动态；若尾端为恒流管，则先求恒流管电流，再按对称各分一半。"
          ]
        }
      ]
    },
    {
      id: "opamp-middle-stage",
      title: "中间级与有源负载",
      summary: "中间级负责提供主要电压增益；恒流源有源负载用高交流等效电阻换取高增益，并把差分输入转换为单端输出。",
      figures: [
        {
          src: "./assets/source/integrated-opamps/courseware/lecture-19.jpg",
          title: "有源负载单管共射放大电路",
          caption: "VT3、VT2 构成镜像电流源，VT2 作为 VT1 的有源负载"
        },
        {
          src: "./assets/source/integrated-opamps/courseware/lecture-20.jpg",
          title: "有源负载差分放大电路",
          caption: "差分输入、单端输出，并利用电流镜把差模电流变化转换为输出电流"
        }
      ],
      cards: [
        {
          id: "opamp-middle-stage-requirements",
          type: "definition",
          title: "中间级的任务与指标",
          body: [
            "中间级的首要任务是提供足够大的电压放大倍数，使整个运放具有很高的开环增益。",
            "同时希望中间级输入电阻较高、对前级负担小；还能向输出级提供足够的控制电流。恒流源有源负载和复合晶体管正是为这些目标服务。"
          ]
        },
        {
          id: "opamp-active-load-common-emitter",
          type: "application",
          title: "镜像电流源作共射级有源负载",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-19.jpg",
              title: "有源负载单管共射电路课件",
              caption: "VT1 为放大管；VT2 为有源负载；VT3、VT2 构成镜像电流源"
            }
          ],
          body: [
            "$VT_1$ 是放大管，$VT_2$ 是负载管。$VT_3$、$VT_2$ 构成镜像电流源，用参考电流设置 $VT_2$ 的静态电流。",
            "$VT_2$ 的直流压降和静态电流可受控制，但对交流信号提供很高的等效电阻，因此共射级能获得远高于普通电阻负载的电压增益。"
          ],
          formula: String.raw`I\approx\frac{V_{CC}-U_{BE3}}{R},
\qquad |A_u|\approx g_mR_{\mathrm{out}}`
        },
        {
          id: "opamp-active-load-diffamp",
          type: "formula",
          title: "有源负载差分放大电路",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-20.jpg",
              title: "有源负载差分放大电路课件",
              caption: "差分输入、单端输出；电流镜完成差分到单端的转换"
            }
          ],
          body: [
            "输入级采用差分输入、单端输出。尾端恒流源决定总工作电流，顶部 $VT_3$、$VT_4$ 镜像电流源既作为有源负载，也完成差分到单端的转换。",
            "差模输入使 $i_{C1}$ 与 $i_{C2}$ 反向变化；镜像关系使输出节点电流变化叠加，实现约等于双端输出时的差模电流响应。"
          ],
          formula: String.raw`\Delta i_o=\Delta i_{C4}-\Delta i_{C2}
\approx2\Delta i_{C4}
\qquad(\text{差模小信号})`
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
          id: "opamp-input-offset-current",
          type: "formula",
          title: "输入失调电流与温漂",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-21.jpg",
              title: "输入失调电流与温漂课件",
              caption: "输入失调电流定义为输出电压为零时两输入端偏置电流之差"
            }
          ],
          body: [
            "即使两输入端处于相同外部电压，内部差分输入级的偏置电流也不会完全相等。输出电压为零时，两输入端偏置电流之差的绝对值称为输入失调电流。",
            "一般运放输入失调电流约为几十到上百纳安，高质量运放可低于 $1\\,\\mathrm{nA}$。其温漂用 $I_{IO}$ 对温度的变化率描述。"
          ],
          formula: String.raw`I_{IO}=|I_{B1}-I_{B2}|,
\qquad
\alpha_{IIO}=\frac{\mathrm dI_{IO}}{\mathrm dT}`
        },
        {
          id: "opamp-input-bias-current",
          type: "formula",
          title: "输入偏置电流与差模输入电阻",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-22.jpg",
              title: "输入偏置电流、差模输入电阻与 CMRR 课件",
              caption: "输入偏置电流取两输入端电流平均值；rid 描述差模输入电压对电流的比值"
            }
          ],
          body: [
            "输入偏置电流 $I_{IB}$ 是输出电压为零时两输入端偏置电流的平均值。它流过外部源阻抗会形成直流误差。",
            "差模输入电阻 $r_{id}$ 是差模输入电压变化与差模输入电流变化之比，一般运放可达数兆欧；更大值更有利于减轻信号源负载。"
          ],
          formula: String.raw`I_{IB}=\frac{I_{B1}+I_{B2}}2,
\qquad
r_{id}=\frac{\Delta U_{id}}{\Delta I_{id}}`
        },
        {
          id: "opamp-input-limits-bandwidth",
          type: "property",
          title: "最大输入电压与开环带宽",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-23.jpg",
              title: "输入电压范围与 −3 dB 带宽课件",
              caption: "最大共模输入、最大差模输入以及开环差模增益下降 3 dB 的频率"
            }
          ],
          body: [
            "最大共模输入电压 $U_{Icm}$ 表示输入级能正常承受的共模输入范围。",
            "最大差模输入电压 $U_{Idm}$ 表示同相端与反相端之间允许承受的最大电压，超过后可能造成输入级结反偏过载。",
            "开环上限频率 $f_H$ 是开环差模增益 $A_{od}$ 比低频值下降 $3\\,\\mathrm{dB}$ 的频率，一般运放可能只有几赫到几千赫。"
          ]
        },
        {
          id: "opamp-gain-bandwidth-slew-rate",
          type: "formula",
          title: "单位增益带宽与转换速率",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-24.jpg",
              title: "单位增益带宽与转换速率课件",
              caption: "BW_G 对应开环增益下降到 0 dB；SR 描述大阶跃下输出电压的最大变化率"
            }
          ],
          body: [
            "单位增益带宽 $BW_G$ 是开环差模增益下降到 $0\\,\\mathrm{dB}$、即 $|A_{od}|=1$ 时的频率。",
            "转换速率 $S_R$ 是额定负载下输入大幅阶跃时，输出电压的最大变化率。它限制大信号快速变化能力；输入信号的变化率不能无限增大。",
            "其他常见指标还包括最大输出电压、静态功耗、输出电阻等。"
          ],
          formula: String.raw`BW_G:\quad 20\lg|A_{od}|=0\,\mathrm{dB},
\qquad
S_R=\left.\frac{\mathrm du_o}{\mathrm dt}\right|_{\max}
\quad(\mathrm{V/\mu s})`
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
            "最大共模/差模输入电压：决定输入级允许的工作范围。",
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
          id: "opamp-real-linear-range",
          type: "formula",
          title: "实际运放线性区到底有多窄",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-26.jpg",
              title: "实际运放传输特性与线性区",
              caption: "有限开环增益使传输曲线在原点附近形成一段很窄的线性区，然后进入饱和"
            }
          ],
          body: [
            "实际运放的开环增益有限，输出与输入差近似满足 $u_o\\approx A_{od}(u_+-u_-)$，但只在输出尚未触及饱和电平时成立。",
            "以 F007 为例，$|U_{OPP}|\\approx14\\,\\mathrm V$、$A_{od}\\approx2\\times10^5$，输入差允许范围约为 $|u_+-u_-|\\le U_{OPP}/A_{od}=\\pm70\\,\\mu\\mathrm V$。一旦超过，输出进入非线性饱和。"
          ],
          formula: String.raw`|u_+-u_-|\le\frac{|U_{OPP}|}{A_{od}}
\qquad(\text{线性区边界})`
        },
        {
          id: "opamp-saturation-region",
          type: "warning",
          title: "饱和区：输出接近电源轨且不再虚短",
          figures: [
            {
              src: "./assets/source/integrated-opamps/courseware/lecture-25.jpg",
              title: "理想运放非线性区传输特性",
              caption: "理想运放输入电流仍为零，但输出在正、负饱和电平之间切换"
            }
          ],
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
      figures: [
        {
          src: "./assets/source/integrated-opamps/courseware/courseware-summary.jpg",
          title: "第 5 章课件缩略总览",
          caption: "按电流源、差分输入级、长尾/恒流源式、中间级与理想运放整理的 26 张课件索引"
        }
      ],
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
          title: "第 5 章最容易混淆的六点",
          bullets: [
            "把集成运放与集成比较器完全等同；比较器通常处于开环或正反馈，不能默认虚短。",
            "把恒流源的“直流电流稳定”与“交流电阻为零”混淆；作为有源负载时它的交流等效电阻很大。",
            "在双端/单端输出定义之间随意切换，导致差模增益多算或少算 2 倍。",
            "把理想共模抑制比写成 0；正确的是 $K_{CMR}\\to\\infty$。",
            "在任何运放电路上都使用虚短；只有负反馈、线性、未饱和时才成立。",
            "把开环带宽 $f_H$ 与单位增益带宽 $BW_G$ 混为一谈：前者是下降 3 dB 的频率，后者是增益降到 1 的频率。"
          ]
        },
        {
          id: "opamp-formula-chain",
          type: "formula",
          title: "第 5 章公式链",
          body: [
            "电流源解决偏置，差分输入级分解并放大信号，CMRR 描述共模抑制，理想模型给出闭环分析所需的虚短虚断。",
            "长尾式和恒流源式通过尾端高交流阻抗加强共模负反馈；有源负载提高中间级增益；实际技术指标描述失调、带宽和动态限制。"
          ],
          formula: String.raw`\begin{aligned}
I_{REF}&\approx\frac{V_{CC}-U_{BE}}{R}\\
u_{i1},u_{i2}&\longrightarrow
\{u_{id},u_{ic}\}\\
u_o&=A_{ud}u_{id}+A_{uc}u_{ic}\\
K_{CMR}&=\left|\frac{A_{ud}}{A_{uc}}\right|\\
A_d&\approx-\frac{\beta(R_C\parallel R_L/2)}{R+r_{be}}\\
SR&=\left.\frac{\mathrm du_o}{\mathrm dt}\right|_{\max}\\
\text{线性负反馈}&\Longrightarrow
u_+\approx u_-,\quad i_+=i_-\approx0
\end{aligned}`
        }
      ]
    }
  ]
};
