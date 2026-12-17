import React, { useState as state, useEffect } from "./vendor.js";
import { api, sessionKey, importAccount } from "./client.js";
import {
  PawPrint,
  ChevronRight,
  ArrowLeft,
  Check,
  LogOut,
  BookOpen,
  Heart
} from "./vendor.js";
import Result from "./Result.js";
import { Library } from "./Library.js";
const labels = ["肉类与水产", "肝脏", "蛋类", "蔬菜瓜类", "碳水"];
const init = {
  名字: "",
  月龄: "",
  体重: "",
  阶段: "成犬",
  体态: "理想",
  活动量: "适中",
  绝育: "已绝育",
  病史: [],
  避免: [],
  选择: [],
  联系: ""
};
function Dog() {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      viewBox: "0 0 330 225",
      width: "310",
      style: { margin: "auto", maxWidth: "100%" }
    },
    /* @__PURE__ */ React.createElement("ellipse", { cx: "165", cy: "207", rx: "126", ry: "10", fill: "#f8dcc2" }),
    /* @__PURE__ */ React.createElement("circle", { cx: "165", cy: "119", r: "100", fill: "#ffe7ba" }),
    /* @__PURE__ */ React.createElement("g", { fill: "#ff8b31" }, /* @__PURE__ */ React.createElement("path", { d: "M37 60q-16-24-24 0q0 11 24 24q22-23 11-29q-6-4-11 5" }), /* @__PURE__ */ React.createElement("path", { d: "M277 25l5 15 14 5-14 5-5 15-6-15-14-5 14-5zM55 114l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" })),
    /* @__PURE__ */ React.createElement(
      "g",
      {
        stroke: "#602f1c",
        strokeWidth: "4",
        strokeLinejoin: "round",
        strokeLinecap: "round"
      },
      /* @__PURE__ */ React.createElement("path", { fill: "#ffad56", d: "M80 183Q62 65 135 55Q233 30 247 136L247 190Z" }),
      /* @__PURE__ */ React.createElement(
        "path",
        {
          fill: "#ab552c",
          d: "M121 66Q93 29 65 85Q36 147 97 126M210 65Q242 28 266 88Q291 142 233 128"
        }
      ),
      /* @__PURE__ */ React.createElement(
        "path",
        {
          fill: "white",
          d: "M123 62L114 41C77 23 120-8 143 14Q166-10 187 14C225 1 241 35 211 43L204 63Q165 51 123 62Z"
        }
      ),
      /* @__PURE__ */ React.createElement(
        "path",
        {
          fill: "#fff7e5",
          stroke: "none",
          d: "M153 76Q165 55 177 76L182 110C237 110 236 165 166 166C91 166 97 111 148 110Z"
        }
      ),
      /* @__PURE__ */ React.createElement("g", { fill: "#432417", stroke: "none" }, /* @__PURE__ */ React.createElement("ellipse", { cx: "124", cy: "103", rx: "7", ry: "10" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "205", cy: "103", rx: "7", ry: "10" }), /* @__PURE__ */ React.createElement("ellipse", { cx: "165", cy: "118", rx: "12", ry: "8" })),
      /* @__PURE__ */ React.createElement("path", { fill: "#ff8274", d: "M151 133Q165 173 180 133Z" }),
      /* @__PURE__ */ React.createElement("path", { fill: "none", d: "M142 128Q152 142 165 127Q178 142 188 128" }),
      /* @__PURE__ */ React.createElement("path", { stroke: "#ff8664", strokeWidth: "8", d: "M109 121h11m90 0h11" }),
      /* @__PURE__ */ React.createElement(
        "path",
        {
          fill: "#ff7127",
          d: "M75 165H256Q244 213 216 211H112Q87 211 75 165Z"
        }
      ),
      /* @__PURE__ */ React.createElement("rect", { x: "68", y: "156", width: "195", height: "16", rx: "8", fill: "#ff9843" }),
      /* @__PURE__ */ React.createElement(
        "path",
        {
          fill: "#fff7e5",
          d: "M82 151c17-24 53-3 33 21q-37 17-33-21M216 151c17-24 53-3 33 21q-37 17-33-21"
        }
      )
    ),
    /* @__PURE__ */ React.createElement(
      "path",
      {
        fill: "white",
        d: "M165 185q-15-13-14 1q0 6 14 14q14-8 14-14q0-14-14-1"
      }
    )
  );
}
function localSession() {
  try {
    return localStorage.getItem(sessionKey);
  } catch {
    return null;
  }
}
function remember(token) {
  try {
    if (token) localStorage.setItem(sessionKey, token);
    else localStorage.removeItem(sessionKey);
  } catch {
  }
}
function SignIn({ done, legacy }) {
  const [migrate, setMigrate] = state(false);
  const [register, toggle] = state(false), [busy, wait] = state(false), [message, note] = state("");
  return /* @__PURE__ */ React.createElement("form", { style: { maxWidth: 410, margin: "36px auto" }, onSubmit: async (e) => {
    e.preventDefault();
    if (busy) return;
    const fields = new FormData(e.currentTarget);
    const name = String(fields.get("username")), password = String(fields.get("password"));
    if (!name.trim()) return note("请填写用户名");
    if (Array.from(password).length < 6) return note("密码至少需要 6 个字符");
    wait(true);
    note("");
    try {
      const { data } = migrate ? await importAccount(String(fields.get("oldName")), String(fields.get("oldPwd")), name, password) : await api.post("/api/enter", { name, password, mode: register ? "register" : "login" });
      if (data.problem) return note(data.problem);
      done(data);
    } catch {
      note("暂时无法连接，请重试");
    } finally {
      wait(false);
    }
  } }, /* @__PURE__ */ React.createElement("h2", null, migrate ? "迁移旧站档案" : register ? "创建账号" : "欢迎回来"), migrate && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("p", null, "旧站自建账号仅需迁移一次。旧密码只发往原站验证，本人档案将复制到新站。原数据保留，迁移后两站独立。"), /* @__PURE__ */ React.createElement("label", null, "旧站用户名", /* @__PURE__ */ React.createElement("input", { required: true, name: "oldName", autoComplete: "off" })), /* @__PURE__ */ React.createElement("label", null, "旧站密码", /* @__PURE__ */ React.createElement("input", { required: true, name: "oldPwd", type: "password", autoComplete: "off" }))), /* @__PURE__ */ React.createElement("label", null, migrate ? "新站用户名" : "用户名", /* @__PURE__ */ React.createElement("input", { name: "username", placeholder: "自定义用户名", autoComplete: "username", autoCapitalize: "none", spellCheck: false, required: true })), /* @__PURE__ */ React.createElement("label", null, migrate ? "新站密码" : "密码", /* @__PURE__ */ React.createElement("input", { name: "password", type: "password", placeholder: "至少 6 个字符，支持任意字符", autoComplete: register || migrate ? "new-password" : "current-password", required: true })), message && /* @__PURE__ */ React.createElement("p", { role: "alert", style: { color: "#ac3e08" } }, message), /* @__PURE__ */ React.createElement("button", { className: "cta", disabled: busy }, busy ? "请稍候…" : migrate ? "验证并迁移" : register ? "注册并登录" : "登录"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: busy, onClick: () => {
    setMigrate(!migrate);
    toggle(false);
    note("");
  } }, migrate ? "返回新站登录" : "迁移旧站自建账号"), /* @__PURE__ */ React.createElement("br", null), !migrate && /* @__PURE__ */ React.createElement("button", { type: "button", disabled: busy, onClick: () => {
    toggle(!register);
    note("");
  } }, register ? "已有账号？去登录" : "没有账号？立即注册"), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("button", { type: "button", disabled: busy, onClick: async () => {
    wait(true);
    note("");
    try {
      await legacy();
    } catch {
      note("暂时无法完成授权，请允许浏览器存储并重试。");
    } finally {
      wait(false);
    }
  } }, "旧平台账号入口 ›")), /* @__PURE__ */ React.createElement("p", null, "原平台授权账号需在新站另建档案。"));
}
function App() {
  const [page, go] = state("home"), [u, user] = state(null), [p, set] = state(init), [db, sync] = state({ list: [], version: -1 }), [view, show] = state(null), [tab, T] = state(0), [res, R] = state(), [cases, C] = state([]), [ready, readySet] = state(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    show(null);
  }, [page]);
  const update = (k, v) => set({ ...p, [k]: v });
  async function run(f) {
    try {
      await f();
    } catch {
      alert("连接失败，请检查网络或登录状态后重试");
    }
  }
  const [restoring, loading] = state(true);
  function signIn(data) {
    remember(data.token);
    user({ token: data.token, name: data.username, role: data.role });
    set({ ...init, ...data.pet });
    go(data.pet ? "pick" : "profile");
  }
  async function persist(action, pet = page === "pick" && ready ? { ...p, 选择: active.flat() } : p) {
    const { data } = await api.post("/api/account", { token: u.token, action, pet });
    if (data.expired) {
      if (localSession() === u.token) remember();
      user(null);
      set(init);
      go("signin");
      throw Error("expired");
    }
    if (!data.ok) throw Error("save");
  }
  async function refresh() {
    const { data } = await api.get("/api/catalog");
    sync((old) => old.version >= data.version ? old : data);
    readySet(true);
    return data.version;
  }
  async function startLegacy() {
    location.assign("https://app-yu3lp0.v2.appdeploy.ai/");
  }
  async function restoreLogin() {
    const token = localSession();
    if (!token) return;
    const { data } = await api.post("/api/account", { token, action: "restore" });
    if (localSession() !== token) return;
    if (data.expired) {
      remember();
      return;
    }
    if (data.ok) signIn({ ...data, token });
  }
  useEffect(() => {
    const hide = () => {
      document.documentElement.style.visibility = "hidden";
    };
    const resume = (e) => {
      if (e.persisted) location.reload();
    };
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", resume);
    const changed = (e) => {
      if (e.key === sessionKey && e.newValue !== e.oldValue) location.reload();
    };
    window.addEventListener("storage", changed);
    run(restoreLogin).finally(() => loading(false));
    run(refresh);
    const id = setInterval(() => refresh().catch(() => readySet(false)), 1e4);
    return () => {
      clearInterval(id);
      window.removeEventListener("storage", changed);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", resume);
    };
  }, []);
  const list = db.list;
  const names = list.map((x) => x.name);
  const groups = labels.map((_, g) => list.flatMap((x, i) => x.g === g && (g !== 1 || x.name.includes("肝")) ? [i] : []));
  const [busy, setBusy] = state(false);
  async function calculate(adjust = false) {
    if (busy) return;
    setBusy(true);
    try {
      if (p.阶段 === "幼犬" && (!p.断奶 || !(+p.周龄 >= 4 && +p.周龄 <= 156) || !(+p.成年体重 >= +p.体重))) {
        alert("请确认已断奶，并补充实际周龄、预计成年理想体重。");
        go("profile");
        return;
      }
      const request = { ...input, adjust, sameCategory: adjust };
      let data;
      try {
        data = (await api.post("/api/formula", request)).data;
        if (data.unchanged) {
          data = (await api.post("/api/formula", { ...input, adjust: false, sameCategory: false })).data;
        }
      } catch {
        alert(adjust ? "智能调配中断，未生成新报告，请重试。" : "试算中断，请重试。");
        return;
      }
      if (data.problem || data.version !== JSON.stringify(input.version)) {
        alert(data.problem || "食材库已更新，请重新试算。");
        await refresh();
        return;
      }
      const applied = adjust && data.changed && data.reportPassed && !data.summary.some((x) => x.status === "超限");
      const next = { ...p, 选择: input.selected, 已确认调配: applied ? inputKey : null };
      if (u) await persist("save", next);
      set(next);
      R({ ...data, decision: applied ? "done" : adjust && !data.reportPassed ? "failed" : void 0 });
      go("result");
    } finally {
      setBusy(false);
    }
  }
  const off = list.flatMap((x, i) => x.off || x.deleted ? [i] : []);
  async function write(index, action, item) {
    try {
      const { data } = await api.post("/api/catalog", { index, action, item, version: db.version });
      await refresh();
      if (data.problem) {
        alert(data.problem);
        return false;
      }
      return true;
    } catch {
      alert("未能确认保存，请刷新核对");
      return false;
    }
  }
  const sick = p.病史.length > 0;
  const banned = [...off, ...p.避免];
  const seeds = list.flatMap((x, i) => x.g === 7 && !banned.includes(i) ? [i] : []);
  const oils = list.flatMap((x, i) => x.g === 5 && !banned.includes(i) ? [i] : []);
  const oilId = oils.includes(p.油脂 ?? 15) ? p.油脂 ?? 15 : -1;
  const caps = [3, 1, 1, 4, 3];
  function choices(pet) {
    const ids = [...new Set(pet.选择)].filter((i) => !pet.避免.includes(i) && !off.includes(i));
    return groups.map((g, t) => ids.filter((i) => g.includes(i)).slice(0, caps[t])).concat([ids.filter((i) => list[i]?.g === 7).slice(0, 3)]);
  }
  const active = choices(p);
  const picked = active.slice(0, 5);
  const profile = { stage: p.阶段, weight: p.体重, weeks: p.周龄, mature: p.成年体重, weaned: p.断奶 === true, activity: p.活动量, neuter: p.绝育, condition: p.体态, months: p.月龄, daily: p.每日能量, sick: p.病史.length > 0 };
  const input = { version: db.version, oil: oilId, selected: active.flat(), profile, avoid: p.避免 };
  const inputKey = JSON.stringify([1, p.名字, p.病史, input]);
  const confirmed = ready && p.已确认调配 === inputKey;
  function toggle(i, t) {
    set((prev) => {
      const groupsNow = choices(prev);
      const all = groupsNow.flat();
      if (t === 5) return { ...prev, 避免: flip(prev.避免, i), 选择: all.filter((id) => id !== i) };
      const index = t === 7 ? 5 : t;
      const row = groupsNow[index], cap = caps[t] ?? 3;
      if (prev.避免.includes(i) || off.includes(i)) return prev;
      if (!row.includes(i) && cap > 1 && row.length >= cap) return prev;
      groupsNow[index] = cap === 1 && !row.includes(i) ? [i] : flip(row, i);
      return { ...prev, 选择: groupsNow.flat() };
    });
  }
  function flip(a, i) {
    return a.includes(i) ? a.filter((x) => x !== i) : [...a, i];
  }
  async function save(next) {
    if (u) await persist("save");
    go(next);
  }
  const admin = ["owner", "admin"].includes(u?.role);
  const manageButton = !admin ? u && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "管理员激活"), /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("invite") || "");
    run(async () => {
      const { data } = await api.post("/api/account", { action: "activate", code, token: u.token });
      if (!data.ok) return alert(data.problem || "请重新登录");
      user({ ...u, role: "admin" });
    });
  } }, /* @__PURE__ */ React.createElement("input", { type: "password", name: "invite", required: true, autoComplete: "off", placeholder: "一次性激活码" }), /* @__PURE__ */ React.createElement("button", null, "激活管理权限"))) : /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => run(async () => {
    C((await api.get("/api/cases")).data);
    go("admin");
  }) }, "管理食材与申请");
  return /* @__PURE__ */ React.createElement("main", { key: page }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("strong", null, /* @__PURE__ */ React.createElement(PawPrint, { fill: "currentColor" }), " 橙爪鲜食"), page === "home" ? /* @__PURE__ */ React.createElement("button", { onClick: () => go("info") }, /* @__PURE__ */ React.createElement(BookOpen, { size: 17 }), " 配比说明") : /* @__PURE__ */ React.createElement(
    "button",
    {
      disabled: busy,
      onClick: () => go(page === "admin" && !p.名字 ? "profile" : page === "result" || page === "admin" ? "pick" : "home")
    },
    /* @__PURE__ */ React.createElement(ArrowLeft, { size: 17 }),
    " 返回"
  )), busy ? /* @__PURE__ */ React.createElement("p", { role: "progressbar", "aria-label": "正在调配" }, "正在调配并核对营养…") : restoring ? /* @__PURE__ */ React.createElement("p", null, "正在加载…") : page === "signin" ? /* @__PURE__ */ React.createElement(SignIn, { done: signIn, legacy: startLegacy }) : page === "home" ? /* @__PURE__ */ React.createElement("section", { className: "home" }, /* @__PURE__ */ React.createElement(Dog, null), /* @__PURE__ */ React.createElement("h1", null, "给毛孩子配一碗鲜食"), /* @__PURE__ */ React.createElement("p", null, "从幼犬到老年犬，按体态与活动量试算"), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "cta",
      onClick: () => run(
        () => u ? go(p.名字 ? "pick" : "profile") : go("signin")
      )
    },
    u ? "继续配比" : "登录 / 注册",
    " ",
    /* @__PURE__ */ React.createElement(ChevronRight, null)
  ), !u ? /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "guest",
      onClick: () => {
        set({
          ...init,
          名字: "橙子",
          月龄: 36,
          体重: 10,
          选择: [0, 3, 6, 8, 13]
        });
        go("pick");
      }
    },
    "体验示例档案 ",
    /* @__PURE__ */ React.createElement(ChevronRight, { size: 16 })
  ) : /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => run(async () => {
        remember();
        user(null);
        set(init);
        R(void 0);
        C([]);
        show(null);
        go("home");
        try {
          if (u.token) await api.post("/api/account", { action: "logout", token: u.token });
        } finally {
          location.replace(location.pathname);
        }
      })
    },
    /* @__PURE__ */ React.createElement(LogOut, { size: 17 }),
    "退出登录"
  ), /* @__PURE__ */ React.createElement("footer", null, "幼犬　 ·　 成犬　 ·　 老年犬")) : page === "info" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "配比说明"), /* @__PURE__ */ React.createElement("p", null, "以 1000 g 生料模型试算，含已知重量的粉剂及鱼油脂肪，不含未标重的胶囊载体。烹调损耗未计。依据 NRC 2006 表 15-2 至 15-5，老年犬参考成年维持期。活动适中的健康成犬参考 MSD 兽医手册，已绝育取静息能量的 1.6 倍，未绝育取 1.8 倍。其他活动档和生长、老年阶段按 NRC 分档估算，不叠加绝育折扣。低活动幼犬下调 15% 是估算值，需按生长曲线复核。"), /* @__PURE__ */ React.createElement("p", null, "补充剂用量仅供兽医复核，更换品牌需按有效成分重新换算。"), /* @__PURE__ */ React.createElement("a", { href: "https://nap.nationalacademies.org/resource/10668/dog_nutrition_final_fix.pdf", target: "_blank", rel: "noreferrer" }, "NRC 犬营养公开指南 ↗"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("a", { href: "https://www.msdvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats", target: "_blank", rel: "noreferrer" }, "MSD 维持能量参考 ↗"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("a", { href: "https://fdc.nal.usda.gov/" }, "USDA SR Legacy · 2018 ↗")) : page === "profile" ? /* @__PURE__ */ React.createElement(React.Fragment, null, manageButton, /* @__PURE__ */ React.createElement(
    "form",
    {
      onSubmit: (e) => {
        e.preventDefault();
        run(() => save("pick"));
      }
    },
    /* @__PURE__ */ React.createElement("h2", null, "狗狗档案"),
    ["名字", "月龄", "体重"].map((k, i) => /* @__PURE__ */ React.createElement("label", { key: k }, k, i === 2 ? " (kg)" : "", /* @__PURE__ */ React.createElement(
      "input",
      {
        required: true,
        value: p[k],
        type: i ? "number" : "text",
        min: i === 1 ? 1 : 0.1,
        step: i === 1 ? 1 : 0.01,
        max: i === 1 ? 360 : 150,
        maxLength: 24,
        onChange: (e) => update(k, e.target.value)
      }
    ))),
    p.阶段 === "幼犬" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("label", null, "实际周龄", /* @__PURE__ */ React.createElement("input", { required: true, type: "number", min: 4, max: 156, step: 1, value: p.周龄 || "", onChange: (e) => update("周龄", e.target.value) })), /* @__PURE__ */ React.createElement("label", null, "预计成年理想体重 (kg)", /* @__PURE__ */ React.createElement("input", { required: true, type: "number", min: Number(p.体重) || 0.1, max: 150, step: "any", value: p.成年体重 || "", onChange: (e) => update("成年体重", e.target.value) })), /* @__PURE__ */ React.createElement("label", null, "已完成断奶", /* @__PURE__ */ React.createElement("input", { type: "checkbox", style: { width: 22, height: 22 }, required: true, checked: !!p.断奶, onChange: (e) => update("断奶", e.target.checked) }))),
    /* @__PURE__ */ React.createElement("label", null, "兽医指定热量", /* @__PURE__ */ React.createElement("input", { type: "number", placeholder: "选填 · kcal/天", min: 1, max: 2e4, step: "any", value: p.每日能量 || "", onChange: (e) => update("每日能量", e.target.value) })),
    /* @__PURE__ */ React.createElement("p", null, "仅适用于健康、已断奶、非繁殖期犬。体态偏离理想或绝育后，请结合体重变化复核每日热量。"),
    Object.entries({
      阶段: ["幼犬", "成犬", "老年犬"],
      体态: ["偏瘦", "理想", "偏胖"],
      活动量: ["较少", "适中", "较多"],
      绝育: ["已绝育", "未绝育"],
      病史: ["胰腺炎", "肠胃炎", "过敏", "其他疾病"]
    }).map(([k, g]) => /* @__PURE__ */ React.createElement("div", { key: k }, /* @__PURE__ */ React.createElement("h3", null, k, k === "病史" ? " · 无则不选" : ""), g.map((x) => /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        key: x,
        className: p[k].includes(x) ? "on" : "",
        onClick: () => update(k, k === "病史" ? flip(p[k], x) : x)
      },
      x
    )))),
    (p.绝育 === "已绝育" || p.体态 !== "理想") && /* @__PURE__ */ React.createElement("p", null, "请定期记录体重。体态偏离理想时，请由兽医确认目标热量，避免自行增减。"),
    sick && /* @__PURE__ */ React.createElement("p", null, "有疾病史，请联系应用申请特别调配，并由兽医评估处方粮。"),
    /* @__PURE__ */ React.createElement("button", { className: "cta" }, u ? "保存档案" : "使用体验档案")
  )) : page === "admin" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Library, { list, version: db.version, manage: admin, write, view, show }), /* @__PURE__ */ React.createElement("h3", null, "特别调配申请"), cases.map((c, i) => /* @__PURE__ */ React.createElement("p", { key: i }, c.pet.名字, " · ", (Array.isArray(c.pet.病史) ? c.pet.病史 : []).join("、"), " · ", c.pet.联系))) : page === "pick" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "pet" }, /* @__PURE__ */ React.createElement(Heart, { fill: "orange" }), /* @__PURE__ */ React.createElement("b", null, p.名字, " · ", p.阶段, " · ", p.体重, " kg"), /* @__PURE__ */ React.createElement("button", { onClick: () => go("profile") }, "编辑档案")), sick ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "需兽医评估"), /* @__PURE__ */ React.createElement("p", null, "因有", p.病史.join("、"), "史，已暂停普通配比。请先咨询兽医，登录后可向应用管理员提交特别调配申请。"), u && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
    "input",
    {
      placeholder: "联系邮箱或电话",
      value: p.联系,
      onChange: (e) => update("联系", e.target.value)
    }
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      disabled: !p.联系.trim(),
      onClick: () => run(async () => {
        await persist("help");
        alert("档案和联系方式已提交给管理员");
      })
    },
    "提交档案与联系方式"
  ))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "自选食材"), !ready && /* @__PURE__ */ React.createElement("div", { role: "status" }, "正在同步食材库…"), /* @__PURE__ */ React.createElement("nav", null, [...labels, "忌口"].map((n, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i,
      className: tab === i ? "on" : "",
      onClick: () => T(i)
    },
    n
  ))), /* @__PURE__ */ React.createElement("article", { key: tab }, /* @__PURE__ */ React.createElement("h3", { "aria-live": "polite" }, tab === 5 ? "忌口 · 已选 " + p.避免.filter((i) => !off.includes(i)).length : labels[tab] + " · 已选 " + picked[tab].length + "/" + caps[tab]), /* @__PURE__ */ React.createElement("div", { className: "options" }, (groups[tab] || names.map((_, i) => i)).filter((i) => !off.includes(i)).map((i) => {
    const avoid = tab === 5, yes = (avoid ? p.避免 : picked[tab]).includes(i);
    const full = !avoid && caps[tab] > 1 && picked[tab].length >= caps[tab];
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: i,
        "aria-pressed": yes,
        disabled: !avoid && (banned.includes(i) || !yes && full),
        className: yes ? "on" : "",
        onClick: () => toggle(i, tab)
      },
      /* @__PURE__ */ React.createElement(Check, { size: 16, style: { visibility: yes ? "visible" : "hidden" } }),
      names[i]
    );
  }))), list.some((x) => x.g === 6 && !x.deleted && !x.off) && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "补充剂参考库 · 展开查看"), list.map((x, i) => x.g === 6 && !x.deleted && !x.off && !banned.includes(i) && /* @__PURE__ */ React.createElement("button", { key: i, onClick: () => show(i) }, x.name))), picked.map((g, i) => /* @__PURE__ */ React.createElement("div", { className: "line", key: i, onClick: () => {
    T(i);
    document.querySelector("nav")?.scrollIntoView({ block: "start" });
  } }, labels[i], /* @__PURE__ */ React.createElement("span", null, g.map((x) => names[x]).join("、") || "请选择", " ›"))), seeds.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h3", null, "籽仁 · 已选 ", active[5].length, "/3"), seeds.map((i) => /* @__PURE__ */ React.createElement("button", { key: i, "aria-pressed": active[5].includes(i), disabled: active[5].length >= 3 && !active[5].includes(i), className: active[5].includes(i) ? "on" : "", onClick: () => toggle(i, 7) }, names[i]))), /* @__PURE__ */ React.createElement("h3", null, "额外油脂 · 已选 ", oilId === -1 ? 0 : 1, "/1"), /* @__PURE__ */ React.createElement("button", { className: oilId === -1 ? "on" : "", onClick: () => update("油脂", -1) }, "不添加"), oils.map((i) => /* @__PURE__ */ React.createElement("button", { key: i, className: oilId === i ? "on" : "", onClick: () => update("油脂", i) }, names[i])), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "cta",
      disabled: busy || !ready || picked.some((g) => !g.length),
      onClick: () => run(() => calculate(confirmed))
    },
    confirmed ? "按上次确认智能调配" : "食材优先试算",
    " ",
    /* @__PURE__ */ React.createElement(ChevronRight, null)
  ), confirmed && /* @__PURE__ */ React.createElement("button", { onClick: () => run(() => calculate(false)) }, "仅试算自选食材")), manageButton) : !ready || res.version !== JSON.stringify(db.version) ? /* @__PURE__ */ React.createElement("p", null, "食材库发生变化，请返回重新试算。") : /* @__PURE__ */ React.createElement(
    Result,
    {
      res,
      name: p.名字,
      stage: res.stage,
      energy: Math.round(res.energy),
      busy,
      yes: () => run(() => calculate(true)),
      no: () => R({ ...res, decision: "no" }),
      back: () => go("pick")
    }
  ), !busy && page === "pick" && /* @__PURE__ */ React.createElement(Library, { list, view, show }));
}
export {
  App as default
};
