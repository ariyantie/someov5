const fs = require("fs");
const path = require("path");

require("./system/loadEnv")();

// Pakai token GitHub dari .env, bukan hardcode di access.js
const accessFile = path.resolve(__dirname, "system/access.js");
const Module = require("module");
const moduleLoad = Module._load;
Module._load = function (request, parent, isMain) {
  const exported = moduleLoad(request, parent, isMain);
  try {
    const resolved = Module._resolveFilename(request, parent);
    if (resolved === accessFile && exported?.GITHUB) {
      const ghToken = process.env.GITHUB_TOKEN || process.env.token;
      if (ghToken) exported.GITHUB.token = ghToken;
    }
  } catch (_) {}
  return exported;
};

global.owner = process.env.BOT_OWNER || "7239983872";
global.namaOwner = process.env.OWNER_NAME || "Bang Abay";
global.prefix = "."; // jangan di ubah
global.botName = process.env.BOT_NAME || "someone";
global.pairingNumber = process.env.BOT_PAIRING_NUMBER || global.owner;

// Token Telegram dari .env (jangan tulis langsung di file ini)
global.telegramBotToken =
  process.env.TELEGRAM_BOT_TOKEN || process.env.telegram_bot_token || "";

global.enableOwnerDebug = false;

// Runtime cache untuk metadata grup agar tidak error saat dipakai index.js/message.js
global.groupMetadataCache = global.groupMetadataCache || new Map();

global.mess = {
  owner: "Fitur ini hanya bisa digunakan oleh *Owner Bot*.",
  premium: "Fitur ini hanya bisa digunakan oleh *User Premium*.",
  group: "Fitur ini hanya dapat digunakan di dalam grup.",
  private: "Fitur ini hanya dapat digunakan di private chat.",
  admin: "Fitur ini hanya bisa digunakan oleh admin grup.",
  botadmin: "Fitur ini hanya dapat digunakan jika bot adalah admin grup.",
};

let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  delete require.cache[file];
  require(file);
});
