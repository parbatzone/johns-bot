# John's Commission Bot 🎨

A feature-rich Discord bot designed for managing commissions in John's Commission server.

## Features ✨

- **Commission Management**: Create, track, and manage commissions
- **User Profiles**: Store commission history and preferences
- **Admin Dashboard**: Comprehensive admin commands for customization
- **Moderation Tools**: Kick, ban, warn, and mute members
- **Fun Commands**: Entertaining games and utilities
- **Status Updates**: Real-time commission status notifications
- **Role Management**: Automatic role assignment and management
- **Slash Commands**: Modern Discord slash commands
- **Interactive Components**: Buttons, select menus, and modals

## Prerequisites 📋

- **Node.js** v18.0.0 or higher
- **npm** or **yarn**
- **Discord Bot Token** (create at [Discord Developer Portal](https://discord.com/developers/applications))
- **Discord Server** to test the bot

## Installation 🚀

### 1. Clone the Repository

```bash
git clone https://github.com/parbatzone/johns-bot.git
cd johns-bot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` with your Discord bot credentials:

```env
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
OWNER_ID=your_discord_user_id_here
NODE_ENV=development
```

### 4. Deploy Slash Commands

```bash
npm run deploy
```

This registers all slash commands with Discord.

### 5. Start the Bot

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## Configuration 🔧

### Config File

Customize the bot behavior by editing `src/data/config.json`:

```json
{
  "prefix": "!",
  "color": "#7289DA",
  "currency": "$",
  "timezone": "UTC",
  "language": "en",
  "moderation": {
    "enabled": true,
    "autoMod": true,
    "spamThreshold": 5
  },
  "commissions": {
    "enabled": true,
    "requireApproval": true,
    "maxActive": 10
  }
}
```

### Admin Commands

Use these commands (Owner/Admin only) to customize the bot:

```
/config set <option> <value>  - Change bot configuration
/config view                   - View current configuration
/roles set-artist <role>       - Set artist role
/roles set-commissioner <role> - Set commissioner role
/rules set <rules>             - Set server rules
/welcome set <message>         - Set welcome message
```

## Project Structure 📁

```
johns-bot/
├── src/
│   ├── index.js              # Main bot file
│   ├── deploy-commands.js    # Command deployment script
│   ├── commands/             # Slash commands
│   │   ├── admin/            # Admin-only commands
│   │   ├── commission/       # Commission management
│   │   ├── moderation/       # Moderation commands
│   │   ├── fun/              # Fun/utility commands
│   │   └── info/             # Info commands
│   ├── events/               # Discord event handlers
│   ├── utils/                # Utility functions
│   ├── data/                 # JSON data storage
│   │   ├── config.json       # Bot configuration
│   │   ├── commissions.json  # Commission records
│   │   └── users.json        # User profiles
│   └── embeds/               # Embed templates
├── .env.example              # Environment template
├── .gitignore                # Git ignore file
├── package.json              # Dependencies
└── README.md                 # This file
```

## Available Commands 📝

### Admin Commands
- `/config` - Manage bot configuration
- `/roles` - Set server roles
- `/rules` - Set server rules
- `/welcome` - Set welcome message
- `/prefix` - Change command prefix

### Commission Commands
- `/commission create` - Create new commission
- `/commission view` - View commission details
- `/commission list` - List all commissions
- `/commission update` - Update commission status
- `/commission delete` - Delete a commission

### Moderation Commands
- `/kick <user>` - Kick a user
- `/ban <user>` - Ban a user
- `/warn <user>` - Warn a user
- `/mute <user> <duration>` - Mute a user
- `/purge <number>` - Delete messages

### Fun Commands
- `/ping` - Check bot latency
- `/userinfo` - Get user information
- `/serverinfo` - Get server information
- `/avatar <user>` - Get user avatar

## API Integration 🔌

The bot supports integration with external services:

- **Discord API**: For all Discord interactions
- **Image Processing**: Using Sharp for avatar manipulation
- **HTTP Requests**: Using Axios for external API calls

## Data Storage 💾

The bot uses JSON files for data storage (no database required):

- `commissions.json` - Commission records
- `users.json` - User profiles and preferences
- `config.json` - Bot configuration
- `warnings.json` - User warnings and infractions

## Environment Setup 🌍

### Getting Your Discord Bot Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application"
3. Go to "Bot" tab → Click "Add Bot"
4. Under TOKEN, click "Copy" → Paste in `.env`
5. Enable these Intents under "Privileged Gateway Intents":
   - Message Content Intent
   - Server Members Intent
   - Guild Presences Intent

### Getting Your IDs

**Client ID**: In Developer Portal → General Information → Application ID

**Guild ID**: Enable Developer Mode in Discord → Right-click server → Copy Server ID

**Owner ID**: Right-click your username → Copy User ID

## Troubleshooting 🔍

### Bot won't start
- Check `.env` file has correct tokens
- Ensure Node.js version is 18+
- Run `npm install` again

### Commands not showing up
- Run `npm run deploy` to register commands
- Make sure bot has "applications.commands" scope
- Check Client ID and Guild ID in `.env`

### Permission denied errors
- Ensure bot has proper roles and permissions
- Check Discord server permissions settings
- Verify bot role is above moderation targets

## Contributing 🤝

To add new commands:

1. Create file in `src/commands/<category>/`
2. Follow command structure template
3. Export the command object
4. Command auto-loads on startup

## Support 💬

For issues or feature requests, please open an issue on GitHub.

## License 📄

ISC License - Feel free to use and modify!

---

**Made with ❤️ for John's Commission Server**