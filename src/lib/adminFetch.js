// fetch() for admin-only APIs: sends the admin login, and returns to the login page
// when that login is missing or has expired.
export async function adminFetch(url, options = {}) {
  const token = localStorage.getItem("adminToken");
  const res = await fetch(url, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    localStorage.removeItem("adminToken");
    window.location.assign("/admin/login");
  }
  return res;
}
