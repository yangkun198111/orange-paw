import Sheet from "./Sheet.js";
import React, { useState } from "./vendor.js";
const categories = ["肉类与水产", "内脏", "蛋类", "蔬菜瓜类", "碳水", "油脂", "补充剂", "籽仁"];
const elements = ["钙", "磷", "锌", "铜", "锰", "铁"].map((x) => x + " mg");
const labelFields = ["碘 μg", "钠 mg", "钾 mg", "海藻酸钠 mg"];
const nutrients = ["热量 kcal", "蛋白质 g", "脂肪 g", "总碳水 g", "膳食纤维 g", "水分 g", ...elements];
function EntryName({ name, open, edit }) {
  const press = React.useRef(null);
  const suppress = React.useRef(false);
  function stop(cancel = false) {
    if (!press.current) return;
    window.clearTimeout(press.current.timer);
    press.current = null;
    if (cancel) suppress.current = true;
  }
  React.useEffect(() => {
    const cancel = () => stop(true);
    window.addEventListener("blur", cancel);
    window.addEventListener("scroll", cancel, true);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      cancel();
      window.removeEventListener("blur", cancel);
      window.removeEventListener("scroll", cancel, true);
      document.removeEventListener("visibilitychange", cancel);
    };
  }, []);
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      style: { minWidth: 0, overflowWrap: "anywhere", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none" },
      onContextMenu: (e) => e.preventDefault(),
      onPointerDown: (e) => {
        stop(true);
        if (e.button !== 0 || !e.isPrimary) return;
        suppress.current = false;
        press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, timer: window.setTimeout(() => {
          stop(true);
          edit();
        }, 2e3) };
      },
      onPointerMove: (e) => {
        const p = press.current;
        if (p && p.id === e.pointerId && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 10) stop(true);
      },
      onPointerUp: () => stop(),
      onPointerLeave: () => stop(true),
      onPointerCancel: () => stop(true),
      onLostPointerCapture: () => stop(true),
      onClick: (e) => {
        if (suppress.current && e.detail !== 0) {
          e.preventDefault();
          return;
        }
        open();
      }
    },
    name
  );
}
function Library({ list, manage, write, view, show, version }) {
  const [filter, F] = useState(-1), [q, Q] = useState(""), [edit, E] = useState(null);
  const item = edit || list[view];
  const fa = item?.fatSummary;
  const sup = item?.g === 6;
  function close() {
    show(null);
    E(null);
  }
  function change(key, value) {
    E({ ...edit, [key]: value });
  }
  function start(index, g) {
    E({
      ...list[index],
      name: list[index]?.name || "",
      g,
      source: list[index]?.source || "",
      url: list[index]?.url || "",
      index,
      version,
      v: list[index]?.v || Array(g === 6 ? 6 : 12).fill("")
    });
  }
  return /* @__PURE__ */ React.createElement(React.Fragment, null, manage && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "食材与补充剂"), /* @__PURE__ */ React.createElement("p", null, "轻点名称查看成分，长按 2 秒编辑。新增条目默认停用。"), /* @__PURE__ */ React.createElement("input", { placeholder: "搜索名称、来源或元素", value: q, onChange: (e) => Q(e.target.value) }), /* @__PURE__ */ React.createElement("nav", null, ["全部", ...categories].map((n, i) => /* @__PURE__ */ React.createElement("button", { key: i, className: filter === i - 1 ? "on" : "", onClick: () => F(i - 1) }, n))), /* @__PURE__ */ React.createElement("button", { className: "on", onClick: () => start(list.length, filter >= 0 && filter < 5 ? filter : 3) }, "＋ 添加食材"), /* @__PURE__ */ React.createElement("button", { onClick: () => start(list.length, 6) }, "＋ 添加补充剂"), /* @__PURE__ */ React.createElement("p", null, "已启用的产品可参与试算。人用标签仅供兽医复核。"), list.map((x, i) => !x.deleted && (filter < 0 || x.g === filter) && [x.name, x.source, x.form, ...(x.usdaAdded || []).flatMap((a) => [a.label, ...a.values.map((v) => v.name)]), ...(x.vitamins || []).map((v, j) => v > 0 ? ["维生素D", "维生素E", "维生素K1 维生素 K1 叶绿醌 phylloquinone phytonadione vitamin K1", "维生素B7 生物素"][j] : ""), x.g !== 6 && x.v[10] > 0 ? "锰" : "", ...x.g === 6 ? elements.filter((_, j) => x.v[j] != null) : []].join(" ").toLowerCase().includes(q.trim().toLowerCase()) && /* @__PURE__ */ React.createElement("div", { className: "line", key: i }, /* @__PURE__ */ React.createElement(EntryName, { key: version, name: x.name, open: () => show(i), edit: () => start(i, x.g) }), /* @__PURE__ */ React.createElement("button", { type: "button", style: { flexShrink: 0, marginLeft: "auto" }, "aria-label": "编辑" + x.name, onClick: () => start(i, x.g) }, "编辑"), /* @__PURE__ */ React.createElement("button", { style: { flexShrink: 0 }, className: x.off ? "" : "on", onClick: () => write(i, "toggle") }, x.off ? "启用" : "停用")))), item && !item.deleted && /* @__PURE__ */ React.createElement(Sheet, { label: sup ? "补充剂标签" : "食材成分表", close }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("strong", null, sup ? "补充剂标签" : "食材成分表"), /* @__PURE__ */ React.createElement("button", { onClick: close }, "关闭")), /* @__PURE__ */ React.createElement("h3", null, item.name), /* @__PURE__ */ React.createElement("p", null, sup ? "人用标签 · 仅供查阅，禁止按此给犬补充。空白代表未列出。" : "每 100 g 生可食部 · 总碳水含纤维"), edit ? /* @__PURE__ */ React.createElement("form", { onSubmit: async (e) => {
    e.preventDefault();
    if (edit.version !== version) return alert("库已更新，请关闭后重试");
    const v = edit.v.map((x) => x === "" || x == null ? null : Number(x));
    if (await write(edit.index, "save", { ...edit, v, ...edit.vitamin ? { potency: Number(edit.potency) } : {}, ...edit.iodineLabel ? { iodineLabel: edit.iodineLabel.map(Number) } : {} })) close();
  } }, !sup && edit.index === list.length && /* @__PURE__ */ React.createElement("label", null, "分类", /* @__PURE__ */ React.createElement("select", { value: edit.g, onChange: (e) => change("g", +e.target.value) }, categories.slice(0, 5).map((n, i) => /* @__PURE__ */ React.createElement("option", { value: i, key: i }, n)))), Object.entries({ name: "名称", source: "数据来源", url: "来源链接", ...sup ? { form: "成分形式", portion: "每份规格" } : {} }).map(([k, n]) => /* @__PURE__ */ React.createElement("label", { key: k }, n, /* @__PURE__ */ React.createElement("input", { required: k !== "url", type: k === "url" ? "url" : "text", maxLength: k === "url" ? 512 : 160, value: edit[k] || "", onChange: (e) => change(k, e.target.value) }))), edit.vitamin ? /* @__PURE__ */ React.createElement("label", null, edit.vitamin === "D3" ? "D3（IU）" : "E（mg）", /* @__PURE__ */ React.createElement("input", { type: "number", required: true, min: "0.0001", step: "any", value: edit.potency, onChange: (e) => change("potency", e.target.value) })) : edit.iodineLabel ? labelFields.map((n, j) => /* @__PURE__ */ React.createElement("label", { key: j }, n, /* @__PURE__ */ React.createElement("input", { type: "number", min: "0", step: "any", required: true, value: edit.iodineLabel[j], onChange: (e) => change("iodineLabel", edit.iodineLabel.map((v, k) => j === k ? e.target.value : v)) }))) : (sup ? elements : nutrients).map((n, j) => /* @__PURE__ */ React.createElement("label", { key: j }, n, /* @__PURE__ */ React.createElement("input", { type: "number", min: "0", step: "any", required: !sup && !(item.g === 5 && j === 10), value: edit.v[j] ?? "", onChange: (e) => change("v", edit.v.map((x, k) => j === k ? e.target.value : x)) }))), !sup && list[edit.index] && !list[edit.index].detached && /* @__PURE__ */ React.createElement("p", null, "修改名称、热量、蛋白质、脂肪、碳水、纤维或水分后，将解除原有营养数据关联。"), /* @__PURE__ */ React.createElement("button", { className: "cta" }, "保存")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("p", null, categories[item.g], " · ", item.off ? "已停用" : "已启用"), item.vitamin && /* @__PURE__ */ React.createElement("div", { className: "line" }, "每份含量", /* @__PURE__ */ React.createElement("b", null, item.vitamin === "D3" ? item.potency + " IU（" + item.potency / 40 + " μg）" : item.potency + " mg")), item.iodineLabel && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", null, "每份含量"), labelFields.map((n, i) => /* @__PURE__ */ React.createElement("div", { className: "line", key: i }, n, /* @__PURE__ */ React.createElement("b", null, item.iodineLabel[i])))), sup && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("b", null, "每份 ", item.portion), /* @__PURE__ */ React.createElement("p", null, item.form), /* @__PURE__ */ React.createElement("p", null, "更换品牌时，请按兽医确认的配方中每种元素或有效成分的目标剂量，核对新产品每份含量后重新换算。不要照搬粒数、勺数或粉末重量。复合产品还需核对其他成分，避免重复补充。")), (!sup || item.v.some((x) => x != null)) && (sup ? elements : nutrients).map((n, j) => /* @__PURE__ */ React.createElement("div", { className: "line", key: j }, n, /* @__PURE__ */ React.createElement("b", null, item.v[j] ?? "未列出"))), item.vitamins && /* @__PURE__ */ React.createElement("div", { className: "line" }, "氯 · mg", /* @__PURE__ */ React.createElement("b", null, item.chloride ?? "未列出")), item.vitamins && /* @__PURE__ */ React.createElement("div", { className: "line" }, "碘 · μg", item.usdaAdded?.some((s) => s.proxy && s.keys.includes("iodine")) ? "（同类参考）" : "", /* @__PURE__ */ React.createElement("b", null, item.iodine ?? "未列出")), item.vitamins?.map((v, j) => /* @__PURE__ */ React.createElement("div", { className: "line", key: "vit" + j }, ["维生素 D · μg", "维生素 E · mg", "维生素 K1（叶绿醌）· μg", "维生素 B7（生物素）· μg"][j], j === 2 && item.usdaAdded?.some((s) => s.proxy && s.keys.includes("vitk")) ? "（同类参考）" : "", /* @__PURE__ */ React.createElement("b", null, j === 2 && item.k1Conflict ? "待核实" : v ?? "未列出"))), item.g === 0 && /* @__PURE__ */ React.createElement("p", null, "按生可食部计。水产需去壳、去刺，彻底煮熟。"), item.g === 5 && item.c182 != null && /* @__PURE__ */ React.createElement("div", { className: "line" }, "18:2 脂肪酸 / 100 g", /* @__PURE__ */ React.createElement("b", null, item.c182, " g")), fa && /* @__PURE__ */ React.createElement("p", null, "脂肪酸近似值 / 100 g · Ω-6 ", fa.n6.toFixed(3), " g，Ω-3 ", fa.n3.toFixed(3), " g · USDA #", fa.id, " ", fa.partial ? "（含缺项）" : ""), /* @__PURE__ */ React.createElement("p", null, item.url ? /* @__PURE__ */ React.createElement("a", { href: item.url, target: "_blank", rel: "noreferrer" }, item.source, " ↗") : item.source), item.usdaAdded?.map((source) => /* @__PURE__ */ React.createElement("details", { key: source.url }, /* @__PURE__ */ React.createElement("summary", null, "USDA 补录 · ", source.values.length, " 项", source.proxy ? "（同类参考）" : ""), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("a", { href: source.url, target: "_blank", rel: "noreferrer" }, source.label, " ↗")), source.values.filter((v) => v.name !== "维生素 K1（叶绿醌）").map((v) => /* @__PURE__ */ React.createElement("div", { className: "line", key: v.name }, v.name, /* @__PURE__ */ React.createElement("b", null, v.amount, " ", v.unit))))), item.detached && /* @__PURE__ */ React.createElement("p", null, "手动条目未关联原有脂肪酸与微量营养数据。"), item.missing?.length > 0 && /* @__PURE__ */ React.createElement("p", null, "尚缺数据 · ", item.missing.join("、")), item.otherSource && /* @__PURE__ */ React.createElement("p", null, item.otherSource), item.biotinSource && /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("a", { href: "https://www.mext.go.jp/a_menu/syokuhinseibun/mext_00001.html", target: "_blank", rel: "noreferrer" }, "缺项参考 · 日本食品标准成分表 #", String(item.biotinSource).padStart(5, "0"), " ↗")), manage && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { onClick: () => start(view, item.g) }, "编辑成分"), /* @__PURE__ */ React.createElement("button", { onClick: async () => {
    if (confirm("确认从库中移除「" + item.name + "」？") && await write(view, "remove")) close();
  } }, "删除条目")))));
}
export {
  Library
};
