const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Delete messages from the channel')
    .addIntegerOption(option => 
      option.setName('amount').setDescription('Number of messages to delete').setRequired(true).setMinValue(1).setMaxValue(100)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  execute: async (interaction) => {
    const amount = interaction.options.getInteger('amount');

    try {
      const deleted = await interaction.channel.bulkDelete(amount, true);
      const embed = new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Messages Purged')
        .setDescription(`Deleted ${deleted.size} messages.`)
        .setTimestamp();

      await interaction.reply({ embeds: [embed], ephemeral: true });
    } catch (error) {
      console.error('Purge error:', error);
      await interaction.reply({ content: '❌ Error deleting messages!', ephemeral: true });
    }
  },
};