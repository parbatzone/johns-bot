const { Client, Collection, GatewayIntentBits, ChannelType } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildModeration,
  ],
});

// Collections
client.commands = new Collection();
client.commandArray = [];

// Load commands
(async () => {
  const commandsPath = path.join(__dirname, 'commands');
  const commandCategories = await fs.readdir(commandsPath);

  for (const category of commandCategories) {
    const categoryPath = path.join(commandsPath, category);
    const commandFiles = (await fs.readdir(categoryPath)).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
      const filePath = path.join(categoryPath, file);
      const command = require(filePath);

      if (command.data && command.execute) {
        client.commands.set(command.data.name, command);
        client.commandArray.push(command.data.toJSON());
      }
    }
  }
})();

// Load events
(async () => {
  const eventsPath = path.join(__dirname, 'events');
  const eventFiles = (await fs.readdir(eventsPath)).filter(file => file.endsWith('.js'));

  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const event = require(filePath);

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
  }
})();

// Login
client.login(process.env.DISCORD_TOKEN);