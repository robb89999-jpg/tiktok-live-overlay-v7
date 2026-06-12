const STORE_NAME = "girls-vs-boys-v7-balance";
const DATA_KEY = "webhook-state";

const defaultData = {
  nextCommandId: 1,
  latestState: null,
  commands: []
};

const commandMap = {
  "girls:standard": "girlsSmallPush",
  "girls:super": "girlsBigPush",
  "girls:comment": "girlsCommentPush",
  "boys:standard": "boysSmallPush",
  "boys:super": "boysBigPush",
  "boys:comment": "boysCommentPush"
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  };
}

function getCommand(team, type) {
  return commandMap[`${team}:${type}`] || "";
}

async function readData() {
  const store = getBlobStore();

  if (store) {
    const data = await store.get(DATA_KEY, { type: "json" });
    return Object.assign({}, defaultData, data || {});
  }

  globalThis.__girlsVsBoysWebhookData = globalThis.__girlsVsBoysWebhookData || Object.assign({}, defaultData);
  return globalThis.__girlsVsBoysWebhookData;
}

async function writeData(data) {
  const store = getBlobStore();

  if (store) {
    await store.setJSON(DATA_KEY, data);
    return;
  }

  globalThis.__girlsVsBoysWebhookData = data;
}

function getBlobStore() {
  try {
    const netlifyBlobs = require("@netlify/blobs");
    return netlifyBlobs.getStore(STORE_NAME);
  } catch (error) {
    return null;
  }
}

module.exports = {
  commandMap,
  defaultData,
  getCommand,
  json,
  readData,
  writeData
};
