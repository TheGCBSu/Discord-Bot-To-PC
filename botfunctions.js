const utils = require("./utils");
const { keyboard, Key, setKeyboardDelay } = require("@nut-tree-fork/nut-js");

const gcCommands = {
  dice: (message) => {
    const roll = Math.floor(Math.random() * 6) + 1;
    return `🎲 You rolled a ${roll}!`;
  },
  gamech: (message) => {
    utils.addAllowedChannel(message.channel.id);
    return "✅ This channel is now registered for GC commands!";
  },
};

const keyMap = utils.getKeyMap();

// Set a tiny delay between key taps
keyboard.config.autoDelayMs = 50;

async function handleMessage(message) {
  const content = message.content.trim().toLowerCase();

  // Allowed channel commands
  if (utils.channelAllowed(message.channel.id)) {
    const words = content.split(" ");

    for (const word of words) {
      const trimmedWord = word.trim().toLowerCase(); // normalize case and remove extra spaces

      // Only press if the word matches exactly one key in the keyMap
      if (keyMap[trimmedWord] && words.length === 1) {
        const key = Key[keyMap[trimmedWord].toUpperCase()];
        if (key) {
          await keyboard.pressKey(key);
          await keyboard.releaseKey(key);
        }
      }
    }

    // No response needed for key presses
    if (content === "!ping") {
      return "Pong!";
    }
  } else {
    // Non-allowed channels can still use GC commands
    if (content.startsWith("gc ")) {
      const command = content.split(" ")[1];

      if (!command || command === "help") {
        const list = Object.keys(gcCommands).join(", ");
        return `📜 Available GC commands: ${list}`;
      }
      if (gcCommands[command]) {
        return gcCommands[command](message);
      } else {
        return `❌ Unknown GC command: \`${command}\`. Type \`gc help\` to see available commands.`;
      }
    }
  }

  return null;
}

module.exports = { handleMessage };
