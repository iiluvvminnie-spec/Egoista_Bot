import { watchFile, unwatchFile } from "fs"
import chalk from "chalk"
import { fileURLToPath } from "url"

global.botNumber = ""

global.owner = [
  ["51916441521", "Egoísta 👑", true]
]

global.botname = '𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭'
global.namebot = '𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭'
global.packname = '𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭'
global.wm = '𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭'
global.author = '𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 👑'
global.dev = '© 𝙿𝚘𝚠𝚎𝚛𝚎𝚍 𝚋𝚢 𝙴𝚐𝚘𝚒́𝚜𝚝𝚊.'

global.banner = 'https://files.evogb.win/yoMAez.jpg'
global.banner2 = 'https://files.evogb.win/yoMAez.jpg'
global.icon = 'https://files.evogb.win/yoMAez.jpg'
global.currency = 'Coins'
global.sessions = 'sessions/session-bot'
global.jadi = 'sessions/session-sub'

global.api = {
  url: 'https://api.stellarwa.xyz',
  key: 'Egoista-Stellar'
}

global.my = {
  ch: '120363424754823499@newsletter',
  name: '꒰ 💜 𝐄𝐠𝐨𝐢́𝐬𝐭𝐚 𝐁𝐨𝐭 👑 ꒱'
}

const file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  console.log(chalk.redBright(`Update "${file}"`))
  import(`${file}?update=${Date.now()}`)
})