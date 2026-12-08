(function () {
  "use strict";

  if (!window.ANALOG_QUIZ) {
    throw new Error("Analog electronics quiz data must load before signal-operation questions.");
  }

  window.ANALOG_QUIZ.chapterLabels["signal-operations"] =
    "模拟信号运算电路";
  window.ANALOG_QUIZ.subtitle =
    "48 道题覆盖六章主线；先独立作答，再用解析定位缺口。";

  window.ANALOG_QUIZ.questions.push(
    {
      id: "q41",
      chapter: "signal-operations",
      topic: "虚短与虚断",
      prompt: "理想运放构成深度负反馈线性运算电路时，通常可以使用的近似是？",
      options: [
        "$u_+=u_-$，且两输入端电流都很大",
        "$u_+\\approx u_-$，且 $i_+\\approx i_-\\approx0$",
        "两输入端短路到地，且输入电流为零",
        "只有输出饱和时才成立"
      ],
      answer: 1,
      explanation:
        "高开环增益和负反馈共同造成虚短 $u_+\\approx u_-$；理想输入电阻无穷大造成虚断 $i_+\\approx i_-\\approx0$。输出饱和后虚短失效。"
    },
    {
      id: "q42",
      chapter: "signal-operations",
      topic: "反相比例电路",
      prompt: "反相比例电路中，$R_1=10\\,\\mathrm{kΩ}$、$R_F=50\\,\\mathrm{kΩ}$、$u_i=0.2\\,\\mathrm V$。输出电压约为？",
      options: ["$-4\\,\\mathrm V$", "$-1\\,\\mathrm V$", "$1\\,\\mathrm V$", "$4\\,\\mathrm V$"],
      answer: 1,
      explanation:
        "$A_{uf}=-R_F/R_1=-5$，因此 $u_o=-5(0.2)=-1\\,\\mathrm V$。反相比例电路的增益为负。"
    },
    {
      id: "q43",
      chapter: "signal-operations",
      topic: "电压跟随器",
      prompt: "同相比例电路接成电压跟随器后，最主要的作用是？",
      options: [
        "把输入电压反相并放大",
        "获得高输入电阻和低输出电阻的缓冲",
        "把正弦波积分",
        "让运放进入饱和区"
      ],
      answer: 1,
      explanation:
        "跟随器增益约为 1，但输入电阻高、输出电阻低，可用于隔离高阻信号源与负载。它仍是负反馈线性电路。"
    },
    {
      id: "q44",
      chapter: "signal-operations",
      topic: "差分比例电路",
      prompt: "平衡条件下的差分比例电路，关于虚短、虚地和输入电阻，正确的是？",
      options: [
        "既虚短又虚地，输入电阻无穷大",
        "有虚短但不虚地，差模输入电阻约为 $2R_1$",
        "没有虚短，只有虚断",
        "有虚地但输入电阻为零"
      ],
      answer: 1,
      explanation:
        "差分电路在负反馈线性区满足虚短，但反相端电压一般不为零，所以不虚地；差模输入电阻约为 $R_1+R_1'=2R_1$。"
    },
    {
      id: "q45",
      chapter: "signal-operations",
      topic: "反相求和电路",
      prompt: "等权反相求和电路中，若 $R_1=R_2=R_3=10\\,\\mathrm{kΩ}$、$R_F=10\\,\\mathrm{kΩ}$，输入为 1 V、2 V、3 V，输出约为？",
      options: ["$-6\\,\\mathrm V$", "$-0.6\\,\\mathrm V$", "$6\\,\\mathrm V$", "$0\\,\\mathrm V$"],
      answer: 0,
      explanation:
        "$u_o=-R_F/R(u_{i1}+u_{i2}+u_{i3})=-1(1+2+3)=-6\\,\\mathrm V$。"
    },
    {
      id: "q46",
      chapter: "signal-operations",
      topic: "积分时间常数",
      prompt: "理想反相积分电路中，输入电阻为 $R$、反馈电容为 $C$，积分时间常数为？",
      options: ["$R/C$", "$C/R$", "$RC$", "$1/(RC)$"],
      answer: 2,
      explanation:
        "积分器输出为 $u_o(t)=-\\frac1{RC}\\int u_i\\,\\mathrm dt+u_o(t_0)$，所以时间常数 $\\tau=RC$，单位是秒。"
    },
    {
      id: "q47",
      chapter: "signal-operations",
      topic: "微分器波形",
      prompt: "理想微分电路输入正弦波时，输出与输入的主要关系是？",
      options: [
        "同频余弦波，幅值与频率成正比",
        "频率减半，幅值不变",
        "直流电压",
        "频率消失的方波"
      ],
      answer: 0,
      explanation:
        "若 $u_i=U_m\\sin\\omega t$，则 $u_o=-\\omega RCU_m\\cos\\omega t$。输出仍为同频余弦，幅值随频率增大。"
    },
    {
      id: "q48",
      chapter: "signal-operations",
      topic: "三运放数据放大器",
      prompt: "三运放数据放大器采用对称差分输入级，最重要的优势之一是什么？",
      options: [
        "输入电阻很低，便于吸收传感器电流",
        "输入电阻高，并能通过对称结构抑制共模和漂移",
        "在开环状态下使用虚短",
        "只能放大共模信号"
      ],
      answer: 1,
      explanation:
        "A1、A2 从同相端接收输入，输入电阻高；结构对称可抵消共模、失调和温漂，A3 再把差分信号转换为单端输出。"
    }
  );
})();
