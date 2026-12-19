# Slack Bot (Advent Day 4)

Slack bot that can store quotes and then repeat them at random using commands, and has a message upon joining a given channel. Not done using a proper database cause I was lazy.

# Building

You will need to create a .env file with 4 keys:

- SLACK_BOT_TOKEN=user oauth token
- SLACK_SIGNING_SECRET=signing secret
- PORT=whatever port you want to host on
- CHANNEL_ID=channel the bot will be working in

Then run `npm run build` and `npm start` to start the bot on the given port.
