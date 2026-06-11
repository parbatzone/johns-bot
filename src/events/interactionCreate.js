const { InteractionType } = require('discord.js');

module.exports = {
  name: 'interactionCreate',
  execute: async (interaction, client) => {
    // Slash command handling
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);

      if (!command) {
        await interaction.reply({ content: '❌ Command not found!', ephemeral: true });
        return;
      }

      try {
        await command.execute(interaction, client);
      } catch (error) {
        console.error('Command error:', error);
        await interaction.reply({
          content: '❌ There was an error executing this command!',
          ephemeral: true,
        });
      }
    }

    // Button handling
    if (interaction.isButton()) {
      const buttonId = interaction.customId;

      try {
        if (buttonId.startsWith('role_')) {
          const roleId = buttonId.split('_')[1];
          const role = interaction.guild.roles.cache.get(roleId);

          if (!role) {
            await interaction.reply({ content: '❌ Role not found!', ephemeral: true });
            return;
          }

          if (interaction.member.roles.cache.has(roleId)) {
            await interaction.member.roles.remove(role);
            await interaction.reply({
              content: `✅ Removed ${role.name} role!`,
              ephemeral: true,
            });
          } else {
            await interaction.member.roles.add(role);
            await interaction.reply({
              content: `✅ Added ${role.name} role!`,
              ephemeral: true,
            });
          }
        }
      } catch (error) {
        console.error('Button error:', error);
        await interaction.reply({
          content: '❌ There was an error processing this button!',
          ephemeral: true,
        });
      }
    }

    // Select menu handling
    if (interaction.isStringSelectMenu()) {
      const selectId = interaction.values[0];

      try {
        if (selectId.startsWith('status_')) {
          const status = selectId.split('_')[1];
          await interaction.reply({
            content: `✅ Status updated to: ${status}`,
            ephemeral: true,
          });
        }
      } catch (error) {
        console.error('Select menu error:', error);
        await interaction.reply({
          content: '❌ There was an error processing this selection!',
          ephemeral: true,
        });
      }
    }

    // Modal handling
    if (interaction.isModalSubmit()) {
      try {
        const modalId = interaction.customId;

        if (modalId === 'commission_modal') {
          const title = interaction.fields.getTextInputValue('commission_title');
          const description = interaction.fields.getTextInputValue('commission_description');
          const budget = interaction.fields.getTextInputValue('commission_budget');

          await interaction.reply({
            content: `✅ Commission created!\n**Title:** ${title}\n**Budget:** ${budget}`,
            ephemeral: true,
          });
        }
      } catch (error) {
        console.error('Modal error:', error);
        await interaction.reply({
          content: '❌ There was an error processing this form!',
          ephemeral: true,
        });
      }
    }
  },
};