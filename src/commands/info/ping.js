const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check bot latency'),
  execute: async (interaction) => {
    const embed = new EmbedBuilder()
      .setColor('#7289DA')
      .setTitle('🏓 Pong!')
      .addFields(
        { name: 'Bot Latency', value: `${interaction.client.ws.ping}ms`, inline: true },
        { name: 'API Latency', value: `${Date.now() - interaction.createdTimestamp}ms`, inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};