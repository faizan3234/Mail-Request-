require('dotenv').config();
const express  = require('express');
const nodemailer = require('nodemailer');
const multer   = require('multer');
const path     = require('path');
const fs       = require('fs');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename:    (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS.replace(/\s/g, ''),
  },
});

const BRAND_EMAILS = {
  'boat':              ['info@imaginemarketingindia.com','saurabh@boat-lifestyle.com'],
  'the souled store':  ['corporate@thesouledstore.com'],
  'mamaearth':         ['info@mamaearth.in','care@mamaearth.in'],
  'coding ninjas':     ['hello@codingninjas.com'],
  'bewakoof':          ['hello@bewakoof.com'],
  'rapido':            ['support@rapido.bike','partnerships@rapido.bike'],
  'nykaa':             ['care@nykaa.com','marketing@nykaa.com'],
  'mcaffeine':         ['hello@mcaffeine.in'],
  'plum':              ['hello@plumgoodness.com'],
  'wakefit':           ['hello@wakefit.co','business@wakefit.co'],
  'groww':             ['support@groww.in','partnerships@groww.in'],
  'lenskart':          ['support@lenskart.com','marketing@lenskart.com'],
  'campus shoes':      ['info@campus-shoes.com'],
  'chai point':        ['hello@chaipoint.com'],
  'flo mattress':      ['haripriya.nair@flomattress.com'],
  'scaler':            ['hello@scaler.com','enterprise@scaler.com'],
  'physics wallah':    ['info@pw.live','partnerships@pw.live'],
  'zepto':             ['support@zeptonow.com','business@zeptonow.com'],
  'blinkit':           ['support@blinkit.com'],
  'snitch':            ['hello@snitch.co.in'],
};

const TAGLINES = {
  'wakefit':'Wake Right. Reliv the Night.','sleepycat':'Sleep Deep. Reliv the Dream.',
  'the sleep company':'Smart Sleep. Reliv the Life.','durfi':'Comfort First. Reliv the Rest.',
  'boat':'Plug In. Stand Out. Reliv the Beat.','noise':'Make Noise. Reliv the Silence.',
  'scaler':'Scale Up. Reliv the Grind.','coding ninjas':'Code the Night. Reliv the Day.',
  'physics wallah':'Study Hard. Reliv the Day.','unacademy':'Learn Today. Reliv Tomorrow.',
  'groww':'Invest Smart. Reliv the Future.','zerodha':'Trade Bold. Reliv the Gain.',
  'slice':'Spend Free. Reliv the Moment.','jupiter':'Bank Smart. Reliv the Life.',
  'cred':'Reward Smart. Reliv the Moment.','bewakoof':'Be You. Be Bold. Reliv the Vibe.',
  'the souled store':'Wear the Culture. Reliv the Story.','snitch':'Dress Sharp. Reliv the Look.',
  'campus shoes':'Every Step Counts. Reliv the Walk.','rapido':'Ride Fast. Reliv the Journey.',
  'blinkit':'Blink Once. Remember Forever. Reliv.','zepto':'Quick Delivery. Lasting Impact. Reliv.',
  'mamaearth':'Care Natural. Reliv the Glow.','mcaffeine':'Fuel the Night. Reliv the Day.',
  'plum':'Clean Beauty. Reliv the Glow.','nykaa':'Look Good. Feel Good. Reliv the Glow.',
  'lenskart':'See Clearly. Reliv the View.','chai point':'Sip Smart. Reliv the Break.',
  'flo mattress':'Flo the Night. Reliv the Day.','default':'Dream Big. Reliv the Journey.',
};

function getTagline(name){ return TAGLINES[name.toLowerCase().trim()]||TAGLINES['default']; }
function getSuggested(name){ return BRAND_EMAILS[name.toLowerCase().trim()]||[]; }

