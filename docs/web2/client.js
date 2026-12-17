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
export {
  api,
  sessionKey
};
