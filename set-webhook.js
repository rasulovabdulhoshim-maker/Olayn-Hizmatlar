require('dotenv').config();
if(!process.env.TELEGRAM_BOT_TOKEN||!process.env.PUBLIC_URL||!process.env.TELEGRAM_WEBHOOK_SECRET){console.error('Set TELEGRAM_BOT_TOKEN, PUBLIC_URL, TELEGRAM_WEBHOOK_SECRET in .env first.');process.exit(1)}
const url=`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/setWebhook`;
fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:process.env.PUBLIC_URL.replace(/\/$/,'')+'/telegram/webhook',secret_token:process.env.TELEGRAM_WEBHOOK_SECRET})}).then(r=>r.json()).then(console.log).catch(console.error);
