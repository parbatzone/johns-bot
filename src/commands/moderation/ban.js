const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a user from the server')
    .addUserOption(option => 
      option.setName('user').setDescription('User to ban').setRequired(true)
    )
    .addStringOption(option => 
      option.setName('reason').setDescription('Reason for ban').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  execute: async (interaction) => {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (member && !member.bannable) {
      await interaction.reply({ content: '❌ I cannot ban this user!', ephemeral: true });
      return;
    }

    try {
      await interaction.guild.bans.create(user, { reason });
      const embed = new EmbedBuilder()
        .setColor('#FF0000')
        .setTitle('✅ User Banned')
        .addFields(
          { name: 'User', value: user.tag, inline: true },
          { name: 'Reason', value: reason, inline: true }
        )
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Ban error:', error);
      await interaction.reply({ content: '❌ Error banning user!', ephemeral: true });
    }
  },
};