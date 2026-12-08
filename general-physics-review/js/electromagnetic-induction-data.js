(function () {
  "use strict";

  const chapter = {
    id: "electromagnetic-induction",
    number: "12",
    title: "电磁感应、磁场与电磁波",
    english: "Electromagnetic Induction, Fields and Waves",
    accent: "emerald",
    summary:
      "从磁通量变化产生感应电动势出发，区分动生与感生机制，建立自感、互感和磁场能量，再用位移电流补全麦克斯韦方程组，理解电磁振荡与电磁波。",
    examFocus: [
      "法拉第电磁感应定律",
      "楞次定律与感应电流方向",
      "动生电动势与感生电场",
      "自感与互感",
      "磁场能量",
      "位移电流",
      "麦克斯韦方程组",
      "电磁波传播"
    ],
    themes: [
      {
        id: "faraday-law",
        title: "电磁感应定律",
        summary:
          "磁通量发生变化时产生感应电动势；大小由磁通变化率决定，方向由楞次定律确定。",
        cards: [
          {
            id: "magnetic-flux-induction",
            type: "definition",
            title: "磁通量与感应电动势",
            body: [
              "回路的磁通量定义为 $\\Phi=\\int_S\\vec B\\cdot\\mathrm d\\vec S$。面积矢量方向与回路绕行方向满足右手螺旋关系。",
              "不论磁场改变、回路面积改变，还是回路相对磁场运动，只要穿过回路的磁通量发生变化，就可能出现感应电动势。",
              "感应电动势讨论的是单位电荷沿回路一周获得的非静电力做功，不一定要求回路闭合；闭合回路中才会进一步形成感应电流。"
            ],
            formula: String.raw`\Phi=\int_S\vec B\cdot\mathrm d\vec S,
\qquad
\varepsilon=-\frac{\mathrm d\Phi}{\mathrm d t}`
          },
          {
            id: "faraday-multiturn",
            type: "formula",
            title: "法拉第电磁感应定律",
            body: [
              "穿过回路的磁通变化越快，感应电动势越大。对 $N$ 匝线圈，每匝近似穿过相同磁通时，总感应电动势是单匝结果的 $N$ 倍。",
              "负号体现楞次定律：感应电动势总是反抗磁通量的变化；分析方向时可先看“磁通增加还是减少”，再用右手定则判断感应电流。",
              "若磁通不是均匀穿过所有匝，应分别计算各匝磁通或使用磁链 $\\Psi=\\sum_k\\Phi_k$。"
            ],
            formula: String.raw`\varepsilon=-N\frac{\mathrm d\Phi}{\mathrm d t}
=-\frac{\mathrm d\Psi}{\mathrm d t}`
          },
          {
            id: "lenz-law",
            type: "judgment",
            title: "楞次定律与能量守恒",
            body: [
              "感应电流产生的附加磁场总要阻碍原磁通量的变化：原磁通增加时，附加磁场反向；原磁通减少时，附加磁场同向。",
              "判断步骤：先确定原磁场方向；判断磁通增加还是减少；选择感应磁场方向；最后用右手螺旋确定感应电流方向。",
              "楞次定律是能量守恒的体现。若感应电流增强原变化，微小扰动就会被放大而凭空产生能量。"
            ]
          },
          {
            id: "two-induction-mechanisms",
            type: "warning",
            title: "动生与感生的区分",
            body: [
              "<strong>动生电动势</strong>由导体在磁场中运动或回路形状改变引起，即使磁感应强度本身不变，也可能产生。",
              "<strong>感生电动势</strong>由磁场随时间变化引起，即使导体和回路静止，仍会出现。两种机制可以同时存在。",
              "两者最终都服从法拉第电磁感应定律；区别在于非静电力的来源不同：前者来自磁场对运动电荷的洛伦兹力分量，后者来自变化磁场激发的涡旋电场。"
            ]
          }
        ]
      },
      {
        id: "motional-induced-field",
        title: "动生电动势与感生电场",
        summary:
          "动生电动势从洛伦兹力出发，感生电动势从涡旋电场出发；先判断电荷受力，再处理方向与闭合回路的电流。",
        cards: [
          {
            id: "motional-emf-origin",
            type: "definition",
            title: "动生电动势的来源",
            body: [
              "导体在恒定磁场中运动时，自由电荷随导体速度 $\\vec v$ 运动，受到洛伦兹力 $q\\vec v\\times\\vec B$。",
              "正、负自由电荷朝相反方向移动，在导体内部形成电荷积累与附加电场，最终达到动态平衡。",
              "沿导体对单位电荷所受的这一非静电力积分，就得到动生电动势。积分方向与电动势正方向必须事先统一。"
            ],
            formula: String.raw`\varepsilon=\int_L(\vec v\times\vec B)\cdot\mathrm d\vec l`
          },
          {
            id: "moving-rod-emf",
            type: "formula",
            title: "直杆平动产生的电动势",
            body: [
              "长为 $l$ 的导体杆在匀强磁场中以速度 $v$ 垂直于杆、同时垂直于磁场运动时，$\\vec v\\perp\\vec B$，动生电动势大小为 $Blv$。",
              "用右手判断：四指从速度方向转向磁场方向，大拇指指向正电荷所受非静电力的方向，即导体杆内部电动势由低电势端指向高电势端。",
              "直接使用 $Blv$ 前要检查“杆、速度、磁场三者互相垂直”的模型；斜放或速度有平行磁场分量时必须重新积分。"
            ],
            formula: String.raw`\varepsilon=Blv
\qquad
(\vec v\perp\vec B,\quad \vec v\perp\vec l)`
          },
          {
            id: "rail-generator",
            type: "application",
            title: "导轨模型：电动势、电流与阻力",
            body: [
              "导体杆沿平行导轨运动，回路面积变化，磁通量随之改变。若杆速为 $v$、导轨间距为 $l$，磁通变化率大小为 $Blv$。",
              "回路电流 $I=Blv/R$。该电流又使杆受到安培力，方向总与速度相反，因此外力必须做功才能维持匀速运动。",
              "机械功率 $Fv$ 与电阻焦耳热 $I^2R$ 相等，这正是楞次定律和能量守恒在电路中的具体表现。"
            ],
            formula: String.raw`I=\frac{Blv}{R},
\qquad
F_{\rm a}=BIl=\frac{B^2l^2v}{R},
\qquad
F_{\rm ext}v=I^2R`
          },
          {
            id: "induced-electric-field",
            type: "formula",
            title: "变化磁场与感生电场",
            body: [
              "磁场随时间变化时，会在空间中激发<strong>涡旋电场</strong>。这种电场不是由静电荷产生，电场线闭合，不能引入单值的静电势。",
              "沿闭合回路的涡旋电场线积分等于该回路所围磁通变化率的负值，负号仍表示感应电动势反抗磁场变化。",
              "感生电动势来自非静电场；即使没有导体，时变磁场也会在空间中建立电场。"
            ],
            formula: String.raw`\oint_L\vec E\cdot\mathrm d\vec l
=-\frac{\mathrm d}{\mathrm d t}\int_S\vec B\cdot\mathrm d\vec S
=-\int_S\frac{\partial\vec B}{\partial t}\cdot\mathrm d\vec S`
          },
          {
            id: "eddy-currents",
            type: "application",
            title: "涡电流、热效应与电磁阻尼",
            body: [
              "大块导体处于变化磁场或相对磁场运动时，内部会出现闭合感应电流，称为涡电流。",
              "涡电流会产生焦耳热，可用于感应加热、冶炼和真空脱气，但也会造成变压器、电机铁芯的能量损耗。工程上常用叠片、绝缘涂层和高电阻材料抑制涡流。",
              "导体在磁场中运动时，涡流所受安培力阻碍相对运动，形成电磁阻尼。电磁天平、电表和列车制动都可能利用这一效应。"
            ]
          }
        ]
      },
      {
        id: "self-mutual-inductance",
        title: "自感与互感",
        summary:
          "自感描述线圈自身电流变化对自身磁通的反馈，互感描述两个线圈之间的磁通耦合；二者都只由几何形状、匝数、位置和介质决定。",
        cards: [
          {
            id: "self-inductance-definition",
            type: "definition",
            title: "自感现象与自感系数",
            body: [
              "线圈中的电流改变时，穿过该线圈自身的磁通量随之改变，在线圈中产生感应电动势，称为自感电动势。",
              "若介质线性且没有铁磁饱和，磁链 $\\Psi=N\\Phi$ 与电流 $I$ 成正比，比值就是自感系数 $L$。",
              "自感系数的单位是亨利，$1\\,\\mathrm H=1\\,\\mathrm{V\\cdot s/A}=1\\,\\mathrm{Wb/A}$。自感只取决于线圈几何形状、匝数、位置和介质。"
            ],
            formula: String.raw`L=\frac{\Psi}{I}
=\frac{N\Phi}{I},
\qquad
[\mathrm H]=\mathrm{V\cdot s/A}`
          },
          {
            id: "self-induced-emf",
            type: "formula",
            title: "自感电动势与方向",
            body: [
              "$L$ 为常数时，对 $\\Psi=LI$ 求导得到 $\\varepsilon_L=-L\\mathrm dI/\\mathrm dt$。负号表示自感电动势阻碍电流变化。",
              "电流增大时，自感电动势试图维持原电流；电流减小时，自感电动势试图维持原电流。判断方向时先看 $\\mathrm dI/\\mathrm dt$ 的正负。",
              "电感与电容不同：电感对直流相当于短路；对高频电流呈现较大的阻碍作用。"
            ],
            formula: String.raw`\varepsilon_L
=-\frac{\mathrm d\Psi}{\mathrm d t}
=-L\frac{\mathrm d I}{\mathrm d t}
\qquad (L=\text{常数})`
          },
          {
            id: "long-solenoid-self-inductance",
            type: "example",
            title: "例题：长直螺线管的自感",
            figures: [
              {
                src: "./assets/examples/long-solenoid-self-inductance.jpg",
                title: "教材例题：长直螺线管的自感",
                caption:
                  "忽略端部效应，管内磁场近似均匀；先求 B 与单匝磁通，再利用磁链与电流的关系求 L。"
              }
            ],
            body: [
              "设螺线管长度 $l$、横截面积 $S$、总匝数 $N$、介质磁导率 $\\mu$。通电流 $I$ 时，管内 $B=\\mu NI/l$。",
              "单匝磁通 $\\Phi=BS=\\mu NIS/l$，磁链 $N\\Phi=\\mu N^2IS/l$，所以 $L=\\mu N^2S/l$。",
              "令单位长度匝数 $n=N/l$、总体积 $V=Sl$，得到 $L=\\mu n^2V$。因此增大 $n$ 或选用高磁导率介质都能提高自感。"
            ],
            formula: String.raw`B=\mu\frac{N}{l}I,
\qquad
\Phi=BS=\mu\frac{NIS}{l},
\qquad
L=\mu\frac{N^2S}{l}
=\mu n^2V`
          },
          {
            id: "mutual-inductance",
            type: "definition",
            title: "互感现象与互感系数",
            body: [
              "两个邻近线圈中，一个线圈电流变化会引起另一个线圈磁通变化，从而产生互感电动势。",
              "线性介质中，线圈 1 对线圈 2 的互感系数定义为线圈 2 的磁链与线圈 1 电流之比。理论上对称的互感系数相等：$M_{12}=M_{21}=M$。",
              "互感只与两个线圈的形状、尺寸、匝数、相对位置和介质有关。线圈轴线平行、靠得越近，磁通耦合通常越强。"
            ],
            formula: String.raw`M=\frac{\Psi_{21}}{I_1}
=\frac{\Psi_{12}}{I_2},
\qquad
M_{12}=M_{21}`
          },
          {
            id: "mutual-induced-emf",
            type: "formula",
            title: "互感电动势",
            body: [
              "当线圈 1 的电流变化时，线圈 2 中的互感电动势等于互感系数乘电流变化率的负值。",
              "负号表示互感电动势反抗磁通变化。具体电流方向还要结合两个线圈的绕向和磁通正方向判断，不能只看绝对值。",
              "自感来自线圈“自己影响自己”，互感来自一个线圈“影响另一个线圈”；两者都可用磁链随电流的变化率理解。"
            ],
            formula: String.raw`\varepsilon_{21}=-M\frac{\mathrm d I_1}{\mathrm d t},
\qquad
\varepsilon_{12}=-M\frac{\mathrm d I_2}{\mathrm d t}`
          }
        ]
      },
      {
        id: "magnetic-energy",
        title: "磁场能量",
        summary:
          "给电感充电的过程把能量储存在磁场中；能量既可用电路量 $L I^2/2$ 表示，也可对磁能密度积分。",
        cards: [
          {
            id: "inductor-energy",
            type: "formula",
            title: "自感线圈的磁场能量",
            body: [
              "增加电感电流时，电源必须克服自感电动势做功。对线性电感 $L$ 为常数，这一过程储存的磁场能量为 $W_m=\\frac12LI^2$。",
              "电流降为零时，储存的磁能可通过感应电动势释放回电路；理想电感不会以这种方式耗散能量。",
              "若 $L$ 随电流变化而非线性，不能直接套用 $LI^2/2$，应从 $\\int i\\,\\mathrm d\\Psi$ 重新计算。"
            ],
            formula: String.raw`W_m=\frac12LI^2`
          },
          {
            id: "magnetic-energy-density",
            type: "formula",
            title: "磁场能量密度",
            body: [
              "磁场能量分布在磁场所在空间，而不是只集中在线圈导体内部。",
              "在线性各向同性磁介质中，磁能密度可写成 $B$、$H$ 或 $M$ 的等价形式。非均匀场要对体积积分。",
              "真空中 $\\vec B=\\mu_0\\vec H$，因此 $w_m=B^2/(2\\mu_0)$。若介质只填满部分空间，应分区积分。"
            ],
            formula: String.raw`w_m=\frac{B^2}{2\mu}
=\frac12\mu H^2
=\frac12BH,
\qquad
W_m=\int_Vw_m\,\mathrm dV`
          },
          {
            id: "solenoid-energy-check",
            type: "judgment",
            title: "用两种方法核对螺线管能量",
            body: [
              "长直螺线管内部近似有 $B=\\mu nI$，体积为 $V$，磁能密度为 $B^2/(2\\mu)$。",
              "对体积积分得到 $W_m=\\frac12\\mu n^2I^2V$；代入 $L=\\mu n^2V$，恰好回到 $W_m=\\frac12LI^2$。",
              "两种表示互相一致，可用于检查单位、系数和体积范围。"
            ],
            formula: String.raw`W_m=w_mV
=\frac{B^2}{2\mu}V
=\frac12\mu n^2I^2V
=\frac12LI^2`
          }
        ]
      },
      {
        id: "displacement-current",
        title: "位移电流与麦克斯韦方程组",
        summary:
          "位移电流把变化电场纳入电流连续性，使安培环路定理在非稳恒情形下仍然自洽，并揭示电场与磁场相互激发。",
        cards: [
          {
            id: "displacement-current-definition",
            type: "definition",
            title: "位移电流",
            body: [
              "在电容器充电过程中，导线中有传导电流，但极板之间的真空或介质中没有电荷定向移动。若只把传导电流计入安培环路定理，会出现不连续。",
              "麦克斯韦引入位移电流：电位移通量随时间的变化率也等效地贡献磁场。位移电流并不是电荷的定向移动。",
              "真空中 $\\vec D=\\varepsilon_0\\vec E$，所以真空中的位移电流由电场变化率决定。"
            ],
            formula: String.raw`I_d=\frac{\mathrm d\Phi_D}{\mathrm d t}
=\frac{\mathrm d}{\mathrm d t}\int_S\vec D\cdot\mathrm d\vec S,
\qquad
\Phi_D=\varepsilon_0\Phi_E\ \text{(真空)}`
          },
          {
            id: "total-current-continuity",
            type: "property",
            title: "全电流与电流连续性",
            body: [
              "传导电流 $I_c$ 与位移电流 $I_d$ 合称全电流 $I_s=I_c+I_d$。全电流在分支节点和包含电容器的回路中保持连续。",
              "位移电流与传导电流都能激发磁场；但位移电流不涉及电荷沿导体迁移，因此通常不产生焦耳热。",
              "电容器极板之间可以有磁场，这不是电荷穿过介质造成的，而是变化电场造成的。"
            ]
          },
          {
            id: "displacement-current-density",
            type: "formula",
            title: "位移电流密度",
            body: [
              "位移电流密度是电位移矢量随时间的变化率 $\\vec j_d=\\partial\\vec D/\\partial t$。真空中化为 $\\varepsilon_0\\partial\\vec E/\\partial t$。",
              "传导电流密度 $\\vec j_c$ 描述电荷迁移，位移电流密度描述电场变化。两者单位相同，都可作为磁场源。",
              "静电场不随时间变化时位移电流密度为零，回到恒定电流的安培环路定理。"
            ],
            formula: String.raw`\vec j_d=\frac{\partial\vec D}{\partial t},
\qquad
\vec j_d=\varepsilon_0\frac{\partial\vec E}{\partial t}
\quad\text{(真空)}`
          },
          {
            id: "maxwell-electric-equations",
            type: "formula",
            title: "麦克斯韦方程组的电场部分",
            body: [
              "有介质时的高斯定理只需计算闭合曲面内的自由电荷；在真空中以 $\\varepsilon_0$ 表示。",
              "变化磁场产生涡旋电场：电场沿闭合曲线的环流等于所围面积上磁通变化率的负值。",
              "这两式分别描述“电荷产生电位移通量”和“变化磁场激发涡旋电场”，不要把涡旋电场与静电场混为一谈。"
            ],
            formula: String.raw`\oint_S\vec D\cdot\mathrm d\vec S
=q_{\rm free,in},
\qquad
\oint_L\vec E\cdot\mathrm d\vec l
=-\int_S\frac{\partial\vec B}{\partial t}\cdot\mathrm d\vec S`
          },
          {
            id: "maxwell-magnetic-equations",
            type: "formula",
            title: "麦克斯韦方程组的磁场部分",
            body: [
              "磁场高斯定理说明磁感线闭合，没有磁单极子作为净磁通源。",
              "广义安培环路定理说明传导电流和变化电场都能激发磁场；右侧为穿过回路的全电流。",
              "四个积分方程合起来，把电场、磁场、电荷和电流统一在同一套规律中。"
            ],
            formula: String.raw`\oint_S\vec B\cdot\mathrm d\vec S=0,
\qquad
\oint_L\vec H\cdot\mathrm d\vec l
=\int_S\left(\vec j_c+\frac{\partial\vec D}{\partial t}\right)\cdot\mathrm d\vec S`
          }
        ]
      },
      {
        id: "electromagnetic-waves",
        title: "电磁振荡与电磁波",
        summary:
          "理想 LC 电路实现电场能与磁场能交换；变化的电场和磁场相互激发，并以有限速度向空间传播形成电磁波。",
        cards: [
          {
            id: "lc-oscillation",
            type: "formula",
            title: "理想 LC 电磁振荡",
            body: [
              "无电阻、无辐射损耗的理想 LC 电路中，电容电压与电感电动势相互平衡：$q/C=-L\\mathrm d^2q/\\mathrm dt^2$。",
              "电荷满足简谐振荡方程，振荡角频率和周期由电感与电容共同决定。",
              "增大 $L$ 或 $C$ 都会使振荡变慢，周期变长。"
            ],
            formula: String.raw`\frac{\mathrm d^2q}{\mathrm d t^2}
+\frac1{LC}q=0,
\qquad
\omega_0=\frac1{\sqrt{LC}},
\qquad
T=2\pi\sqrt{LC}`
          },
          {
            id: "lc-energy-exchange",
            type: "property",
            title: "电场能与磁场能的交换",
            body: [
              "理想 LC 电路中，总能量守恒。电容器放电时电场能转化为电感中的磁场能；电流减小时磁场能又回充电容器。",
              "若取 $q=Q_0\\cos(\\omega_0t+\\phi)$，则 $i=\\mathrm dq/\\mathrm dt$ 比电荷相位超前 $\\pi/2$。电流与电荷达到最大值的时刻相差四分之一周期。",
              "实际电路总有电阻和电磁辐射，能量会逐渐损耗，振荡幅度衰减。"
            ],
            formula: String.raw`W_e=\frac{q^2}{2C},
\qquad
W_m=\frac12Li^2,
\qquad
W_e+W_m=\text{常量}`
          },
          {
            id: "em-wave-generation",
            type: "definition",
            title: "电磁波的产生与横波性",
            body: [
              "变化的电场激发磁场，变化的磁场又激发电场；二者相互激发，可以从场源向远处传播，形成电磁波。",
              "在远离场源的平面电磁波中，$\\vec E\\perp\\vec B$，且二者都垂直于传播方向 $\\vec k$，所以电磁波是横波。",
              "电磁波无需介质即可在真空中传播。赫兹实验首次证实了电磁波的存在。"
            ]
          },
          {
            id: "em-wave-speed",
            type: "formula",
            title: "平面电磁波的速度与场强关系",
            body: [
              "在真空中，电磁波传播速度由电磁常数决定，等于光速。",
              "平面电磁波的场强满足 $E=cB$。在介质中若为线性均匀介质，相应速度可用介质的 $\\mu$、$\\varepsilon$ 表示。",
              "速度、电场方向和磁场方向满足右手关系：$\\vec E\\times\\vec B$ 指向传播方向。"
            ],
            formula: String.raw`c=\frac1{\sqrt{\mu_0\varepsilon_0}}
\approx3.00\times10^8\,\mathrm{m/s},
\qquad
E=cB`
          },
          {
            id: "em-wave-energy",
            type: "formula",
            title: "电磁波能量与能流密度",
            body: [
              "电磁波同时携带电场能和磁场能。真空中平面电磁波满足 $B=E/c$，所以平均电场能密度与平均磁场能密度相等。",
              "能流密度矢量 $\\vec S=\\vec E\\times\\vec H$，又称坡印廷矢量，方向就是能量传播方向。",
              "若电场、磁场振幅分别为 $E_0$、$B_0$，在真空中平均能流密度为 $\\frac12E_0H_0$。雷达、天线和激光功率计算都会用到这一强度概念。"
            ],
            formula: String.raw`w=\frac12\varepsilon E^2+\frac12\mu H^2,
\qquad
\vec S=\vec E\times\vec H,
\qquad
\bar S=\frac12E_0H_0`
          }
        ]
      }
    ]
  };

  window.GENERAL_PHYSICS_INDUCTION = chapter;
  window.ANALOG_COURSE.subtitle =
    "静电场 · 导体与电介质 · 电容与电场能量 · 恒定磁场 · 电磁感应与电磁波";
  window.ANALOG_COURSE.updatedAt = "2026-12-08";
  window.ANALOG_COURSE.chapters.push(chapter);
})();
