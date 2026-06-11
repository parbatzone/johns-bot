const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Mute a user')
    .addUserOption(option => 
      option.setName('user').setDescription('User to mute').setRequired(true)
    )
    .addStringOption(option => 
      option.setName('duration').setDescription('Duration (e.g., 10m, 1h, 1d)').setRequired(true)
    )
    .addStringOption(option => 
      option.setName('reason').setDescription('Reason for mute').setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  execute: async (interaction) => {
    const user = interaction.options.getUser('user');
    const durationStr = interaction.options.getString('duration');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (!member) {
      await interaction.reply({ content: '❌ User not found!', ephemeral: true });
      return;
    }

    // Parse duration
    const durationMs = parseDuration(durationStr);
    if (!durationMs) {
      await interaction.reply({ content: '❌ Invalid duration format! Use: 10m, 1h, 1d', ephemeral: true });
      return;
    }

    try {
      await member.timeout(durationMs, reason);
      const embed = new EmbedBuilder()
        .setColor('#FFA500')
        .setTitle('🔇 User Muted')
        .addFields(
          { name: 'User', value: user.tag, inline: true },
          { name: 'Duration', value: durationStr, inline: true },
          { name: 'Reason', value: reason, inline: false }
        )
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('Mute error:', error);
      await interaction.reply({ content: '❌ Error muting user!', ephemeral: true });
    }
  },
};

function parseDuration(str) {
  const units = { m: 60000, h: 3600000, d: 86400000 };
  const match = str.match(/(\d+)([mhd])/);
  return match ? parseInt(match[1]) * units[match[2]] : null;
}