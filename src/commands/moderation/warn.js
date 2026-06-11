const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a user')
    .addUserOption(option => 
      option.setName('user').setDescription('User to warn').setRequired(true)
    )
    .addStringOption(option => 
      option.setName('reason').setDescription('Reason for warning').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  execute: async (interaction) => {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason');
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (!member) {
      await interaction.reply({ content: '❌ User not found!', ephemeral: true });
      return;
    }

    try {
      const embed = new EmbedBuilder()
        .setColor('#FFA500')
        .setTitle('⚠️ User Warned')
        .addFields(
          { name: 'User', value: user.tag, inline: true },
          { name: 'Reason', value: reason, inline: true }
        )
        .setTimestamp();

      // Send DM to user
      await user.send({ embeds: [embed] }).catch(() => null);
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Warn error:', error);
      await interaction.reply({ content: '❌ Error warning user!', ephemeral: true });
    }
  },
};