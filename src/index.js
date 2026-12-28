import 'dotenv/config';
import {
  Client,
  Events,
  GatewayIntentBits,
  EmbedBuilder,
} from 'discord.js';

const token = process.env.DISCORD_TOKEN;

if (!token) {
  throw new Error('DISCORD_TOKEN is required');
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    switch (interaction.commandName) {
      case 'ping': {
        const sent = await interaction.deferReply({ withResponse: true });
        const roundTrip = sent.resource?.message?.createdTimestamp
          ? Date.now() - sent.resource.message.createdTimestamp
          : null;
        await interaction.editReply(
          `Pong!${roundTrip !== null ? ` Round-trip latency: ${roundTrip}ms.` : ''}`,
        );
        break;
      }

      case 'help': {
        const embed = new EmbedBuilder()
          .setTitle('Cheeky commands')
          .setDescription(
            [
              '`/ping` - Check bot latency',
              '`/help` - Show this command list',
              '`/echo message:<text>` - Repeat a message',
              '`/userinfo [user]` - Show user information',
              '`/serverinfo` - Show server information',
            ].join('\n'),
          )
          .setColor(0x5865F2);
        await interaction.reply({ embeds: [embed] });
        break;
      }

      case 'echo':
        await interaction.reply(interaction.options.getString('message', true));
        break;

      case 'userinfo': {
        const user = interaction.options.getUser('user') ?? interaction.user;
        const member = interaction.guild?.members.cache.get(user.id);
        const embed = new EmbedBuilder()
          .setTitle(user.tag)
          .setThumbnail(user.displayAvatarURL())
          .addFields(
            { name: 'User ID', value: user.id, inline: true },
            { name: 'Account created', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`, inline: true },
            { name: 'Joined server', value: member?.joinedAt ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>` : 'Not available', inline: true },
          )
          .setColor(0x5865F2);
        await interaction.reply({ embeds: [embed] });
        break;
      }

      case 'serverinfo': {
        if (!interaction.guild) {
          await interaction.reply('This command can only be used in a server.');
          break;
        }
        const { guild } = interaction;
        const embed = new EmbedBuilder()
          .setTitle(guild.name)
          .setThumbnail(guild.iconURL())
          .addFields(
            { name: 'Server ID', value: guild.id, inline: true },
            { name: 'Owner', value: `<@${guild.ownerId}>`, inline: true },
            { name: 'Members', value: guild.memberCount.toLocaleString(), inline: true },
            { name: 'Created', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:F>`, inline: true },
          )
          .setColor(0x5865F2);
        await interaction.reply({ embeds: [embed] });
        break;
      }

      default:
        await interaction.reply('Unknown command.');
    }
  } catch (error) {
    console.error(error);
    const content = 'Something went wrong while running that command.';
    if (interaction.replied || interaction.deferred) {
      await interaction.editReply(content).catch(() => {});
    } else {
      await interaction.reply({ content, ephemeral: true }).catch(() => {});
    }
  }
});

client.login(token);
