# Cheeky

A general-purpose Discord helper bot built with Node.js and Discord.js.

## Features

- `/ping` — check bot latency
- `/help` — list available commands
- `/echo` — repeat a message
- `/userinfo` — show Discord user information
- `/serverinfo` — show server information

## Setup

1. Create a Discord application and bot in the
   [Discord Developer Portal](https://discord.com/developers/applications).
2. Enable the bot and copy its token.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and fill in:

   ```text
   DISCORD_TOKEN=your-bot-token
   CLIENT_ID=your-application-id
   GUILD_ID=your-test-server-id
   ```

   `GUILD_ID` is optional. If omitted, commands are registered globally.

5. Invite the bot to a server with the `bot` and `applications.commands`
   scopes.
6. Register commands and start the bot:

   ```bash
   npm run deploy
   npm start
   ```
