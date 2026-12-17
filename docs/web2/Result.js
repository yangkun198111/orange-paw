import Sheet from "./Sheet.js";
import React, { useState } from "./vendor.js";
const products = {
  "Now Bone Meal Powder": "NOW 骨粉",
  "NOW Copper Glycinate 3 mg": "NOW 甘氨酸铜 3 mg",
  "NOW Iron 18 mg": "NOW 铁 18 mg",
  "Solgar Chelated Manganese": "Solgar 螯合锰"
};
function shortAmount(s) {
  return s.replace(" 标签份（每份 1 粒软胶囊）", " 粒等量").replace(" 标签份（每份 1 粒胶囊）", " 粒等量").replace(" 标签份（每份 1 粒素食胶囊）", " 粒等量").replace(" 标签份（每份 1 片）", " 片等量").replace(" 标签份（每份 2 片）", " 份（2片/份）");
}
function MineralCheck({ res }) {
  const minerals = res.summary.filter((n) => n.section === "矿物质" && n.target != null);
  const names = (rows) => rows.map((n) => n.name).join("、");
  const low = minerals.filter((n) => ["低于最低", "偏低"].includes(n.status));
  const pending = minerals.filter((n) => n.dataReview);
  const added = res.matches.some((m) => !m.vitamin);
  const complete = minerals.length > 0 && minerals.every((n) => !n.dataReview && ["达推荐", "合格"].includes(n.status));
  return /* @__PURE__ */ React.createElement(React.Fragment, null, !added && /* @__PURE__ */ React.createElement("h3", null, "矿物质组"), !added && /* @__PURE__ */ React.createElement("p", null, complete ? "已知含量达到所列矿物质目标。" : "本次未匹配矿物质补充剂，尚不能确认全部达标。"), low.length > 0 && /* @__PURE__ */ React.createElement("p", null, "仍偏低 · ", names(low), "。请调整选材或复核可用补充剂。"), pending.length > 0 && /* @__PURE__ */ React.createElement("p", null, names(pending), " · 请勿自行追加。"));
}
function Result({ res, name, stage, energy, busy, yes, no, back }) {
  const [report, setReport] = useState(false), [detail, more] = useState(false);
  const checks = res.summary || [];
  const rated = checks.filter((x) => x.target != null);
  const other = checks.filter((x) => x.target == null);
  const verdict = res.reportPassed ? "合格" : "不合格";
  const badge = (passed) => {
    const label = passed ? "合格" : "不合格";
    return /* @__PURE__ */ React.createElement("span", { className: "verdict", "data-state": label }, label);
  };
  const amount = (x) => x.total != null ? (x.scaled || x.estimated?.length ? "≈" : "") + Number(x.total.toPrecision(5)) : x.subtotal != null ? "≥" + Math.floor(x.subtotal * 1e3 + 1e-7) / 1e3 : "—";
  return /* @__PURE__ */ React.createElement("section", { className: "recipe" }, /* @__PURE__ */ React.createElement("style", null, `
 .recipe{font-size:14px;line-height:1.45;font-variant-numeric:tabular-nums}
 .recipe h2{font-size:21px;margin:18px 0 2px;overflow-wrap:anywhere}
 .recipe h3{font-size:15px;margin:16px 0 5px}
 .recipe small{font-size:12px;color:#805b45}
 .recipe .entry{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #f5eee8;overflow-wrap:anywhere}
 .recipe .entry b{color:#bf500d;text-align:right}
 .recipe .entry span{max-width:46vw;text-align:right}
 .recipe .mix{grid-template-columns:minmax(0,1fr) auto 62px}
 .recipe .ask{background:#fff4e7;border-radius:17px;padding:13px;margin-top:14px}
 .recipe .ask div{display:flex;gap:10px;margin-top:9px}
 .recipe .ask button{flex:1;background:white;margin:0;font-size:14px;padding:8px}
 .recipe .ask button:first-child{color:white;background:#ed681b}
 .recipe .report{width:100%;margin:14px 0 0;color:#b3490a;background:#fff3e7;font-size:14px}
 .recipe .reportBody{overflow:auto;overscroll-behavior:contain;min-height:0;margin:8px 0}
 .recipe table{width:100%;table-layout:fixed;text-align:right;border-collapse:separate;border-spacing:0;font-size:clamp(11px,3.25vw,14px)}
 .recipe thead th{position:sticky;top:0;background:#fff6ec;z-index:1;line-height:1.25}
 .recipe th,.recipe td{padding:7px 2px;border-bottom:1px solid #f5eee8;overflow-wrap:anywhere;vertical-align:middle}
 .recipe tr>:first-child{text-align:left}
 .recipe td small{display:block;color:#745c4c;font-size:11px}
 .recipe .verdict{display:inline-block;white-space:normal;border-radius:7px;padding:3px 4px;font-size:clamp(10px,3vw,12px);font-weight:bold;background:#f1efec;color:#685e55}
 .recipe [data-state="合格"]{color:#17653b;background:#e3f6e8}
 .recipe [data-state="不合格"]{color:#a72324;background:#ffe3e1}
 .recipe .verdict{white-space:nowrap}
 .recipe .reportNote{font-size:11px;color:#755d4d;line-height:1.45}
  @media(max-width:375px){.recipe{font-size:13px}.recipe .mix{grid-template-columns:minmax(0,1fr) auto 53px}}
 `), /* @__PURE__ */ React.createElement("h2", null, name, "的鲜食配方"), !res.noPlan && /* @__PURE__ */ React.createElement("small", null, res.energyInfo?.basis === "兽医指定" ? "兽医指定 " : "每日需求约 ", energy, " kcal / 天 · 营养判定", verdict, "，请勿直接喂食"), res.energyInfo && !res.noPlan && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "每日热量依据"), /* @__PURE__ */ React.createElement("div", { className: "entry" }, "静息能量 RER", /* @__PURE__ */ React.createElement("b", null, Math.round(res.energyInfo.rer), " kcal / 天")), /* @__PURE__ */ React.createElement("div", { className: "entry" }, res.energyInfo.basis, /* @__PURE__ */ React.createElement("b", null, energy, " kcal / 天")), /* @__PURE__ */ React.createElement("small", null, res.energyInfo.review ? "体态偏离理想，请由兽医确认目标热量。" : "请结合体重与体态变化复核。", "每日需求和每千克配方热量分别计算。")), res.noPlan && /* @__PURE__ */ React.createElement("p", null, "当前自选组合未找到满足热量、肝脏用量和安全限制的配方。"), res.canAdjust && !res.decision && /* @__PURE__ */ React.createElement("div", { className: "ask", role: "group" }, /* @__PURE__ */ React.createElement("b", null, res.noPlan ? "允许系统更换食材吗？" : "自选配方未通过，允许系统调整吗？"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("small", null, "优先满足 NRC 营养要求，尽量保留自选。必要时会增换食材及所选油脂，始终避开忌口。相同条件下可沿用此次确认。"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { disabled: busy, onClick: yes }, busy ? "调配中…" : "是"), /* @__PURE__ */ React.createElement("button", { disabled: busy, onClick: no }, "否"))), res.decision && /* @__PURE__ */ React.createElement("div", { className: "ask", role: "status" }, res.decision === "done" ? "已调整，营养判定合格。" : res.decision === "no" ? "已保留自选食材。" : res.noPlan ? "未找到合格组合，请调整自选食材。" : "未找到合格组合，以下为原试算，请勿直接喂食。"), !res.noPlan && /* @__PURE__ */ React.createElement(React.Fragment, null, res.omitted?.length > 0 && /* @__PURE__ */ React.createElement("div", null, "未采用 · ", res.omitted.join("、")), res.added?.length > 0 && /* @__PURE__ */ React.createElement("div", null, "补入 · ", res.added.join("、")), res.ingredients.some((x) => /鱼|虾|生蚝/.test(x.name) && !x.name.includes("油")) && /* @__PURE__ */ React.createElement("small", null, "水产选无盐鲜品，去刺去壳、彻底煮熟。"), /* @__PURE__ */ React.createElement("h3", null, "营养占比 · 干物质"), res.a.map((x, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "entry" }, ["原料热量 / kg", "蛋白质", "脂肪", "净碳水", "膳食纤维"][i], /* @__PURE__ */ React.createElement("b", null, x.toFixed(2), i ? "%" : " kcal"))), res.checkME != null && /* @__PURE__ */ React.createElement("div", { className: "entry" }, "犬用代谢能估算 / kg", /* @__PURE__ */ React.createElement("b", null, res.checkME.toFixed(1), " kcal")), res.energyReview && /* @__PURE__ */ React.createElement("small", null, "估算代谢能未在 1100–1300 kcal/kg 内，需复核热量。"), /* @__PURE__ */ React.createElement("div", { className: "entry" }, "Ω-6 ∶ Ω-3", /* @__PURE__ */ React.createElement("b", null, res.ratio == null ? "—" : res.ratio.toFixed(2) + " ∶ 1")), /* @__PURE__ */ React.createElement("h3", null, "原料试算 · 含已知粉剂共 1000 g"), res.measureReview && /* @__PURE__ */ React.createElement("div", { className: "ask" }, /* @__PURE__ */ React.createElement("b", null, "需兽医核对称量"), /* @__PURE__ */ React.createElement("br", null), "有不足整粒或整片的用量，请勿自行分割或取整。鱼油按脂肪重量计。"), res.ingredients.map((x) => /* @__PURE__ */ React.createElement("div", { className: "entry mix", key: x.id }, x.name, /* @__PURE__ */ React.createElement("span", null, Number(x.g.toFixed(3)), " g"), /* @__PURE__ */ React.createElement("b", null, (x.g / 10).toFixed(2), "%"))), [false, true].map((vit) => {
    const group = res.matches.filter((m) => !!m.vitamin === vit);
    return group.length ? /* @__PURE__ */ React.createElement(React.Fragment, { key: String(vit) }, /* @__PURE__ */ React.createElement("h3", null, vit ? "维生素组" : "矿物质组"), group.map((m, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "entry" }, products[m.name] || m.name, /* @__PURE__ */ React.createElement("span", null, m.review ? /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "需配制"), shortAmount(m.amount)) : shortAmount(m.amount))))) : vit ? null : /* @__PURE__ */ React.createElement(MineralCheck, { key: "empty", res });
  }), res.matches.some((m) => !m.vitamin) && /* @__PURE__ */ React.createElement(MineralCheck, { res }), res.matches.length > 0 && /* @__PURE__ */ React.createElement("small", null, "标签等效量仅供兽医复核，勿按整粒取整。换品牌需按有效成分换算。"), res.partial && /* @__PURE__ */ React.createElement("small", null, "脂肪酸数据不全，暂停自动添加鱼油和维生素 E。"), res.issues.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "ask" }, "需调整 · ", res.issues.join("、")), /* @__PURE__ */ React.createElement("button", { className: "report", onClick: () => setReport(true) }, "查看营养报告 ›"), report && /* @__PURE__ */ React.createElement(Sheet, { report: true, label: "NRC 对照报告", close: () => setReport(false) }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("b", null, "NRC 营养对照　", badge(res.reportPassed)), /* @__PURE__ */ React.createElement("button", { onClick: () => setReport(false) }, "关闭")), /* @__PURE__ */ React.createElement("small", null, res.decision === "done" ? "智能调配" : "自选试算", " · ", stage, " · 每 1000 kcal 估算代谢能"), /* @__PURE__ */ React.createElement("div", { className: "reportBody" }, /* @__PURE__ */ React.createElement("button", { onClick: () => more(!detail) }, detail ? "返回目标对照" : "查看最低量与适宜量"), /* @__PURE__ */ React.createElement("table", { "aria-label": "每 1000 千卡营养对照" }, /* @__PURE__ */ React.createElement("colgroup", null, [29, 18, 17, 17, 19].map((width, i) => /* @__PURE__ */ React.createElement("col", { key: i, style: { width: width + "%" } }))), /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", null, "成分", /* @__PURE__ */ React.createElement("br", null), "单位"), /* @__PURE__ */ React.createElement("th", null, detail ? "最低量" : "配方量"), /* @__PURE__ */ React.createElement("th", null, detail ? "适宜量" : "目标量"), /* @__PURE__ */ React.createElement("th", null, "NRC", /* @__PURE__ */ React.createElement("br", null), "上限"), /* @__PURE__ */ React.createElement("th", null, "判定"))), /* @__PURE__ */ React.createElement("tbody", null, rated.map((x, i) => /* @__PURE__ */ React.createElement(React.Fragment, { key: x.name }, rated[i - 1]?.section !== x.section && /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { style: { color: "#a64a0e", background: "#fffaf4" }, colSpan: 5 }, x.section)), /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", null, x.name, /* @__PURE__ */ React.createElement("small", null, x.unit)), /* @__PURE__ */ React.createElement("td", null, detail ? x.mr ?? "—" : amount(x)), /* @__PURE__ */ React.createElement("td", null, detail ? x.ai ?? "—" : Number(x.target.toPrecision(5))), /* @__PURE__ */ React.createElement("td", null, x.upper ?? x.upperLabel), /* @__PURE__ */ React.createElement("td", null, badge(x.passed))))))), res.energyReview && /* @__PURE__ */ React.createElement("div", { className: "entry mix" }, "代谢能 kcal/kg", /* @__PURE__ */ React.createElement("b", null, res.checkME.toFixed(1)), badge(false)), res.issues.filter((n) => ["热量", "蛋白质", "脂肪", "净碳水", "膳食纤维"].includes(n)).map((n) => /* @__PURE__ */ React.createElement("div", { className: "entry", key: n }, n, " · 配方限制", badge(false))), /* @__PURE__ */ React.createElement("h3", null, "营养比例"), res.ratios.map((x) => /* @__PURE__ */ React.createElement("div", { className: "entry mix", key: x.name }, x.name, "（", x.lo, "–", x.hi, "）", /* @__PURE__ */ React.createElement("b", null, x.value == null ? "—" : Number(x.value.toPrecision(5))), badge(x.passed))), other.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", null, "其他成分"), other.map((x) => /* @__PURE__ */ React.createElement("div", { className: "entry", key: x.key }, x.name, /* @__PURE__ */ React.createElement("b", null, amount(x), " ", x.unit))), /* @__PURE__ */ React.createElement("small", null, "没有可直接比较的目标，仅列含量。"))), /* @__PURE__ */ React.createElement("div", { className: "reportNote" }, "≥ 已知小计 · ≈ 估算 · — 未列值", /* @__PURE__ */ React.createElement("br", null), "合格仅指符合所列目标。不合格包括数据不足，请勿据此自行补充。"))), /* @__PURE__ */ React.createElement("button", { className: "cta", disabled: busy, onClick: back }, "调整食材"));
}
export {
  Result as default
};
