const endpoint = "https://orange-paw-api.leechen317.workers.dev";
const sessionKey = "orange.pages.cf.v1";
async function request(path, body) {
  const headers = {};
  if (body !== void 0) headers["Content-Type"] = "application/json";
  if (path === "/api/account" || path === "/api/cases" || path === "/api/catalog" && body) {
    const token = body?.token || localStorage.getItem(sessionKey);
    if (token) headers.Authorization = "Bearer " + token;
  }
  const response = await fetch(endpoint + path, {
    method: body === void 0 ? "GET" : "POST",
    credentials: "omit",
    cache: "no-store",
    redirect: "error",
    headers,
    ...body === void 0 ? {} : { body: JSON.stringify({ ...body, token: void 0 }) }
  });
  if (!response.ok) throw Error("HTTP " + response.status);
  return { data: await response.json() };
}
const api = { get: (path) => request(path), post: request };
async function importAccount(oldName, oldPassword, name, password) {
  const legacy = async (path, data) => fetch("https://api-v2.appdeploy.ai/app/app-yu3lp0/api/" + path, { method: "POST", credentials: "omit", redirect: "error", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then((r) => r.json());
  const old = await legacy("enter", { name: oldName, password: oldPassword, mode: "login" });
  if (!old.token) return { data: { problem: old.problem || "旧站登录失败" } };
  try {
    return await request("/api/enter", { name, password, mode: "import", legacyToken: old.token });
  } finally {
    await legacy("account", { token: old.token, action: "logout" }).catch(() => {
    });
  }
}
export {
  api,
  importAccount,
  sessionKey
};
