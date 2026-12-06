// Airlock - demo page: "start again" clears the demo's data (kept in this
// browser's localStorage by docs/demo-shim.js) and reloads the popup.
document.getElementById('demoReset').addEventListener('click', () => {
  try { localStorage.removeItem('airlock_demo'); } catch (e) {}
  document.getElementById('demoFrame').contentWindow.location.reload();
});
