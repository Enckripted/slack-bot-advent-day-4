import { App } from "@slack/bolt"
import { config } from "dotenv"
import { appendFile } from "fs"
import { initQuotes, addQuote, getRandomQuote, quotes } from "./quotes.js"

config()

const app = new App({
	token: process.env.SLACK_BOT_TOKEN!,
	signingSecret: process.env.SLACK_SIGNING_SECRET!
})

initQuotes(app)

app.command("/addsample", async ({ command, ack, respond }) => {
	await ack()

	const quote = command.text
	addQuote(quote, app)
	await respond("SAMPLE SUCCESFULLY ADDED TO CATALOUGE.")
})

app.command("/randomsample", async ({ command, ack, respond }) => {
	await ack()

	if (quotes.length == 0) {
		await respond(`NO TEXT SAMPLES ADDED TO CATALOUGE YET. PLEASE ADD SAMPLES FOR ANALYSIS.`)
		return
	}
	await respond((`RANDOM TEXT SAMPLE RETRIEVED FOR ANALYSIS: "${getRandomQuote()}"`))
})

app.event("member_joined_channel", async ({ event, say }) => {
	if (event.channel === process.env.CHANNEL_ID) {
		await say(`WELCOME <@${event.user}>. PLEASE CONTRIBUTE EARTHLING SAMPLES WITH /ADDSAMPLE`)
	}
})

await app.start(process.env.PORT || 3000)
app.logger.info("Bot is running")