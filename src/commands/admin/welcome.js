const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('welcome')
    .setDescription('Set welcome message')
    .addStringOption(option =>
      option.setName('message').setDescription('Welcome message').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  execute: async (interaction) => {
    const message = interaction.options.getString('message');

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Welcome Message Updated')
      .setDescription(message)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};