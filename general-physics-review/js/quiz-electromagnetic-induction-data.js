(function () {
  "use strict";

  if (!window.ANALOG_QUIZ) {
    throw new Error("General physics quiz data must load before induction questions.");
  }

  window.ANALOG_QUIZ.chapterLabels["electromagnetic-induction"] =
    "电磁感应与电磁波";
  window.ANALOG_QUIZ.subtitle =
    "34 道题覆盖静电场、导体与电介质、电容与能量、恒定磁场、电磁感应和电磁波；每题均附诊断解析。";

  window.ANALOG_QUIZ.questions.push(
    {
      id: "q27",
      chapter: "electromagnetic-induction",
      topic: "法拉第电磁感应定律",
      prompt: "穿过单匝回路的磁通量在 $0.2\\,\\mathrm s$ 内由 $0.06\\,\\mathrm{Wb}$ 均匀减小到 $0.02\\,\\mathrm{Wb}$，感应电动势大小为多少？",
      options: [
        "$0.08\\,\\mathrm V$",
        "$0.20\\,\\mathrm V$",
        "$0.32\\,\\mathrm V$",
        "$0.40\\,\\mathrm V$"
      ],
      answer: 1,
      explanation:
        "由 $|\\varepsilon|=\\left|\\Delta\\Phi/\\Delta t\\right|$，得 $|\\varepsilon|=(0.06-0.02)/0.2=0.20\\,\\mathrm V$。负号只用于表示感应电动势反抗磁通变化。"
    },
    {
      id: "q28",
      chapter: "electromagnetic-induction",
      topic: "楞次定律",
      prompt: "磁铁 N 极快速靠近一个闭合线圈时，线圈靠近磁铁一侧最可能形成什么磁极？",
      options: ["N 极", "S 极", "没有磁性", "交替变化，无法判断"],
      answer: 0,
      explanation:
        "磁通量增加，感应电流应产生阻碍磁铁靠近的磁场。因此线圈靠近磁铁的一端形成 N 极，与外部 N 极相斥。"
    },
    {
      id: "q29",
      chapter: "electromagnetic-induction",
      topic: "动生电动势",
      prompt: "长为 $l$ 的直导体杆在匀强磁场 $B$ 中以速度 $v$ 运动，三者互相垂直。若速度变为原来的 2 倍，电动势怎样变化？",
      options: ["变为原来的 1/4", "变为原来的 1/2", "变为原来的 2 倍", "保持不变"],
      answer: 2,
      explanation:
        "垂直模型中动生电动势为 $\\varepsilon=Blv$。$B$、$l$ 不变时电动势与速度成正比，因此速度加倍，电动势也加倍。"
    },
    {
      id: "q30",
      chapter: "electromagnetic-induction",
      topic: "长直螺线管自感",
      prompt: "长直螺线管的长度和截面积不变，总匝数变为原来的 2 倍。其自感约变为原来的多少？",
      options: ["原来的 1/2", "保持不变", "原来的 2 倍", "原来的 4 倍"],
      answer: 3,
      explanation:
        "$L=\\mu N^2S/l$，在 $S$ 与 $l$ 不变时 $L\\propto N^2$。匝数加倍，自感变为原来的 4 倍。"
    },
    {
      id: "q31",
      chapter: "electromagnetic-induction",
      topic: "自感电动势",
      prompt: "自感系数为 $L$ 的线圈中，电流随时间均匀增大。自感电动势的作用是？",
      options: [
        "帮助电流更快增大",
        "阻碍电流增大",
        "使电流立即变为零",
        "与电流变化率无关"
      ],
      answer: 1,
      explanation:
        "$\\varepsilon_L=-L\\mathrm dI/\\mathrm dt$。负号表示自感电动势反抗电流变化；电流增加时，它试图维持较小的原电流。"
    },
    {
      id: "q32",
      chapter: "electromagnetic-induction",
      topic: "磁场能量",
      prompt: "线性电感的电流变为原来的 3 倍，储存的磁场能量变为原来的多少？",
      options: ["原来的 1/3", "原来的 3 倍", "原来的 6 倍", "原来的 9 倍"],
      answer: 3,
      explanation:
        "线性电感磁能为 $W_m=\\frac12LI^2$，与电流平方成正比。电流变为 3 倍，能量变为 $3^2=9$ 倍。"
    },
    {
      id: "q33",
      chapter: "electromagnetic-induction",
      topic: "位移电流",
      prompt: "关于位移电流，下列说法正确的是？",
      options: [
        "位移电流就是介质中自由电荷的定向移动",
        "位移电流能激发磁场，但不一定产生焦耳热",
        "位移电流只能在导体中产生",
        "位移电流与电场变化率无关"
      ],
      answer: 1,
      explanation:
        "位移电流由电位移通量随时间变化产生，等效地作为磁场源，但并不等同于电荷定向移动，因此通常不产生焦耳热。"
    },
    {
      id: "q34",
      chapter: "electromagnetic-induction",
      topic: "平面电磁波",
      prompt: "真空中的平面电磁波沿 $x$ 轴传播，下列说法正确的是？",
      options: [
        "$\\vec E$ 与 $\\vec B$ 都沿 $x$ 轴",
        "$\\vec E\\perp\\vec B$，且二者都垂直于 $x$ 轴",
        "$\\vec E$ 沿 $x$ 轴，$\\vec B$ 无方向",
        "电场与磁场必须同向传播"
      ],
      answer: 1,
      explanation:
        "平面电磁波是横波，$\\vec E\\perp\\vec B$，且二者都垂直于传播方向。传播方向由 $\\vec E\\times\\vec B$ 确定。"
    }
  );
})();
