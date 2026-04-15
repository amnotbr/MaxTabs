const TAB_LIMIT = 4;
const WINDOW_LIMIT = 1;

async function enforceTabLimit() {
  // Get all tabs in the current window
  let tabs = await browser.tabs.query({ currentWindow: true });

  if (tabs.length > TAB_LIMIT) {
    let newestTab = tabs[tabs.length - 1];
    
    await browser.tabs.remove(newestTab.id);
    
    browser.notifications.create({
      "type": "list",
      "title": "LOCK IN CHUD",
      "message": "ITS TIME TO LOCK TF IN GNG"
    });
  }
}

async function enforceWindowLimit() {
  let windows = await browser.windows.getAll();
  let windowsArrLen = windows.length;

  if (windowsArrLen > WINDOW_LIMIT) {
    let newestWin = windows[windowsArrLen - 1];

    await browser.windows.remove(newestWin.id);

    browser.notifications.create({
      "type": "list",
      "title": "LOCK IN CHUD",
      "message": "ITS TIME TO LOCK TF IN GNG"
    });
  }

  console.log(windows);
}



browser.tabs.onCreated.addListener(enforceTabLimit);
browser.windows.onCreated.addListener(enforceWindowLimit);