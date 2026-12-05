const L={
id:"04",ar:"قواعد النحو",en:"Grammar — noun sentences & verb sentences",
learn:[
{h:"Two kinds of sentence",body:`
<p class="en"><b>Look at the FIRST word.</b></p>
<table class="tbl"><tr><th>Starts with…</th><th>Type</th><th>Two parts (ركنان)</th></tr>
<tr><td class="en">a noun (اسم)</td><td><span class="pill a">جملة اسمية</span></td><td class="ar"><b>مبتدأ</b> + <b>خبر</b></td></tr>
<tr><td class="en">a verb (فعل)</td><td><span class="pill b">جملة فعلية</span></td><td class="ar"><b>فعل</b> + <b>فاعل</b></td></tr></table>
<div class="rule"><p class="ar big-ar"><u>العامل</u> <u style="color:var(--acc)">مخلص</u> في عمله.</p><p class="en" style="margin:0;color:var(--soft)">Starts with a noun → اسمية. المبتدأ = العامل (who we talk about). الخبر = مخلص (what we say about him).</p></div>
<div class="rule"><p class="ar big-ar"><u>تعاون</u> <u style="color:var(--acc)">التلاميذ</u> في تنظيف الفصل.</p><p class="en" style="margin:0;color:var(--soft)">Starts with a verb → فعلية. الفعل = تعاون (the action). الفاعل = التلاميذ (who did it).</p></div>`,check:[["الأسد حيوان مفترس.", "What type?", ["جملة اسمية", "جملة فعلية"], "جملة اسمية"], ["يصوم المسلمون شهر رمضان.", "What type?", ["جملة فعلية", "جملة اسمية"], "جملة فعلية"]],tip:"Only look at the FIRST word: noun → اسمية, verb → فعلية."},
{h:"Find each part",body:`
<div class="chips"><span class="chip"><span class="pill a">المبتدأ</span> <span class="en">the first noun — who/what the sentence is about</span></span>
<span class="chip"><span class="pill a">الخبر</span> <span class="en">the news about it — completes the meaning</span></span>
<span class="chip"><span class="pill b">الفعل</span> <span class="en">the action word</span></span>
<span class="chip"><span class="pill b">الفاعل</span> <span class="en">who did the action — comes right after the verb</span></span></div>
<p class="en" style="font-weight:700">Hook: ask “who did it?” → that’s the فاعل. Ask “what about him?” → that’s the خبر.</p>
<p class="en">Underline task: <b>one line</b> under the first part, <b>two lines</b> under the second.</p>
<div class="scroll"><table class="tbl"><tr><th>Sentence</th><th>1st part</th><th>2nd part</th></tr>
<tr><td class="ar">المعلم حريص على طلابه.</td><td class="ar">المعلم <small class="en">(مبتدأ)</small></td><td class="ar">حريص <small class="en">(خبر)</small></td></tr>
<tr><td class="ar">إكرام الضيف صفة حسنة.</td><td class="ar">إكرام <small class="en">(مبتدأ)</small></td><td class="ar">صفة <small class="en">(خبر)</small></td></tr>
<tr><td class="ar">الكذب صفة سيئة.</td><td class="ar">الكذب <small class="en">(مبتدأ)</small></td><td class="ar">صفة <small class="en">(خبر)</small></td></tr>
<tr><td class="ar">بحث الطالب عن معنى الطموح.</td><td class="ar">بحث <small class="en">(فعل)</small></td><td class="ar">الطالب <small class="en">(فاعل)</small></td></tr>
<tr><td class="ar">لا يفسد المواطن الصالح مرافق وطنه.</td><td class="ar">يفسد <small class="en">(فعل)</small></td><td class="ar">المواطن <small class="en">(فاعل)</small></td></tr></table></div>
<p class="flag en">Careful: in “لا يفسد…” the first word is لا (a particle). The verb is <b class="ar">يفسد</b>.</p>`,check:[["المعلم حريص على طلابه.", "Which is الخبر?", ["حريص", "المعلم", "طلابه"], "حريص"], ["بحث الطالب عن معنى الطموح.", "Which is الفاعل?", ["الطالب", "بحث", "الطموح"], "الطالب"]],tip:"Ask “who did it?” → الفاعل. Ask “what about him?” → الخبر."},
{h:"The teacher’s table",body:`
<div class="scroll"><table class="tbl"><tr><th>الجملة</th><th>نوعها</th><th>الركن الأول</th><th>الركن الثاني</th></tr>
<tr><td class="ar">العامل مخلص في عمله.</td><td class="ar">اسمية</td><td class="ar">العامل</td><td class="ar">مخلص</td></tr>
<tr><td class="ar">الأسد حيوان مفترس.</td><td class="ar">اسمية</td><td class="ar">الأسد</td><td class="ar">حيوان</td></tr>
<tr><td class="ar">تعاون التلاميذ في تنظيف الفصل.</td><td class="ar">فعلية</td><td class="ar">تعاون</td><td class="ar">التلاميذ</td></tr>
<tr><td class="ar">الطالبان حريصان على التفوق.</td><td class="ar">اسمية</td><td class="ar">الطالبان</td><td class="ar">حريصان</td></tr>
<tr><td class="ar">نظّف العامل الحديقة.</td><td class="ar">فعلية</td><td class="ar">نظّف</td><td class="ar">العامل</td></tr>
<tr><td class="ar">يصوم المسلمون شهر رمضان.</td><td class="ar">فعلية</td><td class="ar">يصوم</td><td class="ar">المسلمون</td></tr></table></div>`,check:[["تعاون التلاميذ في تنظيف الفصل.", "First part (الركن الأول)?", ["تعاون", "التلاميذ", "الفصل"], "تعاون"], ["الطالبان حريصان على التفوق.", "Second part (الركن الثاني)?", ["حريصان", "الطالبان", "التفوق"], "حريصان"]]},
{h:"Put words in order",body:`
<p class="en"><b>Noun sentence:</b> start with the noun that has <b class="ar">الـ</b>, then the خبر, then the rest.<br><b>Verb sentence:</b> start with the verb, then the فاعل, then the rest.</p>
<div class="rule"><p class="ar big-ar">الطالب المجتهد حريص على دراسته.</p><p class="ar big-ar">الزهور متفتحة في الربيع.</p><p class="ar big-ar">حرص البحار على نظافة مياه البحر.</p><p class="ar big-ar">عاد المسافران في المساء.</p></div>
<p class="en" style="font-weight:700">Picture question (children gardening) — same idea, two ways:</p>
<div class="rule"><p class="ar big-ar">الأولاد سعداء بالزراعة. <span class="pill a">اسمية</span></p><p class="ar big-ar">يزرع الأولاد الحديقة سعداء. <span class="pill b">فعلية</span></p></div>`,check:[["", "A verb sentence starts with…", ["the verb", "the noun with الـ", "the preposition"], "the verb"], ["", "Which is a correct noun sentence?", ["الزهور متفتحة في الربيع.", "في الربيع الزهور متفتحة.", "متفتحة الزهور في الربيع."], "الزهور متفتحة في الربيع."]],tip:"Use it about your life: «أنا مجتهد في دراستي» (اسمية) · «ذهبتُ إلى المدرسة» (فعلية)."},
{h:"Noun, verb or particle? + verb times",body:`
<div class="rule"><p class="ar big-ar">ينشأ الكويتي على حبّ الخير.</p></div>
<div class="chips"><span class="chip"><span class="pill b">فعل</span> <span class="ar">ينشأ</span></span><span class="chip"><span class="pill a">اسم</span> <span class="ar">الكويتي · حبّ · الخير</span></span><span class="chip"><span class="pill c">حرف</span> <span class="ar">على</span></span></div>
<p class="flag en">The teacher’s sheet lists الكويتي and الخير as nouns. <b class="ar">حبّ</b> is also a noun — check with the teacher whether to include it.</p>
<table class="tbl"><tr><th>Time</th><th>Verb</th><th>Teacher’s sentence</th></tr>
<tr><td class="en">Past — I did</td><td class="ar">شكرتُ</td><td class="ar">شكرتُ أمي على مساعدتي.</td></tr>
<tr><td class="en">Present — he does</td><td class="ar">يشكرُ</td><td class="ar">يشكرُ الطالب معلمته.</td></tr>
<tr><td class="en">Command — do it!</td><td class="ar">اشكرْ</td><td class="ar">اشكرْ من يساعدك دائمًا.</td></tr></table>
<p class="en"><b>Make the word a فاعل:</b> put a verb before it.</p>
<div class="rule"><p class="ar big-ar">طار <u>العصفور</u> مغردًا.</p><p class="ar big-ar">يعمل <u>المهندسان</u> بجدّ.</p></div>`,check:[["ينشأ", "Noun, verb or particle?", ["فعل", "اسم", "حرف"], "فعل"], ["___ أمي على مساعدتي.", "Choose the verb:", ["شكرتُ", "يشكرُ", "اشكرْ"], "شكرتُ"]]}
],
qa:[
{tag:"نوع الجملة",q:"العامل مخلص في عمله.",a:"اسمية — المبتدأ: العامل — الخبر: مخلص",qen:"What type of sentence, and what are its 2 parts? “The worker is loyal in his work.”",aen:"Noun sentence — subject: العامل — news: مخلص",keys:["اسمية", "العامل", "مخلص"]},
{tag:"نوع الجملة",q:"الأسد حيوان مفترس.",a:"اسمية — المبتدأ: الأسد — الخبر: حيوان",qen:"Type and parts? “The lion is a wild animal.”",aen:"Noun sentence — subject: الأسد — news: حيوان",keys:["اسمية", "الأسد", "حيوان"]},
{tag:"نوع الجملة",q:"تعاون التلاميذ في تنظيف الفصل.",a:"فعلية — الفعل: تعاون — الفاعل: التلاميذ",qen:"Type and parts? “The pupils worked together cleaning the class.”",aen:"Verb sentence — verb: تعاون — doer: التلاميذ",keys:["فعلية", "تعاون", "التلاميذ"]},
{tag:"نوع الجملة",q:"الطالبان حريصان على التفوق.",a:"اسمية — المبتدأ: الطالبان — الخبر: حريصان",qen:"Type and parts? “The two students are keen to excel.”",aen:"Noun sentence — subject: الطالبان — news: حريصان",keys:["اسمية", "الطالبان", "حريصان"]},
{tag:"نوع الجملة",q:"نظّف العامل الحديقة.",a:"فعلية — الفعل: نظّف — الفاعل: العامل",qen:"Type and parts? “The worker cleaned the garden.”",aen:"Verb sentence — verb: نظّف — doer: العامل",keys:["فعلية", "نظّف", "العامل"]},
{tag:"نوع الجملة",q:"يصوم المسلمون شهر رمضان.",a:"فعلية — الفعل: يصوم — الفاعل: المسلمون",qen:"Type and parts? “Muslims fast the month of Ramadan.”",aen:"Verb sentence — verb: يصوم — doer: المسلمون",keys:["فعلية", "يصوم", "المسلمون"]},
{tag:"رتّب",q:"المجتهد - حريص - دراسته - على - الطالب",a:"الطالب المجتهد حريص على دراسته.",qen:"Put the words in order to make a correct NOUN sentence.",aen:"The hard-working student is keen on his studies.",keys:["الطالب", "المجتهد", "حريص"]},
{tag:"رتّب",q:"متفتحة - في - الربيع - الزهور",a:"الزهور متفتحة في الربيع.",qen:"Put the words in order to make a correct NOUN sentence.",aen:"The flowers are open in spring.",keys:["الزهور", "متفتحة", "الربيع"]},
{tag:"رتّب",q:"البحار - على - مياه - نظافة - البحر - حرص",a:"حرص البحار على نظافة مياه البحر.",qen:"Put the words in order to make a correct VERB sentence.",aen:"The sailor cared about keeping the sea water clean.",keys:["حرص", "البحار", "نظافة"]},
{tag:"رتّب",q:"في - عاد - المساء - المسافران",a:"عاد المسافران في المساء.",qen:"Put the words in order to make a correct VERB sentence.",aen:"The two travellers came back in the evening.",keys:["عاد", "المسافران", "المساء"]},
{tag:"مبتدأ وخبر",q:"المعلم حريص على طلابه.",a:"المبتدأ: المعلم — الخبر: حريص",qen:"Underline the subject (one line) and the news (two lines): “The teacher cares about his students.”",aen:"subject: المعلم — news: حريص",keys:["المعلم", "حريص"]},
{tag:"مبتدأ وخبر",q:"إكرام الضيف صفة حسنة.",a:"المبتدأ: إكرام — الخبر: صفة",qen:"Underline subject and news: “Honouring the guest is a good quality.”",aen:"subject: إكرام — news: صفة",keys:["إكرام", "صفة"]},
{tag:"مبتدأ وخبر",q:"الكذب صفة سيئة.",a:"المبتدأ: الكذب — الخبر: صفة",qen:"Underline subject and news: “Lying is a bad quality.”",aen:"subject: الكذب — news: صفة",keys:["الكذب", "صفة"]},
{tag:"فعل وفاعل",q:"بحث الطالب عن معنى الطموح.",a:"الفعل: بحث — الفاعل: الطالب",qen:"Underline the verb (one line) and the doer (two lines): “The student searched for the meaning of ambition.”",aen:"verb: بحث — doer: الطالب",keys:["بحث", "الطالب"]},
{tag:"فعل وفاعل",q:"لا يفسد المواطن الصالح مرافق وطنه.",a:"الفعل: يفسد — الفاعل: المواطن",qen:"Underline verb and doer: “A good citizen does not damage his country’s facilities.”",aen:"verb: يفسد — doer: المواطن",keys:["يفسد", "المواطن"]},
{tag:"الصورة",q:"عبّر عن الصورة بجملة اسمية وأخرى فعلية.",a:"الأولاد سعداء بالزراعة. / يزرع الأولاد الحديقة سعداء.",n:"Noun sentence starts with الأولاد; verb sentence starts with يزرع.",qen:"Describe the picture (children gardening) once with a noun sentence and once with a verb sentence.",aen:"The children are happy with farming. / The children plant the garden happily.",keys:["الأولاد سعداء", "يزرع الأولاد"]},
{tag:"صنّف",q:"ينشأ الكويتي على حب الخير.",a:"فعل: ينشأ — اسم: الكويتي، الخير — حرف: على",n:"حبّ is also a noun.",qen:"Sort the words of: “A Kuwaiti grows up loving good.” into noun / verb / particle.",aen:"verb: ينشأ — nouns: الكويتي، الخير (and حبّ) — particle: على",keys:["ينشأ", "الكويتي", "على"]},
{tag:"الأفعال",q:"اشكر - شكرت - يشكر: ضع كل فعل في مكانه.",a:"شكرتُ أمي على مساعدتي. / يشكرُ الطالب معلمته. / اشكرْ من يساعدك دائمًا.",qen:"Put each verb (اشكر / شكرت / يشكر) in the right sentence.",aen:"I thanked my mum… / The student thanks his teacher… / Thank whoever helps you…",keys:["شكرتُ", "يشكرُ", "اشكرْ"]},
{tag:"الفاعل",q:"اجعل (العصفور) و(المهندسان) فاعلًا في جملة.",a:"طار العصفور مغردًا. / يعمل المهندسان بجد.",qen:"Make العصفور and المهندسان the DOER (فاعل) in your own sentences.",aen:"The bird flew, singing. / The two engineers work hard.",keys:["طار العصفور", "يعمل المهندسان"]}
],
sets:[
{name:"اسمية أم فعلية",en:"Noun or verb sentence",items:[
{k:"mc",p:"What type of sentence?",big:"العامل مخلص في عمله.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة اسمية",why:"Starts with a noun: العامل."},
{k:"mc",p:"What type of sentence?",big:"الأسد حيوان مفترس.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة اسمية",why:"Starts with a noun: الأسد."},
{k:"mc",p:"What type of sentence?",big:"تعاون التلاميذ في تنظيف الفصل.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة فعلية",why:"Starts with a verb: تعاون."},
{k:"mc",p:"What type of sentence?",big:"الطالبان حريصان على التفوق.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة اسمية",why:"Starts with a noun: الطالبان."},
{k:"mc",p:"What type of sentence?",big:"نظّف العامل الحديقة.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة فعلية",why:"Starts with a verb: نظّف."},
{k:"mc",p:"What type of sentence?",big:"يصوم المسلمون شهر رمضان.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة فعلية",why:"Starts with a verb: يصوم."},
{k:"mc",p:"What type of sentence?",big:"الأولاد سعداء بالزراعة.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة اسمية"},
{k:"mc",p:"What type of sentence?",big:"يزرع الأولاد الحديقة سعداء.",opts:["جملة اسمية","جملة فعلية"],ans:"جملة فعلية"},
{k:"mc",p:"The 2 parts of a noun sentence are…",big:"ركنا الجملة الاسمية",opts:["المبتدأ والخبر","الفعل والفاعل"],ans:"المبتدأ والخبر"},
{k:"mc",p:"The 2 parts of a verb sentence are…",big:"ركنا الجملة الفعلية",opts:["الفعل والفاعل","المبتدأ والخبر"],ans:"الفعل والفاعل"}
]},
{name:"رتّب الكلمات",en:"Put the words in order",items:[
{k:"build",p:"Make a correct noun sentence",big:"المجتهد - حريص - دراسته - على - الطالب",ans:"الطالب المجتهد حريص على دراسته",why:"Start with the noun الطالب."},
{k:"build",p:"Make a correct noun sentence",big:"متفتحة - في - الربيع - الزهور",ans:"الزهور متفتحة في الربيع",why:"Start with the noun الزهور."},
{k:"build",p:"Make a correct verb sentence",big:"البحار - على - مياه - نظافة - البحر - حرص",ans:"حرص البحار على نظافة مياه البحر",why:"Start with the verb حرص."},
{k:"build",p:"Make a correct verb sentence",big:"في - عاد - المساء - المسافران",ans:"عاد المسافران في المساء",why:"Start with the verb عاد."},
{k:"build",p:"Make a noun sentence about the picture",big:"Children are happy with farming.",ans:"الأولاد سعداء بالزراعة",extra:"يزرع"},
{k:"build",p:"Make a verb sentence about the picture",big:"The children plant the garden happily.",ans:"يزرع الأولاد الحديقة سعداء",extra:"بالزراعة"}
]},
{name:"الأركان والكلمات",en:"Parts of the sentence",items:[
{k:"mc",p:"Find المبتدأ",big:"المعلم حريص على طلابه.",opts:["المعلم","حريص","طلابه"],ans:"المعلم"},
{k:"mc",p:"Find الخبر",big:"المعلم حريص على طلابه.",opts:["حريص","المعلم","على"],ans:"حريص"},
{k:"mc",p:"Find المبتدأ",big:"إكرام الضيف صفة حسنة.",opts:["إكرام","الضيف","حسنة"],ans:"إكرام"},
{k:"mc",p:"Find الخبر",big:"إكرام الضيف صفة حسنة.",opts:["صفة","إكرام","الضيف"],ans:"صفة"},
{k:"mc",p:"Find الخبر",big:"الكذب صفة سيئة.",opts:["صفة","الكذب","سيئة"],ans:"صفة"},
{k:"mc",p:"Find الفعل",big:"بحث الطالب عن معنى الطموح.",opts:["بحث","الطالب","معنى"],ans:"بحث"},
{k:"mc",p:"Find الفاعل",big:"بحث الطالب عن معنى الطموح.",opts:["الطالب","بحث","الطموح"],ans:"الطالب",why:"Who searched? The student."},
{k:"mc",p:"Find الفعل",big:"لا يفسد المواطن الصالح مرافق وطنه.",opts:["يفسد","لا","المواطن"],ans:"يفسد",why:"لا is a particle; the verb is يفسد."},
{k:"mc",p:"Find الفاعل",big:"لا يفسد المواطن الصالح مرافق وطنه.",opts:["المواطن","الصالح","وطنه"],ans:"المواطن"},
{k:"mc",p:"Noun, verb or particle?",big:"ينشأ",opts:["فعل","اسم","حرف"],ans:"فعل"},
{k:"mc",p:"Noun, verb or particle?",big:"الكويتي",opts:["اسم","فعل","حرف"],ans:"اسم"},
{k:"mc",p:"Noun, verb or particle?",big:"على",opts:["حرف","اسم","فعل"],ans:"حرف"},
{k:"mc",p:"Noun, verb or particle?",big:"الخير",opts:["اسم","فعل","حرف"],ans:"اسم"},
{k:"mc",p:"Choose the right verb",big:"___ أمي على مساعدتي.",opts:["شكرتُ","يشكرُ","اشكرْ"],ans:"شكرتُ",why:"I thanked (past) — شكرتُ."},
{k:"mc",p:"Choose the right verb",big:"___ الطالب معلمته.",opts:["يشكرُ","شكرتُ","اشكرْ"],ans:"يشكرُ",why:"The student thanks (present) — يشكرُ."},
{k:"mc",p:"Choose the right verb",big:"___ من يساعدك دائمًا.",opts:["اشكرْ","شكرتُ","يشكرُ"],ans:"اشكرْ",why:"An order: thank! — اشكرْ."},
{k:"mc",p:"Which sentence makes العصفور a فاعل?",big:"العصفور فاعل",opts:["طار العصفور مغردًا.","العصفور جميل.","رأيت العصفور."],ans:"طار العصفور مغردًا.",why:"Verb first, then the one who did it."}
]}
]
};
