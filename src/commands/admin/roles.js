const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roles')
    .setDescription('Manage server roles')
    .addSubcommand(subcommand =>
      subcommand
        .setName('set-artist')
        .setDescription('Set the artist role')
        .addRoleOption(option =>
          option.setName('role').setDescription('Role to set as artist').setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('set-commissioner')
        .setDescription('Set the commissioner role')
        .addRoleOption(option =>
          option.setName('role').setDescription('Role to set as commissioner').setRequired(true)
        )
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  execute: async (interaction) => {
    const role = interaction.options.getRole('role');
    const subcommand = interaction.options.getSubcommand();

    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Role Updated')
      .addFields(
        { name: 'Role Type', value: subcommand.replace('-', ' ').toUpperCase(), inline: true },
        { name: 'Role', value: role.toString(), inline: true }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};