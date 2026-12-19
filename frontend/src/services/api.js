const API_BASE_URL = "/backend-api";

const SESSION_KEY = "enterprise-rbac-session";
const SESSION_EVENT = "enterprise-rbac-session-change";
let sessionSnapshot;
let sessionLoaded = false;

export function getSession() {
  if (typeof window === "undefined") return null;
  if (sessionLoaded) return sessionSnapshot;

  try {
    const stored = window.localStorage.getItem(SESSION_KEY);
    sessionSnapshot = stored ? JSON.parse(stored) : null;
  } catch {
    sessionSnapshot = null;
  }

  sessionLoaded = true;
  return sessionSnapshot;
}

export function subscribeToSession(callback) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event) => {
    if (event.key !== SESSION_KEY) return;
    sessionLoaded = false;
    getSession();
    callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SESSION_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

export function saveSession(session) {
  if (typeof window !== "undefined") {
    sessionSnapshot = session;
    sessionLoaded = true;
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    window.dispatchEvent(new Event(SESSION_EVENT));
  }
}

export function clearSession() {
  if (typeof window !== "undefined") {
    sessionSnapshot = null;
    sessionLoaded = true;
    window.localStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new Event(SESSION_EVENT));
  }
}

export function getUploadUrl(path) {
  const cleanPath = String(path || "")
    .replace(/\\/g, "/")
    .replace(/^public\/uploads\//, "")
    .replace(/^\/+/, "");
  const encodedPath = cleanPath.split("/").map(encodeURIComponent).join("/");
  return `/backend-uploads/${encodedPath}`;
}

async function sendRequest(endpoint, options = {}, token) {
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...options.headers,
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  let result = null;
  const responseText = await response.text();
  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { message: responseText };
    }
  }

  return { response, result };
}

function getErrorMessage(result, status) {
  if (Array.isArray(result?.errors) && result.errors.length) {
    return result.errors.map((error) => error.msg || error.message).join(", ");
  }
  return result?.message || `Request failed (${status})`;
}

export async function apiRequest(endpoint, options = {}) {
  const session = getSession();
  let token = session?.token;
  let { response, result } = await sendRequest(endpoint, options, token);

  if (
    response.status === 401 &&
    session?.refreshToken &&
    endpoint !== "/auth/refresh-token"
  ) {
    const refresh = await sendRequest(
      "/auth/refresh-token",
      {
        method: "POST",
        body: JSON.stringify({ refreshToken: session.refreshToken }),
      },
      null
    );

    if (refresh.response.ok && refresh.result?.data?.token) {
      token = refresh.result.data.token;
      saveSession({ ...session, token });
      ({ response, result } = await sendRequest(endpoint, options, token));
    } else {
      clearSession();
    }
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(result, response.status));
  }

  return result;
}
