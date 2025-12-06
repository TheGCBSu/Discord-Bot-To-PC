require("dotenv").config();
const { Client, GatewayIntentBits, Partials } = require("discord.js");
const botFunctions = require("./botfunctions");
const utils = require("./utils");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages, // required to receive DMs
  ],
  partials: [Partials.Channel], // required to receive DM channels
});

client.on("ready", () => {
  console.log(`Bot logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  // DM handling
  if (message.channel.isDMBased()) {
    console.log("Received a DM:", message.content);

    if (!utils.isUserRegistered(message.author.id)) {
      return message.author.send(
        "❌ You must register first using `gc register` in a GC channel."
      );
    }

    const content = message.content.trim();

    // Special DM command: clear all allowed channels
    if (content.toLowerCase() === "clearch") {
      utils.clearAllowedChannels(); // make sure you implement this in utils
      return message.author.send("✅ All allowed channels have been cleared.");
    }

    if (content && content.trim() !== "") {
      // Broadcast message to all allowed channels
      const allowedChannels = utils.getAllowedChannels();
      for (const channelId of allowedChannels) {
        try {
          const channel = await client.channels.fetch(channelId);
          await channel.send(`${content}`);
        } catch (err) {
          console.error(`Failed to send message to channel ${channelId}:`, err);
        }
      }
    }
    return;
  }

  // Normal server messages
  const reply = await botFunctions.handleMessage(message);
  if (reply) {
    message.channel.send(reply);
  }
});

client.login(process.env.DISCORD_TOKEN);
