const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a user from the server')
    .addUserOption(option => 
      option.setName('user').setDescription('User to kick').setRequired(true)
    )
    .addStringOption(option => 
      option.setName('reason').setDescription('Reason for kick').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  execute: async (interaction) => {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (!member) {
      await interaction.reply({ content: '❌ User not found or already left the server!', ephemeral: true });
      return;
    }

    if (!member.kickable) {
      await interaction.reply({ content: '❌ I cannot kick this user!', ephemeral: true });
      return;
    }

    try {
      await member.kick(reason);
      const embed = new EmbedBuilder()
        .setColor('#FF0000')
        .setTitle('✅ User Kicked')
        .addFields(
          { name: 'User', value: user.tag, inline: true },
          { name: 'Reason', value: reason, inline: true }
        )
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Kick error:', error);
      await interaction.reply({ content: '❌ Error kicking user!', ephemeral: true });
    }
  },
};