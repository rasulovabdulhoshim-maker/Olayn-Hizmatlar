const express=require('express'),fs=require('fs'),path=require('path');require('dotenv').config();
const app=express();app.use(express.json({limit:'120kb'}));app.use(express.static(__dirname));const dataPath=path.join(__dirname,'services-added.json');
function getAdded(){try{return JSON.parse(fs.readFileSync(dataPath,'utf8'))}catch{return []}}function saveAdded(a){fs.writeFileSync(dataPath,JSON.stringify(a,null,2),'utf8')}
function esc(s=''){return String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}
app.get('/api/services-added',(req,res)=>res.json(getAdded()));
app.post('/api/order',async(req,res)=>{
 let d=req.body||{};
 if(!d.name||!d.phone||!d.region||!d.district||!d.address||!d.service||!d.neededWhen||!d.contactMethod)
  return res.status(400).json({error:'Required fields missing'});
 if(!process.env.TELEGRAM_BOT_TOKEN||!process.env.TELEGRAM_CHAT_ID)
  return res.status(503).json({error:'Telegram is not configured'});
 const text=`🆕 MILLIY XIZMATLAR — YANGI ARIZA\n\n🧾 Xizmat: ${esc(d.service)}\n👤 Mijoz: ${esc(d.name)}\n📞 Telefon: ${esc(d.phone)}\n📍 Hudud: ${esc(d.region)}, ${esc(d.district)}\n🏠 Manzil: ${esc(d.address)}\n\n⏰ Kerakli muddat: ${esc(d.neededWhen)}\n☎️ Aloqa usuli: ${esc(d.contactMethod)}\n🕒 Qulay vaqt: ${esc(d.contactTime||'Ko‘rsatilmagan')}\n💰 Taxminiy budjet: ${esc(d.budget||'Ko‘rsatilmagan')}\n\n📋 Xizmat tafsilotlari:\n${esc(d.extras||'—')}\n\n💬 Qo‘shimcha izoh: ${esc(d.notes||'—')}\n📌 Koordinata: ${esc(d.location||'Tanlanmagan')}\n🗺 Google Maps: ${esc(d.mapsUrl||'Havola biriktirilmagan')}`;
 try{
  const t=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text,disable_web_page_preview:true})});
  const result=await t.json().catch(()=>({}));
  if(!t.ok||!result.ok)throw Error('Telegram request failed');
  res.json({ok:true});
 }catch(e){res.status(502).json({error:'Telegram send failed'});}
});
// Telegram admin command: /addservice Name | Category | Description | Image URL (optional)
app.post('/telegram/webhook',async(req,res)=>{res.sendStatus(200);try{if(!process.env.TELEGRAM_WEBHOOK_SECRET||req.get('X-Telegram-Bot-Api-Secret-Token')!==process.env.TELEGRAM_WEBHOOK_SECRET)return;const msg=req.body?.message;if(!msg?.text||!msg.from)return;const adminId=String(process.env.TELEGRAM_ADMIN_ID||'');if(!adminId||String(msg.from.id)!==adminId)return;const text=msg.text.trim();if(text.startsWith('/addservice')){let raw=text.replace(/^\/addservice\s*/,'');let parts=raw.split('|').map(s=>s.trim());if(parts.length<3||!parts[0]||!parts[1]||!parts[2]){await tg(msg.chat.id,'Format: /addservice Xizmat nomi | Kategoriya | Tavsif | Rasm URL (ixtiyoriy)');return;}let service={id:'added_'+Date.now(),name:parts[0],category:parts[1],desc:parts[2],image:parts[3]||`https://loremflickr.com/900/650/${encodeURIComponent(parts[1].replaceAll(' ','-'))}?lock=${Date.now()}`,badge:'Yangi xizmat',keywords:parts.slice(0,3).join(' ').toLowerCase(),fields:[{label:'Xizmat tafsiloti',type:'text',placeholder:'Talablaringiz'}]};let list=getAdded();list.push(service);saveAdded(list);await tg(msg.chat.id,`✅ Saytga yangi xizmat qo‘shildi: ${service.name}\nKategoriya: ${service.category}`)}else if(text==='/help'||text==='/start'){await tg(msg.chat.id,'Admin buyruqlari:\n/addservice Nom | Kategoriya | Tavsif | Rasm URL\n\nXizmatni saytdan olib tashlash hozircha fayldagi services-added.json orqali amalga oshiriladi.')}}catch(err){console.error('Webhook handler:',err.message)}});
async function tg(chat,text){if(!process.env.TELEGRAM_BOT_TOKEN)return;await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chat,text})})}
const port=process.env.PORT||3000;app.listen(port,()=>console.log('Milliy Xizmatlar is running at http://localhost:'+port));
