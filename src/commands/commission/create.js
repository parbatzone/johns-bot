const { SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('commission')
    .setDescription('Commission management commands')
    .addSubcommand(subcommand =>
      subcommand.setName('create').setDescription('Create a new commission')
    )
    .addSubcommand(subcommand =>
      subcommand.setName('list').setDescription('List all commissions')
    ),
  execute: async (interaction) => {
    if (interaction.options.getSubcommand() === 'create') {
      const modal = new ModalBuilder()
        .setCustomId('commission_modal')
        .setTitle('Create Commission');

      const titleInput = new TextInputBuilder()
        .setCustomId('commission_title')
        .setLabel('Commission Title')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const descriptionInput = new TextInputBuilder()
        .setCustomId('commission_description')
        .setLabel('Description')
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

      const budgetInput = new TextInputBuilder()
        .setCustomId('commission_budget')
        .setLabel('Budget')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const row1 = new ActionRowBuilder().addComponents(titleInput);
      const row2 = new ActionRowBuilder().addComponents(descriptionInput);
      const row3 = new ActionRowBuilder().addComponents(budgetInput);

      modal.addComponents(row1, row2, row3);
      await interaction.showModal(modal);
    } else if (interaction.options.getSubcommand() === 'list') {
      const embed = new EmbedBuilder()
        .setColor('#7289DA')
        .setTitle('📋 Active Commissions')
        .setDescription('No commissions yet. Create one with `/commission create`')
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });
    }
  },
};