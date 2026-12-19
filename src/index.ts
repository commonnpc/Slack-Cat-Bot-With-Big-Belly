import { App } from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`:cat-fr: Meow, <@${event.user}> has joined the channel!`)
        }
    });
    app.message('meow', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(":cat-wires: meow");
        }
    });
    app.message('purr', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(":cat-pet: purrrr");
        }
    });
    app.message('salmon', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(":cat-wires: PURRRRRRRRRRRRRRRRRRRRRRR");
        }
    });
    app.message('head', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(":cat-pet: PET HEADS?!");
        }
    });
    app.message('belly', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(":cat-stare: NO BELLY PETS!!");
        }
    });
    app.message('job', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(`:cat-stare: Meow, <@${message.user}> don't use bad words! There are kids here!`);
        }
    });
    app.message('javascript', async ({ message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(":cat-stare: MEOWW, take that demonic language away from me!");
        }
    });
    app.command("/i_will_give_u_salmon", async ({ command, ack, respond }) => {
        await ack();
        await respond(`Thanks for this treat, <@${command.user}>! :happy-cat-happy:`);
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info("Your Slack bot is running!");
})();