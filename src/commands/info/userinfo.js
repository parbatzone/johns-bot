const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Get information about a user')
    .addUserOption(option => 
      option.setName('user').setDescription('User to get info about').setRequired(false)
    ),
  execute: async (interaction) => {
    const user = interaction.options.getUser('user') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    const embed = new EmbedBuilder()
      .setColor('#7289DA')
      .setTitle(`${user.username}'s Profile`)
      .setThumbnail(user.displayAvatarURL({ dynamic: true, size: 1024 }))
      .addFields(
        { name: 'User ID', value: user.id, inline: true },
        { name: 'Created At', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:f>`, inline: true },
        { name: 'Status', value: user.bot ? '🤖 Bot' : '👤 User', inline: true }
      );

    if (member) {
      embed.addFields(
        { name: 'Joined At', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:f>`, inline: true },
        { name: 'Roles', value: member.roles.cache.map(r => r.toString()).join(', ') || 'None', inline: false }
      );
    }

    await interaction.reply({ embeds: [embed] });
  },
};