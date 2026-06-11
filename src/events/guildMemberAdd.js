const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'guildMemberAdd',
  execute: async (member) => {
    try {
      const welcomeEmbed = new EmbedBuilder()
        .setColor('#7289DA')
        .setTitle(`Welcome ${member.user.username}! 👋`)
        .setDescription(`Welcome to ${member.guild.name}!\n\nPlease read the rules and introduce yourself.`)
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
        .setTimestamp();

      const welcomeChannel = member.guild.channels.cache.find(
        channel => channel.name === 'welcome' || channel.name === 'introductions'
      );

      if (welcomeChannel && welcomeChannel.isSendable()) {
        await welcomeChannel.send({ embeds: [welcomeEmbed] });
      }

      // Send DM to new member
      const dmEmbed = new EmbedBuilder()
        .setColor('#7289DA')
        .setTitle(`Welcome to ${member.guild.name}! 🎨`)
        .setDescription(
          `We're excited to have you!\n\n` +
          `**Server Rules:**\n` +
          `• Be respectful\n` +
          `• No spam\n` +
          `• Follow Discord ToS\n\n` +
          `Use the available commands to get started!`
        )
        .setTimestamp();

      await member.send({ embeds: [dmEmbed] });
    } catch (error) {
      console.error('Welcome message error:', error);
    }
  },
};