const { getCommand, json, readData, writeData } = require("./shared");

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") return json(200, { success: true, ok: true });

  const params = event.queryStringParameters || {};
  const team = String(params.team || "").toLowerCase();
  const type = String(params.type || "").toLowerCase();
  const command = getCommand(team, type);

  if (!command) {
    return json(400, {
      success: false,
      ok: false,
      error: "Invalid webhook. Use team=girls|boys and type=standard|super|comment."
    });
  }

  let data;

  try {
    data = await readData();
  } catch (error) {
    data = {
      nextCommandId: 1,
      latestState: null,
      commands: []
    };
  }

  const action = {
    id: data.nextCommandId,
    command,
    team,
    type,
    createdAt: new Date().toISOString()
  };

  data.nextCommandId += 1;
  data.commands = (data.commands || []).concat(action).slice(-250);

  try {
    await writeData(data);
  } catch (error) {
    return json(500, {
      success: false,
      ok: false,
      error: "Webhook received, but command storage failed.",
      details: error.message
    });
  }

  return json(200, {
    success: true,
    ok: true,
    received: action,
    latestCommandId: action.id
  });
};
