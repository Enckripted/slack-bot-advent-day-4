import type { App } from "@slack/bolt"
import { readFileSync, appendFile } from "node:fs"
import path from "node:path"

const QUOTES_NAME = "../quotes.txt"
const QUOTES_PATH = path.join(import.meta.dirname, QUOTES_NAME)

const quotes: string[] = []

async function initQuotes(app: App) {
	try {
		const data = readFileSync(QUOTES_PATH, "utf8")
		for (const line of data.split("\n")) {
			quotes.push(line)
		}
	} catch {
		app.logger.warn("No quotes.txt found")
	}
}

function addQuote(quote: string, app: App) {
	quotes.push(quote)
	appendFile(QUOTES_PATH, quote + "\n", { flag: "a+" }, (err) => {
		if (err) app.logger.error("Could not write to quotes.txt file")
	})
}

function getRandomQuote(): string {
	if (quotes.length == 0)
		return "NO SAMPLES COLLECTED YET."
	//technically slightly not even but it is what it is
	return quotes[Math.min(Math.floor(Math.random() * (quotes.length - 1)), quotes.length - 1)]!
}

export { quotes, initQuotes, addQuote, getRandomQuote }