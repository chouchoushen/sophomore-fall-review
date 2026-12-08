window.ANALOG_SIGNAL_OPERATION_CHAPTER = {
  id: "signal-operations",
  number: "07",
  title: "模拟信号运算电路",
  english: "Analog Signal Operation Circuits",
  accent: "forest",
  summary:
    "以理想运放、虚短和虚断为分析起点，系统掌握比例、加减运算、积分和微分电路，并理解三运放数据放大器的对称结构与单端转换作用。",
  examFocus: [
    "虚短与虚断的成立条件",
    "反相比例与同相比例",
    "电压跟随器",
    "差分比例电路",
    "三运放数据放大器",
    "反相与同相求和",
    "积分与微分电路",
    "波形转换和相位关系"
  ],
  themes: [
    {
      id: "opamp-operation-foundation",
      title: "理想运放与运算电路分析",
      summary:
        "运算电路通常依靠负反馈把输出限制在线性区，再通过虚短、虚断和节点电流方程求输入输出关系。",
      cards: [
        {
          id: "signal-operation-overview",
          type: "definition",
          title: "模拟信号运算电路主线",
          figures: [
            {
              src: "./assets/source/signal-operations/operation-circuits-overview.jpg",
              title: "模拟信号运算电路知识提纲",
              caption:
                "比例、求和、积分、微分是本章主线；对数/指数电路基本不考，乘除电路不作为本章要求。"
            }
          ],
          body: [
            "运放本身只提供高开环增益，通过不同外部元件构成负反馈网络，才能实现稳定的比例、加减、积分和微分等功能。",
            "本章绝大多数线性运算电路都满足深度负反馈条件，因此可用理想运放模型分析。计算结果还要检查输出是否超出运放线性输出范围。"
          ],
          bullets: [
            "比例电路改变幅值，可同相或反相。",
            "求和电路利用节点电流相加。",
            "积分、微分电路利用电容的电压—电流动态关系。"
          ]
        },
        {
          id: "virtual-short-open-conditions",
          type: "formula",
          title: "虚短与虚断",
          body: [
            "理想运放输入电阻趋于无穷，两个输入端几乎不吸取电流，因此 $i_+=i_-\\approx0$，称为<strong>虚断</strong>。",
            "在深度负反馈、工作在线性区且输出未饱和时，有限输出电压除以极高开环增益，使两输入电压差几乎为零，因此 $u_+\\approx u_-$，称为<strong>虚短</strong>。",
            "虚短与虚地不是同一概念。反相比例电路的同相端接地时才有 $u_-\\approx u_+=0$，称为虚地；差分电路和同相电路一般只有虚短。"
          ],
          formula: String.raw`u_+\approx u_-,
\qquad
i_+\approx i_-\approx0
\qquad(\text{理想运放，深度负反馈，线性区})`
        },
        {
          id: "linear-operation-method",
          type: "judgment",
          title: "线性运算电路的固定分析顺序",
          body: [
            "先确认电路存在负反馈、输出未饱和，再使用虚短和虚断。开环或正反馈电路不能默认使用虚短。",
            "对反相输入端列 KCL 时，理想运放输入支路电流为零；对同相端列节点方程时，应同时考虑偏置平衡电阻，不能随手把 $u_+$ 当成零。",
            "写出输出表达式后，检查量纲、输入为零时的输出、电阻开路/短路极限和最大输出电压。"
          ],
          bullets: [
            "反相结构：输入信号接反相端，输出与输入反相。",
            "同相结构：输入信号接同相端，输出与输入同相。",
            "深度负反馈下，输入端电压由外电路和虚短共同约束。"
          ]
        },
        {
          id: "negative-feedback-condition",
          type: "warning",
          title: "为什么运算电路必须检查负反馈",
          body: [
            "虚短来自极高开环增益与负反馈的共同作用，不是理想运放的绝对端口定律。",
            "如果电路接成正反馈、比较器开环或输出已经饱和，两输入电压差可以明显不为零，虚短会失效；但理想输入电阻仍然很大，虚断仍可成立。"
          ]
        }
      ]
    },
    {
      id: "proportional-circuits",
      title: "比例运算电路",
      summary:
        "反相比例、同相比例和差分比例分别对应反相、同相与减法运算；重点核对反馈类型、平衡电阻和输入电阻。",
      cards: [
        {
          id: "inverting-amplifier",
          type: "formula",
          title: "反相比例运算电路",
          figures: [
            {
              src: "./assets/source/signal-operations/ratio-circuits-comparison.jpg",
              title: "三种比例运算电路的比较",
              caption:
                "从左到右依次为反相输入、同相输入和差分输入；平衡电阻、输入电阻与“虚地”条件是选择题常考点。"
            }
          ],
          body: [
            "输入电阻 $R_1$ 一端接输入，另一端为反相输入端。由于 $u_-\\approx u_+=0$，反相输入端形成虚地。",
            "由虚断，$R_1$ 与 $R_F$ 中电流几乎相等。输入电流从 $u_i$ 流向虚地，反馈电流继续流向输出，因此输出与输入反相。",
            "若 $R_F=R_1$，闭环增益为 $-1$，电路成为单位增益倒相器。"
          ],
          formula: String.raw`A_{uf}=\frac{u_o}{u_i}
=-\frac{R_F}{R_1},
\qquad
R_2=R_1\parallel R_F`
        },
        {
          id: "inverting-input-resistance",
          type: "property",
          title: "反相比例的输入电阻与平衡电阻",
          body: [
            "由于反相端为虚地，信号源看到的输入电阻近似就是 $R_1$，通常不可能做到很高。",
            "同相端平衡电阻 $R_2=R_1\\parallel R_F$ 用于补偿两输入端偏置电流产生的直流误差，它不是信号通路中的反馈电阻。",
            "提高增益若通过减小 $R_1$ 实现，会进一步降低输入电阻；需要高输入阻抗时应考虑同相结构或仪表放大器。"
          ],
          formula: String.raw`R_{if}\approx R_1,
\qquad
R_{\rm balance}=R_1\parallel R_F`
        },
        {
          id: "noninverting-amplifier",
          type: "formula",
          title: "同相比例运算电路",
          body: [
            "输入信号直接接到同相端，反馈电压接在反相端。由虚短 $u_-\\approx u_+=u_i$，反相端不再虚地。",
            "理想输入电阻很高，输出与输入同相。闭环增益至少为 1，因此同相比例放大不能衰减输入信号。",
            "平衡电阻通常取 $R_2=R_1\\parallel R_F$，用于降低偏置电流引起的输出误差。"
          ],
          formula: String.raw`A_{uf}=\frac{u_o}{u_i}
=1+\frac{R_F}{R_1},
\qquad
u_o=\left(1+\frac{R_F}{R_1}\right)u_+`
        },
        {
          id: "voltage-follower",
          type: "application",
          title: "电压跟随器",
          body: [
            "同相比例的 $R_F=0$ 或反馈支路直流电阻为零时，得到 $A_{uf}=1$，输出电压近似等于输入电压。",
            "电压跟随器具有很高的输入电阻和很低的输出电阻，适合做阻抗缓冲，把高阻信号源与低阻负载隔离。",
            "跟随器仍是深度负反馈线性电路，因此 $u_-\\approx u_+$；不能把它误认为没有反馈。"
          ],
          formula: String.raw`u_o\approx u_i,
\qquad
A_{uf}\approx1`
        },
        {
          id: "differential-subtractor",
          type: "formula",
          title: "差分比例运算电路（减法器）",
          body: [
            "差分比例电路让两个输入分别作用于同相端和反相端，实现差分信号放大并转换为单端输出。",
            "当 $R_1=R_1'$ 且 $R_F=R_F'$ 时，电路完全对称，共模分量被抵消，输出只与两输入之差有关。",
            "该电路满足虚短，但反相端电压一般不为零，因此<strong>有虚短、无虚地</strong>。差模输入电阻约为 $2R_1$，并不高。"
          ],
          formula: String.raw`A_{uf}=\frac{u_o}{u_i-u_i'}
=-\frac{R_F}{R_1},
\qquad
R_1=R_1',\quad R_F=R_F'`
        }
      ]
    },
    {
      id: "summing-and-data-amplifier",
      title: "求和电路与数据放大器",
      summary:
        "多路输入通过节点电流相加实现求和；三运放数据放大器用高输入阻抗的第一级和差分第二级完成微弱差分信号的精密放大。",
      cards: [
        {
          id: "inverting-summing",
          type: "formula",
          title: "反相输入求和电路",
          figures: [
            {
              src: "./assets/source/signal-operations/summing-circuits.jpg",
              title: "反相与同相输入求和电路",
              caption:
                "反相求和利用虚地列 KCL；同相求和先求同相端等效电压，再乘同相比例增益。"
            }
          ],
          body: [
            "多路输入电阻都接到反相端，反相端为虚地。各支路电流在节点处代数相加，并全部流过反馈电阻。",
            "当所有输入电阻相等为 $R$ 时，输出等于各输入之和再乘统一增益 $-R_F/R$。",
            "平衡电阻取所有接到节点的电阻并联值：$R'=R_1\\parallel R_2\\parallel R_3\\parallel R_F$。"
          ],
          formula: String.raw`u_o=-\left(
\frac{R_F}{R_1}u_{i1}
+\frac{R_F}{R_2}u_{i2}
+\frac{R_F}{R_3}u_{i3}
\right)
\qquad
R_1=R_2=R_3=R\Rightarrow
u_o=-\frac{R_F}{R}(u_{i1}+u_{i2}+u_{i3})`
        },
        {
          id: "noninverting-summing",
          type: "formula",
          title: "同相输入求和电路",
          body: [
            "先用弥尔曼定理或节点 KCL 求同相端等效电压 $u_+$，再用同相比例增益 $1+R_F/R_1$ 放大。",
            "各路输入通过各自电阻接到同相端，并非直接把电压相加；只有取适当的等权电阻，才能得到等权平均或等权和。",
            "同相结构的输入电阻较高，但多路输入之间会通过公共节点相互影响，计算时不能忽略其他输入支路。"
          ],
          formula: String.raw`u_+=\left(
\frac{R_+}{R_1'}u_{i1}
+\frac{R_+}{R_2'}u_{i2}
+\frac{R_+}{R_3'}u_{i3}
\right),
\qquad
R_+=R_1'\parallel R_2'\parallel R_3'\parallel R'
\qquad
u_o=\left(1+\frac{R_F}{R_1}\right)u_+`
        },
        {
          id: "three-opamp-data-amplifier",
          type: "application",
          title: "三运放数据放大器",
          figures: [
            {
              src: "./assets/source/signal-operations/three-opamp-data-amplifier.jpg",
              title: "三运放数据放大器",
              caption:
                "A1、A2 组成对称差分输入级，A3 组成差分比例级；第一级决定高输入阻抗和共模抑制，第二级完成单端转换。"
            }
          ],
          body: [
            "A1、A2 都从同相端接收输入，因此整个放大器具有很高的输入电阻，适合传感器和微弱信号。",
            "当 $R_2=R_3$ 且电路完全对称时，差模信号使 $R_1$ 的中点保持交流地电位，A1、A2 等效为同相比例放大，输出大小相等、极性相反。",
            "A3 是差分比例电路，把双端差值转换为单端输出。整体差模增益由第一级增益和第二级比例共同决定。"
          ],
          formula: String.raw`A_d=\left(1+\frac{2R_2}{R_1}\right)
\frac{R_6}{R_4}
\qquad(R_2=R_3,\ R_4=R_5,\ R_6=R_7)`
        },
        {
          id: "data-amplifier-advantages",
          type: "property",
          title: "数据放大器的对称性与共模抑制",
          body: [
            "第一级两路结构对称，共模信号在输出端尽量以同相形式出现，再被第二级差分放大抵消。",
            "对称布局、匹配电阻和同批次器件能降低失调、漂移和共模误差；这也是集成仪表放大器强调器件匹配的原因。",
            "数据放大器适合桥式传感器、热电偶和生物电信号等“小差模、大共模”的场景。"
          ]
        }
      ]
    },
    {
      id: "integral-derivative",
      title: "积分与微分电路",
      summary:
        "把反馈电阻换成电容构成积分器，把输入电阻换成电容构成微分器；输出由输入的时间积分或时间导数决定。",
      cards: [
        {
          id: "ideal-integrator",
          type: "formula",
          title: "反相积分电路",
          figures: [
            {
              src: "./assets/source/signal-operations/integrator-circuit.jpg",
              title: "基本积分电路",
              caption:
                "反相端为虚地，输入电流经电阻 R 流入反馈电容 CF；输出与电容电压反相。"
            }
          ],
          body: [
            "由于反相端虚地，$i_1=u_i/R$。由虚断，输入电流全部流入反馈电容，$i_C=i_1$。",
            "电容电流满足 $i_C=C\\,\\mathrm du_C/\\mathrm dt$，而输出 $u_o=-u_C$，积分后得到输出电压与输入电压积分成正比。",
            "若题目未说明初始输出或电容初始电压，通常默认 $u_o(t_0)=0$。"
          ],
          formula: String.raw`u_o(t)=-\frac1{RC}\int_{t_0}^{t}u_i(\tau)\,\mathrm d\tau
+u_o(t_0),
\qquad
\tau=RC`
        },
        {
          id: "integrator-frequency-waveform",
          type: "property",
          title: "积分器的频域与波形关系",
          body: [
            "正弦稳态下，积分器增益的幅值随频率升高而减小，低频时容易逐渐积累到饱和。",
            "矩形波经积分后近似变为三角波；正弦波经积分后仍是正弦或余弦波，幅值与频率成反比。",
            "理想积分器没有直流反馈，输入失调和偏置电流会持续给电容充电，实际电路必须设置复位开关或并联大电阻限制漂移。"
          ],
          formula: String.raw`\frac{U_o(\mathrm j\omega)}{U_i(\mathrm j\omega)}
=-\frac1{\mathrm j\omega RC},
\qquad
u_i=U_m\sin\omega t
\Rightarrow
u_o=\frac{U_m}{\omega RC}\cos\omega t`
        },
        {
          id: "ideal-differentiator",
          type: "formula",
          title: "基本微分电路",
          figures: [
            {
              src: "./assets/source/signal-operations/differentiator-circuit.jpg",
              title: "基本微分电路",
              caption:
                "输入电容 C、反馈电阻 R，反相端虚地；输出与输入电压变化率成正比并反相。"
            }
          ],
          body: [
            "输入电压加在电容上，由于反相端虚地，$u_C=u_i$；电容电流 $i_C=C\\,\\mathrm du_i/\\mathrm dt$。",
            "由虚断，电容电流全部流过反馈电阻，因此输出 $u_o=-i_C R$。",
            "输出与输入电压的时间导数成正比，对输入变化越快的部分响应越强。"
          ],
          formula: String.raw`u_o=-RC\frac{\mathrm du_i}{\mathrm dt},
\qquad
\tau=RC`
        },
        {
          id: "differentiator-waveform-phase",
          type: "property",
          title: "微分器的波形变换与相位",
          body: [
            "矩形波的跳变处斜率很大，微分后形成尖脉冲；三角波斜率分段恒定，可转换为矩形波。",
            "正弦输入 $u_i=U_m\\sin\\omega t$ 时，输出为 $-\\omega RCU_m\\cos\\omega t$，幅值随频率升高。",
            "以输入正弦为参考，微分输出为负余弦，相当于从原始正弦看相位滞后 $\\pi/2$。"
          ],
          formula: String.raw`u_i=U_m\sin\omega t
\Longrightarrow
u_o=-\omega RCU_m\cos\omega t`
        },
        {
          id: "practical-integrator-differentiator",
          type: "warning",
          title: "理想积分器与微分器的工程限制",
          body: [
            "理想积分器对直流也有无限增益，输入失调、偏置电流和低频噪声会导致输出缓慢漂移直至饱和。实际电路常在反馈电容两端并联大电阻，或设置周期性复位。",
            "理想微分器高频增益随频率无限增加，极易放大高频噪声并引发自激。实际电路常在输入端串联小电阻、在反馈电阻上并联小电容来限幅。",
            "本章考题以理想运放和低频信号为主；未说明非理想参数时，先用虚短、虚断得到理想表达式。"
          ]
        }
      ]
    },
    {
      id: "selection-and-boundaries",
      title: "结构比较、选型与边界",
      summary:
        "比例结构关注输入电阻和“是否虚地”，求和结构关注节点电流，积分/微分结构关注频率与波形；先识别反馈拓扑再套公式。",
      cards: [
        {
          id: "three-proportional-comparison",
          type: "judgment",
          title: "三种比例电路的选择",
          body: [
            "<strong>反相比例</strong>：输入电阻约等于 $R_1$，反相端虚地，适合反相变换和反相求和。",
            "<strong>同相比例</strong>：输入电阻高，输出与输入同相，但增益不小于 1。",
            "<strong>差分比例</strong>：突出差模、抑制共模，可做减法；输入电阻约 $2R_1$，只虚短不虚地。",
            "传感器输出阻抗较高时，优先考虑同相结构或三运放数据放大器；需要多路电流相加时，优先选反相求和节点。"
          ]
        },
        {
          id: "unsupported-operation-circuits",
          type: "warning",
          title: "对数、指数与乘除电路的范围",
          body: [
            "对数、指数电路利用 PN 结伏安特性的指数关系，本课程标注为基本不考；应理解其“利用非线性反馈实现函数运算”的思路，而不必展开复杂温度补偿。",
            "模拟乘法器和除法器标注为不学，本章复习重点放在线性比例、求和、积分和微分。",
            "考试遇到陌生非线性运算电路时，仍可从虚短、虚断和元件伏安关系列方程，但不宜把线性公式强行套用。"
          ]
        },
        {
          id: "signal-operation-workflow",
          type: "formula",
          title: "第 7 章公式链与判断顺序",
          body: [
            "先确认负反馈和线性区，再写 $u_+\\approx u_-$、$i_+\\approx i_-\\approx0$，然后按元件类型列出 KCL 或动态方程。",
            "比例题看电阻比，求和题看并联电流，积分/微分题看电容电流方向、初始条件和频率响应。",
            "最后检查同相/反相符号、平衡电阻、输入电阻、输出是否饱和，以及波形积分或求导后的形状。"
          ],
          formula: String.raw`\begin{aligned}
u_+&\approx u_-,\quad i_+\approx i_-\approx0\\
u_o/u_i&=-R_F/R_1 &&\text{反相比例}\\
u_o/u_i&=1+R_F/R_1 &&\text{同相比例}\\
u_o&=-\frac{R_F}{R_1}(u_{i1}+u_{i2}+\cdots) &&\text{等权反相求和}\\
u_o&=-\frac1{RC}\int u_i\,\mathrm dt &&\text{积分}\\
u_o&=-RC\frac{\mathrm du_i}{\mathrm dt} &&\text{微分}
\end{aligned}`
        }
      ]
    }
  ]
};

window.ANALOG_COURSE.subtitle =
  "器件、放大、频率响应、功率放大、集成运放与模拟信号运算";
window.ANALOG_COURSE.updatedAt = "2026-12-08";
