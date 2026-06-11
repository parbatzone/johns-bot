const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('config')
    .setDescription('Configure bot settings')
    .addSubcommand(subcommand =>
      subcommand
        .setName('set')
        .setDescription('Set a configuration option')
        .addStringOption(option =>
          option.setName('option').setDescription('Option to set').setRequired(true)
        )
        .addStringOption(option =>
          option.setName('value').setDescription('Value to set').setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand.setName('view').setDescription('View current configuration')
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  execute: async (interaction) => {
    const configPath = path.join(__dirname, '../../data/config.json');

    try {
      let config = await readConfig(configPath);

      if (interaction.options.getSubcommand() === 'set') {
        const option = interaction.options.getString('option');
        const value = interaction.options.getString('value');

        config[option] = value;
        await fs.writeFile(configPath, JSON.stringify(config, null, 2));

        const embed = new EmbedBuilder()
          .setColor('#00FF00')
          .setTitle('✅ Configuration Updated')
          .addFields(
            { name: 'Option', value: option, inline: true },
            { name: 'Value', value: value, inline: true }
          )
          .setTimestamp();

        await interaction.reply({ embeds: [embed] });
      } else if (interaction.options.getSubcommand() === 'view') {
        const configText = Object.entries(config)
          .map(([key, value]) => `**${key}:** ${JSON.stringify(value)}`)
          .join('\n');

        const embed = new EmbedBuilder()
          .setColor('#7289DA')
          .setTitle('⚙️ Bot Configuration')
          .setDescription(configText || 'No configuration set')
          .setTimestamp();

        await interaction.reply({ embeds: [embed] });
      }
    } catch (error) {
      console.error('Config error:', error);
      await interaction.reply({ content: '❌ Error managing configuration!', ephemeral: true });
    }
  },
};

async function readConfig(configPath) {
  try {
    const data = await fs.readFile(configPath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return {
      prefix: '!',
      color: '#7289DA',
      currency: '$',
      timezone: 'UTC',
    };
  }
}