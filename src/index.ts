import { App } from "@slack/bolt"
import { config } from "dotenv"

config()

const app = new App({
	token: process.env.SLACK_BOT_TOKEN!,
	signingSecret: process.env.SLACK_SIGNING_SECRET!
})


app.event("member_joined_channel", async ({ event, say }) => {
	app.logger.info("what")
	if (event.channel === process.env.CHANNEL_ID) {
		await say(`Hi <@${event.user}>`)
	}
})

await app.start(process.env.PORT || 3000)
app.logger.info("Bot is running")