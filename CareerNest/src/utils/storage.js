const KEY = "careernest_applications";
export function getApplications() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}
export function saveApplications(applications) {
  localStorage.setItem(KEY, JSON.stringify(applications));
}