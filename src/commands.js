import { ApplicationCommandOptionType } from 'discord.js';

export const commands = [
  {
    name: 'ping',
    description: 'Check bot latency',
  },
  {
    name: 'help',
    description: 'List available commands',
  },
  {
    name: 'echo',
    description: 'Repeat a message',
    options: [
      {
        name: 'message',
        description: 'The message to repeat',
        type: ApplicationCommandOptionType.String,
        required: true,
      },
    ],
  },
  {
    name: 'userinfo',
    description: 'Show information about a user',
    options: [
      {
        name: 'user',
        description: 'The user to inspect',
        type: ApplicationCommandOptionType.User,
        required: false,
      },
    ],
  },
  {
    name: 'serverinfo',
    description: 'Show information about this server',
  },
];