function buildEmail(brandName, customBody=null){
  const tagline=getTagline(brandName);
  const subject=`Collaboration Opportunity | Campus Kiosk + IIT Events | Team Reliv x ${brandName}`;
  const text = customBody || `Dear ${brandName} Team,\n\nHope this email finds you well.\n\nWe are Team Reliv — a student-run campus advertising platform based in Kolkata. We are personally reaching out because we genuinely believe ${brandName} could be a perfect fit for our audience.\n\nWe operate a digital kiosk inside one of Kolkata's most renowned colleges with a daily footfall of 3,000+ students — on Saturdays and Sundays college events push this to 18,000+.\n\nWe have worked with Beeutech, SA Exports (1400+ turnover), Curebird, and Wave of Bengal — all with strong results. Proofs available on request.\n\nWHAT WE OFFER:\n• 15-day campaign at Rs. 7,500 (introductory rate)\n• 7+ hours daily screen time\n• Creatives designed by our team on ${brandName}'s behalf\n• QR codes to ${brandName}'s website and Instagram on every ad\n• Higher weekend footfall from college events\n• Creative review before going live\n• Kiosk at the college entrance — maximum eyes\n• Social Handle posts amplifying the campaign\n\nOUR STUDENT ADVANTAGE:\n• IIT Events & Hackathons — physical brand presence at national showcases\n• Investors, faculty, media — audience far beyond students\n• Organic social amplification from tech fest coverage\n• Pan-India visibility from students across the country\n\nProofs, creatives, and workflow available on request. Please find sample creatives attached.\n\nCall / WhatsApp: 9163606455\n\n"${tagline}"\n\nWarm regards,\nTeam Reliv\nrelivcustomercare.in@gmail.com\n9163606455\nKolkata, West Bengal`;

  // Use the same logo style as the React Logo component
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/></head><body style="margin:0;padding:0;background:#f9f9f9;font-family:'Helvetica Neue',Arial,sans-serif;"><table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;padding:28px 0;"><tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);"><tr><td style="background:#fff;padding:24px 34px 14px 34px;text-align:center;">
      <img src="/reliv.png" alt="Reliv Logo" style="height:48px;width:auto;border-radius:10px;box-shadow:0 2px 8px #0001;display:block;margin:0 auto 8px auto;background:#fff;" />
      <span style="display:block;font-size:11px;color:#888;margin-top:2px;letter-spacing:2px;text-transform:uppercase;">Campus Advertising Platform</span>
    </td></tr><tr><td style="height:4px;background:#FFE3D0;"></td></tr><tr><td style="padding:28px 34px 10px;">
    <p style="font-size:15px;color:#222;margin:0 0 12px;">Dear <strong>${brandName} Team</strong>,</p>
    <p style="font-size:13.5px;color:#444;line-height:1.8;margin:0 0 12px;">Hope this email finds you well.</p>
    <p style="font-size:13.5px;color:#444;line-height:1.8;margin:0 0 12px;">We are <strong style="color:#E8621A;">Team Reliv</strong> — a student-run campus advertising platform based in Kolkata. We are personally reaching out because we genuinely believe <strong>${brandName}</strong> could be a perfect fit for our audience.</p>
    <p style="font-size:13.5px;color:#444;line-height:1.8;margin:0 0 12px;">We operate a digital kiosk inside one of Kolkata's most renowned colleges — <strong>3,000+ students daily</strong>, spiking to <strong>18,000+ on event days</strong>.</p>
    <p style="font-size:13.5px;color:#444;line-height:1.8;margin:0 0 18px;">We have worked with <strong>Beeutech, SA Exports (1400+ turnover), Curebird,</strong> and <strong>Wave of Bengal</strong> — all with strong results.</p>
  </td></tr><tr><td style="padding:0 34px 12px;"><div style="background:#FFF3EC;border-left:4px solid #E8621A;border-radius:8px;padding:14px 16px;"><p style="font-size:11.5px;font-weight:700;color:#E8621A;margin:0 0 5px;text-transform:uppercase;letter-spacing:1px;">Why ${brandName} belongs on our screen</p><p style="font-size:13px;color:#444;line-height:1.7;margin:0;">${brandName}'s story — quality, smart pricing, and genuine value — is exactly the message this audience needs to hear.</p></div></td></tr><tr><td style="padding:10px 34px 10px;"><p style="font-size:12.5px;font-weight:700;color:#0f0f0f;margin:0 0 8px;">WHAT WE ARE OFFERING</p>${['15-day campaign at just <strong>Rs. 7,500</strong> (introductory rate)',`<strong>7+ hours</strong> daily screen time on our kiosk`,`All creatives designed by our team on <strong>${brandName}'s</strong> behalf`,`QR codes to <strong>${brandName}'s</strong> website and Instagram on every ad`,'Higher footfall on weekends from college events','Creative review and approval before going live','Present at the <strong>college entrance</strong> — maximum visibility','Posts on our <strong>Social Handle</strong> amplifying the campaign'].map(i=>`<table cellpadding="0" cellspacing="0"><tr><td width="16" valign="top" style="padding:2px 0;"><span style="color:#E8621A;">•</span></td><td style="padding:2px 0 2px 6px;font-size:13px;color:#444;line-height:1.6;">${i}</td></tr></table>`).join('')}</td></tr><tr><td style="padding:10px 34px 10px;"><div style="background:#0f0f0f;border-radius:10px;padding:16px 18px;"><p style="font-size:11.5px;font-weight:700;color:#E8621A;margin:0 0 8px;letter-spacing:1px;text-transform:uppercase;">Our Student Access Advantage</p>${[['IIT Events & Hackathons','National showcases — physical brand shelf in front of thousands.'],['High-Value Audience','Investors, faculty, media — far beyond just students.'],['Organic Social Reach','Tech fests are heavily shared online — free brand exposure.'],['Pan-India Visibility','Students from across India — nationwide recognition.'],['Brand Positioning',`${brandName} aligns with student innovation — powerful brand equity.`]].map(([t,d])=>`<table cellpadding="0" cellspacing="0"><tr><td width="16" valign="top" style="padding:3px 0;"><span style="color:#E8621A;">•</span></td><td style="padding:3px 0 3px 6px;"><span style="font-size:12.5px;font-weight:700;color:#fff;">${t}:</span> <span style="font-size:12.5px;color:#aaa;">${d}</span></td></tr></table>`).join('')}</div></td></tr><tr><td style="padding:14px 34px 10px;"><p style="font-size:13.5px;color:#444;line-height:1.8;margin:0 0 8px;">We are students — but we take our work seriously. Please find sample creatives attached. Portfolio, proofs, and an on-site video call available on request.</p><p style="font-size:13.5px;color:#444;margin:0;"><strong>Call / WhatsApp: 9163606455</strong></p></td></tr><tr><td style="padding:10px 34px 22px;"><div style="border:2px solid #E8621A;border-radius:10px;padding:14px 18px;text-align:center;"><p style="font-size:18px;font-weight:900;color:#E8621A;margin:0;font-style:italic;">"${tagline}"</p></div></td></tr><tr><td style="background:#f9f9f9;padding:16px 34px;border-top:1px solid #eee;"><p style="margin:0;font-size:12.5px;color:#666;line-height:1.9;">Warm regards,<br/><strong style="color:#0f0f0f;font-size:13.5px;">Team Reliv</strong><br/><a href="mailto:relivcustomercare.in@gmail.com" style="color:#E8621A;text-decoration:none;">relivcustomercare.in@gmail.com</a><br/><strong>9163606455</strong> (WhatsApp / Call) &nbsp;|&nbsp; Kolkata, West Bengal</p></td></tr><tr><td style="background:#0f0f0f;padding:10px 34px;text-align:center;"><p style="margin:0;font-size:10px;color:#555;">Sent by Team Reliv as part of brand collaboration outreach. All proofs available on request.</p></td></tr></table></td></tr></table></body></html>`;
  return {subject,text,html,tagline};
}

