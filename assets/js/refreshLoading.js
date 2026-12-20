// When you Refresh the Landing Page Automatically Goes to Loading Screen
window.addEventListener("pageshow", () => {
  if (performance.getEntriesByType("navigation")[0].type === "reload") {
    window.location.replace("../../index.html");
  }
});