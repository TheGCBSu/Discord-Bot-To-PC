const fs = require("fs");
const channelsPath = "./channels.json";
const usersPath = "./users.json";
const keymapPath = "./keymap.json";
// ---------------- Channel functions ----------------
function getAllowedChannels() {
  const data = fs.readFileSync(channelsPath, "utf8");
  const json = JSON.parse(data);
  return json.allowedChannels || [];
}

function addAllowedChannel(channelId) {
  const channels = getAllowedChannels();
  if (!channels.includes(channelId)) {
    channels.push(channelId);
    fs.writeFileSync(
      channelsPath,
      JSON.stringify({ allowedChannels: channels }, null, 2)
    );
  }
}
function clearAllowedChannels() {
  fs.writeFileSync(
    channelsPath,
    JSON.stringify({ allowedChannels: [] }, null, 2)
  );
}

function channelAllowed(channelId) {
  return getAllowedChannels().includes(channelId);
}

// ---------------- User functions ----------------
function getRegisteredUsers() {
  const data = fs.readFileSync(usersPath, "utf8");
  const json = JSON.parse(data);
  return json.registeredUsers || [];
}

function addRegisteredUser(userId) {
  const users = getRegisteredUsers();
  if (!users.includes(userId)) {
    users.push(userId);
    fs.writeFileSync(
      usersPath,
      JSON.stringify({ registeredUsers: users }, null, 2)
    );
  }
}

function isUserRegistered(userId) {
  return getRegisteredUsers().includes(userId);
}

function getKeyMap() {
  try {
    const data = fs.readFileSync(keymapPath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Failed to read keymap.json:", err);
    return {};
  }
}
module.exports = {
  getAllowedChannels,
  addAllowedChannel,
  channelAllowed,
  clearAllowedChannels,
  getRegisteredUsers,
  addRegisteredUser, // ✅ make sure this is included
  isUserRegistered,
  getKeyMap,
};
