const categoryFont = str => str.split("").map(c => ({A:"𝐀",B:"𝐁",C:"𝐂",D:"𝐃",E:"𝐄",F:"𝐅",G:"𝐆",H:"𝐇",I:"𝐈",J:"𝐉",K:"𝐊",L:"𝐋",M:"𝐌",N:"𝐍",O:"𝐎",P:"𝐏",Q:"𝐐",R:"𝐑",S:"𝐒",T:"𝐓",U:"𝐔",V:"𝐕",W:"𝐖",X:"𝐗",Y:"𝐘",Z:"𝐙"}[c] || c).join("");
const fancyFont = str => str.replace(/[A-Za-z]/g,c => ({A:"𝐀",B:"𝐁",C:"𝐂",D:"𝐃",E:"𝐄",F:"𝐅",G:"𝐆",H:"𝐇",I:"𝐈",J:"𝐉",K:"𝐊",L:"𝐋",M:"𝐌",N:"𝐍",O:"𝐎",P:"𝐏",Q:"𝐐",R:"𝐑",S:"𝐒",T:"𝐓",U:"𝐔",V:"𝐕",W:"𝐰",X:"𝐗",Y:"𝐲",Z:"𝐙",a:"𝐚",b:"𝐛",c:"𝐜",d:"𝐝",e:"𝐞",f:"𝐟",g:"𝐠",h:"𝐡",i:"𝐢",j:"𝐣",k:"𝐤",l:"𝐥",m:"𝐦",n:"𝐧",o:"𝐨",p:"𝐩",q:"𝐪",r:"𝐫",s:"𝐬",t:"𝐭",u:"𝐮",v:"𝐯",w:"𝐰",x:"𝐱",y:"𝐲",z:"𝐳"}[c] || c));
const categoryEmojis = {system:"⚙️",economy:"💰",moderation:"🛡️",fun:"🎮",others:"📁"};
module.exports = {
 config: {name:"help",aliases:["commands"],version:"6.3",author:"EryXenX",shortDescription:"Show all commands",longDescription:"Show all commands in clean UI",category:"system",guide:"{pn}help [command name]"},
 onStart: async function({bot,message,args,prefix,commands}) {
  const allCommands=[...new Set(commands.values())];
  const findCommand=name=>allCommands.find(c=>c.config.name.toLowerCase()===name||c.config.aliases?.some(a=>a.toLowerCase()===name));
  if(args[0]) {
   const cmdName=args[0].toLowerCase(),cmd=findCommand(cmdName);
   if(!cmd) return bot.sendMessage(message.chat.id,`❌ ${fancyFont(`Command '${cmdName}' not found!`)}\n➤ Try ${prefix}help to see full list`);
   const usage=typeof cmd.config.guide==="string"?cmd.config.guide.replace("{pn}",cmd.config.name):cmd.config.name;
   const infoMsg=`┏━━━━━━━━━━━━━┓
 🧩 𝐂𝐌𝐃 𝐈𝐍𝐅𝐎
┗━━━━━━━━━━━━━┛
 ✦ Name     : ${cmd.config.name}
 ✦ Aliases  : ${cmd.config.aliases?.join(", ")||"None"}
 ✦ Category : ${categoryFont((cmd.config.category||"Others").toUpperCase())}
 ✦ Version  : v${cmd.config.version||"1.0"}
 ✦ Author   : ${cmd.config.author||"Unknown"}
 ✦ Usage    : ${prefix}${usage}
━━━━━━━━━━━━━━━
 📝 ${cmd.config.longDescription||cmd.config.shortDescription||cmd.config.description||"No description"}`;
   return bot.sendMessage(message.chat.id,infoMsg);
  }
  const categories={};
  for(const cmd of allCommands){const cat=cmd.config.category?cmd.config.category.toLowerCase():"others";(categories[cat]??=[]).push(cmd.config.name);}
  const format=cmds=>cmds.sort().map(c=>`    ➥ ${fancyFont(c)}`).join("\n");
  let msg=`┏━━━━━━━━━━━━━┓
 📜 𝐂𝐌𝐃 𝐇𝐔𝐁
┗━━━━━━━━━━━━━┛
 🔧 ${prefix} | 📊 ${allCommands.length} cmds
━━━━━━━━━━━━━━━\n`;
  for(const cat of Object.keys(categories)){msg+=`\n${categoryEmojis[cat]||"📁"} 『 ${categoryFont(cat.toUpperCase())} 』 ✦ ${categories[cat].length}\n`;msg+=format(categories[cat])+"\n";}
  msg+=`\n━━━━━━━━━━━━━━━\n✨ ${prefix}help <command>`;
  const gifs=["https://i.imgur.com/Xw6JTfn.gif","https://i.imgur.com/mW0yjZb.gif","https://i.imgur.com/KQBcxOV.gif"];
  try{return await bot.sendAnimation(message.chat.id,gifs[Math.floor(Math.random()*gifs.length)],{caption:msg});}
  catch(e){return bot.sendMessage(message.chat.id,msg);}
 }
};