app.post('/api/brand-info',(req,res)=>{
  const {name}=req.body;
  if(!name) return res.status(400).json({error:'Name required'});
  const {subject,html,tagline}=buildEmail(name);
  res.json({subject,html,tagline,suggestedEmails:getSuggested(name)});
});

app.post('/api/upload',upload.single('file'),(req,res)=>{
  if(!req.file) return res.status(400).json({error:'No file'});
  res.json({filename:req.file.filename,originalname:req.file.originalname,path:req.file.path,url:`/uploads/${req.file.filename}`,size:req.file.size});
});

app.delete('/api/upload/:filename',(req,res)=>{
  const p=path.join(__dirname,'uploads',req.params.filename);
  if(fs.existsSync(p)) fs.unlinkSync(p);
  res.json({ok:true});
});

app.post('/api/send',async(req,res)=>{
  const {brands}=req.body;
  if(!brands||!brands.length) return res.status(400).json({error:'No brands'});
  const results=[];
  for(const brand of brands){
    const {name,emails,attachments=[],customBody=null}=brand;
    if(!name||!emails||emails.length===0){results.push({name,status:'skipped',reason:'Missing name or email'});continue;}
    const {subject,text,html}=buildEmail(name,customBody);
    const attachList=attachments.map(a=>({filename:a.originalname,path:path.join(__dirname,'uploads',a.filename)})).filter(a=>fs.existsSync(a.path));
    for(const email of emails){
      if(!email.trim()) continue;
      try{
        await transporter.sendMail({from:`"Team Reliv" <${process.env.GMAIL_USER}>`,to:email.trim(),subject,text,html,attachments:attachList});
        results.push({name,email,status:'sent'});
        await new Promise(r=>setTimeout(r,1500));
      }catch(err){results.push({name,email,status:'failed',reason:err.message});}
    }
  }
  res.json({results});
});

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log(`\n  Reliv Mailer running → http://localhost:${PORT}\n`));
