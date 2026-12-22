import { refreshSessionAction } from "@/app/login/authActions";

// The access token lives in memory only
let accessToken = null;
let pending = null;
let expiredListener = null;

export const getAccessToken = () => accessToken;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const onSessionExpired = (listener) => {
  expiredListener = listener;
};

async function runRefresh() {
  const result = await refreshSessionAction();
  if (result.success) {
    accessToken = result.accessToken;
  } else if (result.expired) {
    accessToken = null;
    expiredListener?.();
  }
  return result.success ? accessToken : null;
}

// A refresh token works only once, in this tab and across tabs
export function refreshAccessToken() {
  if (!pending) {
    const locks = typeof navigator !== "undefined" ? navigator.locks : null;
    const task = locks
      ? locks.request("wcc-refresh", runRefresh)
      : runRefresh();
    pending = task.finally(() => {
      pending = null;
    });
  }
  return pending;
}