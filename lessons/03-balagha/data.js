const L={
id:"03",ar:"البلاغة",en:"Rhetoric — real vs imaginary, and similes",
learn:[
{h:"Real or imaginary? (حقيقي أو خيالي)",body:`
<p class="en"><span class="pill c">تعبير حقيقي</span> <b>Real</b> — it can really happen, exactly as written.</p>
<p class="en"><span class="pill d">تعبير خيالي</span> <b>Imaginary</b> — a picture in words. It cannot really happen like that.</p>
<div class="rule en"><b>The test:</b> Can I see it happen with my eyes, exactly like that? Yes → حقيقي. No → خيالي.</div>
<table class="tbl"><tr><th>Sentence</th><th>Answer</th><th>Why</th></tr>
<tr><td class="ar">زرع الفلاح الأرض.</td><td><span class="pill c">حقيقي</span></td><td class="en">A farmer really plants the ground.</td></tr>
<tr><td class="ar">زرع المحسن المعروف.</td><td><span class="pill d">خيالي</span></td><td class="en">You can’t plant kindness like a seed.</td></tr>
<tr><td class="ar">فاح شذا الزهور بالحديقة.</td><td><span class="pill c">حقيقي</span></td><td class="en">Flowers really give a nice smell.</td></tr>
<tr><td class="ar">تعمل الفتاة الخير فيفوح شذاها.</td><td><span class="pill d">خيالي</span></td><td class="en">Good deeds don’t really smell.</td></tr></table>
<p class="en" style="font-size:15px;color:var(--soft)">شذا = a sweet smell · فاح / يفوح = (a smell) spreads · المعروف = kindness · المحسن = a person who does good.</p>`,check:[["زرع المحسن المعروف.", "Real or imaginary?", ["تعبير خيالي", "تعبير حقيقي"], "تعبير خيالي"], ["فاح شذا الزهور بالحديقة.", "Real or imaginary?", ["تعبير حقيقي", "تعبير خيالي"], "تعبير حقيقي"]],tip:"Close your eyes and picture it. If you can film it with a camera → حقيقي. If not → خيالي."},
{h:"The simile (التشبيه)",body:`
<p class="en">A simile compares two things using a word like <b class="ar">مثل</b> or <b class="ar">كـ</b>. It has parts:</p>
<div class="chips"><span class="chip"><span class="pill a">المشبّه</span> <span class="en">the thing we describe (usually the first word)</span></span>
<span class="chip"><span class="pill b">المشبّه به</span> <span class="en">what we compare it to (comes after the tool)</span></span>
<span class="chip"><span class="pill c">أداة التشبيه</span> <span class="en">the tool: مثل · كـ · كأنّ · يشبه</span></span>
<span class="chip"><span class="pill d">وجه الشبه</span> <span class="en">the shared quality (extra)</span></span></div>
<div class="rule"><p class="ar big-ar"><u>الأم</u> <b style="color:var(--ok)">كـ</b><u style="color:var(--acc)">البحر</u> في العطاء.</p><p class="en" style="margin:0;color:var(--soft)">Mum is like the sea in giving. Mum = المشبّه · كـ = الأداة · the sea = المشبّه به · in giving = وجه الشبه.</p></div>
<p class="en" style="font-weight:700">Hook: the tool sits in the middle — the word <b>before</b> it is المشبّه, the word <b>after</b> it is المشبّه به.</p>`,check:[["الأم كالبحر في العطاء.", "Which is أداة التشبيه?", ["كـ", "الأم", "البحر"], "كـ"], ["الأم كالبحر في العطاء.", "Which is المشبّه به?", ["البحر", "الأم", "العطاء"], "البحر"]],tip:"Word BEFORE the tool = المشبّه. Word AFTER the tool = المشبّه به."},
{h:"The teacher’s 4 similes",body:`
<div class="scroll"><table class="tbl"><tr><th>Sentence</th><th>المشبّه</th><th>المشبّه به</th><th>الأداة</th></tr>
<tr><td class="ar">الطموح مثل الطير يحلق بنا نحو القمة.</td><td class="ar">الطموح</td><td class="ar">الطير</td><td class="ar">مثل</td></tr>
<tr><td class="ar">وصايا الرسول الكريم كالنور يضيء لنا الطريق.</td><td class="ar">وصايا الرسول</td><td class="ar">النور</td><td class="ar">كـ</td></tr>
<tr><td class="ar">الأم كالبحر في العطاء.</td><td class="ar">الأم</td><td class="ar">البحر</td><td class="ar">كـ</td></tr>
<tr><td class="ar">الكلام الطيب مثل العسل في حلاوته.</td><td class="ar">الكلام الطيب</td><td class="ar">العسل</td><td class="ar">مثل</td></tr></table></div>
<p class="en" style="font-size:15px;color:var(--soft)">Ambition is like a bird flying us to the top · The Prophet’s teachings are like light showing us the way · Mum is like the sea in giving · Kind words are like honey in sweetness.</p>`,check:[["الطموح مثل الطير يحلق بنا نحو القمة.", "Which is المشبّه?", ["الطموح", "الطير", "القمة"], "الطموح"], ["الكلام الطيب مثل العسل في حلاوته.", "Which is المشبّه به?", ["العسل", "الكلام الطيب", "حلاوته"], "العسل"]]}
],
qa:[
{tag:"حقيقي/خيالي",q:"زرع المحسن المعروف.",a:"تعبير خيالي",n:"You can’t really plant kindness.",qen:"Real or imaginary? “The kind person planted kindness.”",aen:"Imaginary — you can’t plant kindness like a seed.",keys:["خيالي"]},
{tag:"حقيقي/خيالي",q:"زرع الفلاح الأرض.",a:"تعبير حقيقي",n:"A farmer really plants.",qen:"Real or imaginary? “The farmer planted the land.”",aen:"Real — farmers really plant.",keys:["حقيقي"]},
{tag:"حقيقي/خيالي",q:"فاح شذا الزهور بالحديقة.",a:"تعبير حقيقي",n:"Flowers really smell nice.",qen:"Real or imaginary? “The sweet smell of flowers spread in the garden.”",aen:"Real — flowers really smell.",keys:["حقيقي"]},
{tag:"حقيقي/خيالي",q:"تعمل الفتاة الخير فيفوح شذاها.",a:"تعبير خيالي",n:"Good deeds don’t really smell.",qen:"Real or imaginary? “The girl does good, so her sweet smell spreads.”",aen:"Imaginary — good deeds don’t really smell.",keys:["خيالي"]},
{tag:"التشبيه",q:"الطموح مثل الطير يحلق بنا نحو القمة.",a:"المشبّه: الطموح — المشبّه به: الطير — الأداة: مثل",qen:"Find the 3 parts of the simile: “Ambition is like a bird flying us to the top.”",aen:"Described: ambition · compared to: bird · tool: like",keys:["الطموح", "الطير", "مثل"]},
{tag:"التشبيه",q:"وصايا الرسول الكريم كالنور يضيء لنا الطريق.",a:"المشبّه: وصايا الرسول — المشبّه به: النور — الأداة: كـ",qen:"Find the 3 parts: “The Prophet’s teachings are like light showing us the way.”",aen:"Described: the teachings · compared to: light · tool: كـ",keys:["وصايا الرسول", "النور", "كـ"]},
{tag:"التشبيه",q:"الأم كالبحر في العطاء.",a:"المشبّه: الأم — المشبّه به: البحر — الأداة: كـ",qen:"Find the 3 parts: “Mum is like the sea in giving.”",aen:"Described: Mum · compared to: the sea · tool: كـ",keys:["الأم", "البحر", "كـ"]},
{tag:"التشبيه",q:"الكلام الطيب مثل العسل في حلاوته.",a:"المشبّه: الكلام الطيب — المشبّه به: العسل — الأداة: مثل",qen:"Find the 3 parts: “Kind words are like honey in sweetness.”",aen:"Described: kind words · compared to: honey · tool: like",keys:["الكلام الطيب", "العسل", "مثل"]}
],
sets:[
{name:"حقيقي أو خيالي",en:"Real or imaginary",items:[
{k:"mc",p:"Real or imaginary?",big:"زرع المحسن المعروف.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير خيالي",why:"Kindness can’t be planted like a seed."},
{k:"mc",p:"Real or imaginary?",big:"زرع الفلاح الأرض.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير حقيقي",why:"Farmers really plant the ground."},
{k:"mc",p:"Real or imaginary?",big:"فاح شذا الزهور بالحديقة.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير حقيقي",why:"Flowers really smell."},
{k:"mc",p:"Real or imaginary?",big:"تعمل الفتاة الخير فيفوح شذاها.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير خيالي",why:"Good deeds don’t really smell."},
{k:"mc",p:"Real or imaginary?",big:"طار العصفور في السماء.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير حقيقي",why:"Birds really fly."},
{k:"mc",p:"Real or imaginary?",big:"طارت أحلامي إلى القمر.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير خيالي",why:"Dreams can’t really fly."},
{k:"mc",p:"Real or imaginary?",big:"العلم نور.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير خيالي",why:"Knowledge is not real light — it’s a picture."},
{k:"mc",p:"Real or imaginary?",big:"أشرقت الشمس صباحًا.",opts:["تعبير حقيقي","تعبير خيالي"],ans:"تعبير حقيقي",why:"The sun really rises."},
{k:"mc",p:"What does this mean?",big:"شذا",opts:["a sweet smell","a flower","a garden"],ans:"a sweet smell"},
{k:"mc",p:"What does this mean?",big:"المعروف",opts:["kindness / a good deed","a famous person","a farmer"],ans:"kindness / a good deed"}
]},
{name:"التشبيه",en:"Similes",items:[
{k:"mc",p:"Find المشبّه (the thing described)",big:"الطموح مثل الطير يحلق بنا نحو القمة.",opts:["الطموح","الطير","مثل","القمة"],ans:"الطموح"},
{k:"mc",p:"Find المشبّه به (what it’s compared to)",big:"الطموح مثل الطير يحلق بنا نحو القمة.",opts:["الطير","الطموح","مثل","القمة"],ans:"الطير"},
{k:"mc",p:"Find المشبّه",big:"وصايا الرسول الكريم كالنور يضيء لنا الطريق.",opts:["وصايا الرسول","النور","كـ","الطريق"],ans:"وصايا الرسول"},
{k:"mc",p:"Find المشبّه به",big:"وصايا الرسول الكريم كالنور يضيء لنا الطريق.",opts:["النور","وصايا الرسول","الطريق","كـ"],ans:"النور"},
{k:"mc",p:"Find أداة التشبيه (the tool)",big:"الأم كالبحر في العطاء.",opts:["كـ","الأم","البحر","العطاء"],ans:"كـ"},
{k:"mc",p:"Find المشبّه به",big:"الأم كالبحر في العطاء.",opts:["البحر","الأم","العطاء","كـ"],ans:"البحر"},
{k:"mc",p:"Find أداة التشبيه",big:"الكلام الطيب مثل العسل في حلاوته.",opts:["مثل","العسل","الكلام الطيب","حلاوته"],ans:"مثل"},
{k:"mc",p:"Find المشبّه",big:"الكلام الطيب مثل العسل في حلاوته.",opts:["الكلام الطيب","العسل","مثل","حلاوته"],ans:"الكلام الطيب"},
{k:"mc",p:"Find المشبّه به",big:"الطالب كالنحلة في نشاطه.",opts:["النحلة","الطالب","نشاطه","كـ"],ans:"النحلة",why:"The student is like a bee in being busy."},
{k:"mc",p:"Which one is a simile (تشبيه)?",big:"اختر الجملة التي فيها تشبيه",opts:["الجندي كالأسد في شجاعته","ذهب الجندي إلى عمله","الأسد حيوان مفترس"],ans:"الجندي كالأسد في شجاعته",why:"It has a tool (كـ) and compares two things."},
{k:"mc",p:"Which are tools of simile?",big:"أدوات التشبيه",opts:["مثل · كـ · كأنّ","في · على · من","هذا · هذه · ذلك"],ans:"مثل · كـ · كأنّ"}
]}
]
};
