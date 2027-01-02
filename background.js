const FITTING_ROOM_URL = "https://robloxscripter23.github.io/try-on-extension/";

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: FITTING_ROOM_URL });
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "polli-try-on-image",
    title: "Try on with Polli Try-On",
    contexts: ["image"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== "polli-try-on-image" || !info.srcUrl) return;
  const target = `${FITTING_ROOM_URL}?item=${encodeURIComponent(info.srcUrl)}`;
  chrome.tabs.create({ url: target });
});
