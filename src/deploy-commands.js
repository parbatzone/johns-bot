const { REST, Routes } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const commandArray = [];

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
        commandArray.push(command.data.toJSON());
      }
    }
  }

  const rest = new REST().setToken(process.env.DISCORD_TOKEN);

  try {
    console.log(`🔄 Deploying ${commandArray.length} commands...`);

    const data = process.env.GUILD_ID
      ? await rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID), {
          body: commandArray,
        })
      : await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), {
          body: commandArray,
        });

    console.log(`✅ Successfully deployed ${data.length} commands!`);
  } catch (error) {
    console.error('❌ Error deploying commands:', error);
    process.exit(1);
  }
})();