const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const DOM={snd:"الأصوات والتهجئة",voc:"المفردات",rd:"القراءة",ls:"الاستماع",grm:"القواعد",wr:"الكتابة",sp:"التحدث"};
const ORDER=["snd","voc","rd","ls","grm","wr","sp"];
const LV={1:"تأسيسي",2:"أساسي",3:"متوسط",4:"متقدم"};
const PT={
 found:{n:"تأسيس شامل",d:"نبدأ من الأصوات والكلمات الأولى ونبني كل مهارة خطوة بخطوة حتى مستواك الدراسي."},
 rem:{n:"خطة علاجية",d:"نبدأ بالمهارات التي أخطأت فيها في الاختبار، ثم نراجع بقية المهارات."},
 enr:{n:"خطة إثراء",d:"مستواك جيد. نثبّت ما تعرفه ونضيف دروسًا أصعب من مستواك."}
};
const STAGES=["الابتدائية","المتوسطة","الثانوية","بالغ"];
const GRADES=[
 {id:"e1",n:"الأول",st:"الابتدائية",b:1},{id:"e2",n:"الثاني",st:"الابتدائية",b:1},{id:"e3",n:"الثالث",st:"الابتدائية",b:1},
 {id:"e4",n:"الرابع",st:"الابتدائية",b:2},{id:"e5",n:"الخامس",st:"الابتدائية",b:2},{id:"e6",n:"السادس",st:"الابتدائية",b:2},
 {id:"m1",n:"الأول",st:"المتوسطة",b:3},{id:"m2",n:"الثاني",st:"المتوسطة",b:3},{id:"m3",n:"الثالث",st:"المتوسطة",b:3},
 {id:"h1",n:"الأول",st:"الثانوية",b:4},{id:"h2",n:"الثاني",st:"الثانوية",b:4},{id:"h3",n:"الثالث",st:"الثانوية",b:4},
 {id:"a1",n:"مبتدئ",st:"بالغ",b:1},{id:"a2",n:"متوسط",st:"بالغ",b:3}
];
const gradeOf=id=>GRADES.find(g=>g.id===id)||GRADES[0];
const gname=g=>g.st==="بالغ"?"مستوى "+g.n:"الصف "+g.n+" "+(g.st==="الابتدائية"?"الابتدائي":g.st==="المتوسطة"?"المتوسط":"الثانوي");

/* ===== Lessons: id, skill, level, Arabic title, English title, explanation, examples [en, ar], video search, practice [question, options (first is correct), spoken text, passage] ===== */
const MODS=[];
function M(id,d,l,t,e,x,ex,y,pr){MODS.push({id,d,l,t,e,x,ex,y,pr})}
M("s1","snd",1,"أصوات الحروف","Letter Sounds","لكل حرف اسم وصوت. نقرأ بالصوت لا بالاسم: حرف b صوته /ب/ كما في ball.",[["a – apple","تفاحة"],["b – ball","كرة"],["c – cat","قطة"],["d – dog","كلب"],["f – fish","سمكة"],["m – moon","قمر"]],"phonics song letter sounds",[["بأي حرف تبدأ كلمة moon؟",["m","n","w"]],["استمع: بأي حرف تبدأ الكلمة؟",["d","b","p"],"dog"]]);
M("s2","snd",1,"الحروف الكبيرة والصغيرة","Capital and Small Letters","نكتب الحرف الكبير في أول الجملة وأول أسماء الأشخاص والمدن. أما داخل الكلمات فنكتب الحرف الصغير. وحرف I يُكتب كبيرًا دائمًا.",[["Ali","اسم شخص: حرف كبير"],["Riyadh","اسم مدينة: حرف كبير"],["I am happy.","I كبيرة دائمًا"],["apple","كلمة عادية: حرف صغير"]],"uppercase and lowercase letters for kids",[["ما الحرف الصغير لـ G؟",["g","q","j"]],["أي كتابة صحيحة؟",["Saudi Arabia","saudi arabia","SAudi arabia"]]]);
M("s3","snd",1,"الحروف المتحركة القصيرة","Short Vowels","الحروف المتحركة هي a e i o u. لكل منها صوت قصير: a في cat، e في pet، i في sit، o في hot، u في cup.",[["cat","قطة"],["pet","حيوان أليف"],["sit","يجلس"],["hot","حار"],["cup","كوب"]],"short vowel sounds",[["أكمل: c _ t (قطة)",["a","o","u"]],["أكمل: s _ n (شمس)",["u","a","i"]]]);
M("s4","snd",2,"حرف e الصامت","Long Vowels and Magic e","إذا جاء حرف e في آخر الكلمة فهو لا يُنطق، لكنه يجعل الحرف المتحرك قبله يُنطق باسمه: cap تصبح cape، وkit تصبح kite.",[["cake","كعكة"],["bike","دراجة"],["home","منزل"],["cute","لطيف"],["kite","طائرة ورقية"]],"magic e long vowels",[["أي كلمة فيها صوت متحرك طويل؟",["kite","kit","sit"]],["أضف e إلى hop لتصبح:",["hope","hopp","hoop"]]]);
M("s5","snd",2,"الحروف الساكنة المتجاورة","Consonant Blends","حرفان ساكنان متتاليان يُنطق كل منهما: st في stop، وfr في frog، وsn في snake.",[["stop","قف"],["snake","ثعبان"],["frog","ضفدع"],["flag","علم"],["plant","نبتة"]],"consonant blends phonics",[["أكمل: __ag (علم)",["fl","pl","bl"]],["أكمل: __ake (ثعبان)",["sn","sm","sw"]]]);
M("s6","snd",2,"حرفان بصوت واحد","Digraphs: sh ch th ph wh","حرفان يصنعان صوتًا جديدًا: sh صوت /ش/، وch صوت /تش/، وth صوت /ث/ أو /ذ/، وph صوت /ف/.",[["ship","سفينة"],["chips","بطاطس"],["three","ثلاثة"],["phone","هاتف"],["whale","حوت"]],"digraphs sh ch th phonics",[["أكمل: __ip (سفينة)",["sh","ch","th"]],["أكمل: __one (هاتف)",["ph","wh","sh"]]]);
M("s7","snd",3,"أزواج الحروف المتحركة","Vowel Teams","بعض الحروف المتحركة تأتي معًا بصوت واحد طويل: ai في rain، وee في tree، وoa في boat، وea في beach.",[["rain","مطر"],["tree","شجرة"],["boat","قارب"],["beach","شاطئ"],["bee","نحلة"]],"vowel teams ai ee oa ea",[["أكمل: r__n (مطر)",["ai","oa","ee"]],["أي كلمة فيها صوت oa؟",["boat","bat","bit"]]]);
M("s8","snd",4,"المقاطع والنبر","Syllables and Stress","نقسم الكلمة إلى مقاطع، ولكل مقطع صوت متحرك. ونضغط على مقطع واحد أكثر من غيره: PEN-cil وba-NA-na.",[["pencil","pen-cil: مقطعان"],["banana","ba-na-na: ثلاثة مقاطع"],["teacher","tea-cher: مقطعان"],["computer","com-pu-ter: ثلاثة مقاطع"]],"syllables and word stress",[["كم مقطعًا في كلمة banana؟",["3","2","4"]],["كم مقطعًا في كلمة pencil؟",["2","1","3"]]]);

M("v1","voc",1,"الألوان والأرقام","Colors and Numbers","نبدأ بكلمات نراها كل يوم: ألوان الأشياء وأرقام من واحد إلى عشرين.",[["red","أحمر"],["blue","أزرق"],["green","أخضر"],["seven","سبعة"],["twelve","اثنا عشر"],["twenty","عشرون"]],"colors and numbers for beginners",[["ما معنى green؟",["أخضر","أحمر","أزرق"]],["ما العدد seven؟",["7","6","9"]]]);
M("v2","voc",1,"العائلة والبيت","Family and Home","كلمات عن أفراد العائلة وغرف البيت.",[["mother","أم"],["father","أب"],["brother","أخ"],["sister","أخت"],["kitchen","مطبخ"],["bedroom","غرفة نوم"]],"family members and rooms in the house english",[["ما معنى sister؟",["أخت","أخ","جدة"]],["أين نطبخ الطعام؟",["kitchen","bedroom","garden"]]]);
M("v3","voc",2,"روتين اليوم","Daily Routine","أفعال نستعملها لنصف يومنا من الاستيقاظ إلى النوم.",[["wake up","يستيقظ"],["brush my teeth","أنظف أسناني"],["eat breakfast","أتناول الفطور"],["go to school","أذهب إلى المدرسة"],["do homework","أحل الواجب"],["go to sleep","أنام"]],"daily routine english vocabulary",[["ما معنى wake up؟",["يستيقظ","ينام","يأكل"]],["أكمل: I ___ my homework.",["do","go","wake"]]]);
M("v4","voc",2,"الأضداد","Opposites","كل كلمة لها كلمة تعاكسها. نتعلمها معًا فيسهل حفظها.",[["big – small","كبير – صغير"],["hot – cold","حار – بارد"],["old – new","قديم – جديد"],["fast – slow","سريع – بطيء"],["happy – sad","سعيد – حزين"]],"opposite words english",[["ما عكس hot؟",["cold","warm","big"]],["ما عكس fast؟",["slow","quick","small"]]]);
M("v5","voc",3,"البادئات un و re","Prefixes: un- and re-","نضيف un في أول الكلمة لنعكس معناها، ونضيف re لنقول إن الفعل يحدث مرة أخرى.",[["happy → unhappy","غير سعيد"],["lock → unlock","يفتح القفل"],["write → rewrite","يكتب مرة أخرى"],["play → replay","يعيد اللعب"]],"prefixes un re english",[["ما عكس happy بإضافة un؟",["unhappy","rehappy","dishappy"]],["ما معنى rewrite؟",["يكتب مرة أخرى","يمحو","يقرأ"]]]);
M("v6","voc",4,"المرادفات من السياق","Synonyms and Context","المرادفات كلمات لها معنى قريب. نخمّن معنى الكلمة الجديدة من الجملة التي حولها.",[["huge = enormous","ضخم"],["tired = exhausted","متعب جدًا"],["fast = rapid","سريع"],["begin = start","يبدأ"]],"synonyms english vocabulary",[["مرادف enormous؟",["huge","tiny","quiet"]],["معنى exhausted؟",["متعب جدًا","سعيد جدًا","جائع"]]]);

M("r1","rd",1,"قراءة جمل بسيطة","Reading Simple Sentences","نقرأ كل كلمة بأصواتها، ثم نجمع الكلمات في جملة ونفهم معناها.",[["The cat sat on the mat.","القطة جلست على الحصيرة"],["I see a red hat.","أرى قبعة حمراء"],["A dog ran.","ركض كلب"]],"reading simple sentences for beginners",[["أين جلست القطة؟",["on the mat","on the bed","in the box"],null,"The cat sat on the mat."],["ما لون القبعة؟",["red","blue","black"],null,"I see a red hat."]]);
M("r2","rd",1,"الكلمات الشائعة","Sight Words","كلمات كثيرة التكرار مثل the و is و and. نحفظها بالنظر لأنها تساعدنا على القراءة بسرعة.",[["the","أداة تعريف"],["is","هو، هي (يكون)"],["and","و"],["you","أنت"],["to","إلى"]],"sight words for beginners",[["أي كلمة تعني \"و\"؟",["and","the","is"]],["أكمل: This ___ a pen.",["is","and","to"]]]);
M("r3","rd",2,"من وماذا وأين","Who, What, Where","نقرأ النص ثم نبحث فيه عن إجابة السؤال: من؟ ماذا؟ أين؟ متى؟",[["Who?","من؟"],["What?","ماذا؟"],["Where?","أين؟"],["When?","متى؟"]],"reading comprehension who what where",[["من يمشي إلى المدرسة؟",["Omar","Sara","Ali"],null,"Omar wakes up at six. He eats breakfast and walks to school."],["متى يستيقظ عمر؟",["At six","At nine","At noon"],null,"Omar wakes up at six. He eats breakfast and walks to school."]]);
M("r4","rd",3,"الفكرة الرئيسية","Main Idea","الفكرة الرئيسية هي ما يدور حوله النص كله. باقي الجمل تعطي تفاصيل تدعمها.",[["Main idea","الفكرة الرئيسية"],["Detail","تفصيل يدعم الفكرة"],["Topic","موضوع النص"]],"main idea reading skill",[["ما الفكرة الرئيسية؟",["Cats are good pets.","Cats are loud.","Families have dogs."],null,"Cats are good pets. They are clean and quiet. Many families love them."],["ما الفكرة الرئيسية؟",["Fruits are good for our body.","Apples are red.","Oranges are sweet."],null,"Fruits help our body. Apples give us energy, and oranges give us vitamin C."]]);
M("r5","rd",4,"الاستنتاج","Making Inferences","أحيانًا لا يقول النص الجواب صراحة. نجمع الأدلة من النص مع ما نعرفه لنستنتج.",[["dark clouds + umbrella","قد تمطر"],["yawn + night","نعسان"],["smile + gift","سعيد"]],"making inferences reading",[["ماذا نستنتج؟",["It may rain.","It is very hot.","Huda is sleeping."],null,"Huda looked at the dark clouds and took her umbrella."],["كيف يشعر علي؟",["sleepy","hungry","angry"],null,"Ali yawned and rubbed his eyes. It was ten at night."]]);

M("l1","ls",1,"تمييز الأصوات المتشابهة","Minimal Pairs","كلمات تختلف في صوت واحد فقط مثل ship وsheep. نستمع جيدًا للصوت المتحرك.",[["ship","سفينة"],["sheep","خروف"],["bad","سيئ"],["bed","سرير"],["cat","قطة"],["cut","يقطع"]],"minimal pairs listening english",[["استمع: ماذا سمعت؟",["sheep","ship","shop"],"sheep"],["استمع: ماذا سمعت؟",["bed","bad","bid"],"bed"]]);
M("l2","ls",2,"تنفيذ التعليمات","Following Instructions","في الصف نسمع تعليمات قصيرة مثل Open your book. نركز على الفعل ثم على الشيء المطلوب.",[["Open your book.","افتح كتابك"],["Stand up.","قف"],["Close the door.","أغلق الباب"],["Sit down.","اجلس"]],"classroom instructions english listening",[["استمع: ماذا طُلب منك؟",["Close the door.","Open the door.","Open the window."],"Close the door."],["استمع: ماذا طُلب منك؟",["Take out your pencil.","Take out your book.","Sit on your chair."],"Take out your pencil."]]);
M("l3","ls",3,"حوارات قصيرة","Short Dialogues","نستمع إلى حوار بين شخصين، ثم نبحث عن المعلومة: الوقت، المكان، أو الطلب.",[["half past three","الثالثة والنصف"],["quarter past two","الثانية والربع"],["some milk, please","بعض الحليب من فضلك"]],"short english dialogues listening practice",[["استمع: كم الساعة؟",["3:30","3:15","2:30"],"What time is it? It is half past three."],["استمع: ماذا طلب الشخص الثاني؟",["Milk","Bread","Nothing"],"I'm going to the market. Do you need anything? Yes, some milk, please."]]);
M("l4","ls",4,"التقاط التفاصيل","Listening for Details","نركز على الأرقام والأيام والأوقات، ونكتبها أثناء الاستماع.",[["Thursday","الخميس"],["nine thirty","التاسعة والنصف"],["five five two","552"]],"listening for details english numbers days times",[["استمع: ما الرقم؟",["552 819","525 819","552 918"],"My phone number is five five two, eight one nine."],["استمع: متى الاجتماع؟",["Thursday at 9:30","Tuesday at 9:30","Thursday at 3:30"],"The meeting is on Thursday at nine thirty."]]);

M("g1","grm",1,"فعل الكينونة","To Be: am, is, are","نستعمل am مع I، وis مع he وshe وit، وare مع we وyou وthey.",[["I am a student.","أنا طالب"],["She is happy.","هي سعيدة"],["They are friends.","هم أصدقاء"],["We are in class.","نحن في الصف"]],"verb to be am is are english",[["She ___ a teacher.",["is","am","are"]],["They ___ at home.",["are","is","am"]]]);
M("g2","grm",1,"الجمع والإشارة","Plurals, This and That","نضيف s للجمع، وes بعد x وsh وch. بعض الكلمات شاذة مثل child. نستعمل this للقريب وthat للبعيد.",[["book → books","كتب"],["box → boxes","صناديق"],["child → children","أطفال"],["This is my pen.","هذا قلمي (قريب)"],["That is a bus.","تلك حافلة (بعيدة)"]],"plural nouns this that english",[["ما جمع box؟",["boxes","boxs","boxen"]],["كتاب قريب مني: ___ is my book.",["This","That","These"]]]);
M("g3","grm",2,"المضارع البسيط","Present Simple","نستعمله للعادات والحقائق. نضيف s للفعل مع he وshe وit. وننفي بـ don't أو doesn't.",[["I play football.","ألعب كرة القدم"],["He plays football.","هو يلعب كرة القدم"],["She doesn't like tea.","هي لا تحب الشاي"],["Do you study?","هل تدرس؟"]],"present simple tense english",[["He ___ to school every day.",["goes","go","going"]],["She ___ like coffee.",["doesn't","don't","isn't"]]]);
M("g4","grm",2,"المضارع المستمر","Present Continuous","نستعمله لما يحدث الآن: am أو is أو are ثم الفعل مع ing.",[["I am reading.","أنا أقرأ الآن"],["She is cooking.","هي تطبخ الآن"],["They are playing.","هم يلعبون الآن"]],"present continuous tense english",[["Look! The baby ___.",["is sleeping","sleeps","sleep"]],["We ___ studying now.",["are","is","do"]]]);
M("g5","grm",3,"الماضي البسيط","Past Simple","نضيف ed للأفعال المنتظمة، وبعض الأفعال لها صيغة خاصة: go تصبح went، وeat تصبح ate.",[["I played.","لعبت"],["She went home.","ذهبت إلى البيت"],["We ate lunch.","تناولنا الغداء"],["Did you see it?","هل رأيته؟"]],"past simple tense regular irregular verbs",[["Yesterday we ___ to the park.",["went","go","goes"]],["He ___ football last week.",["played","plays","play"]]]);
M("g6","grm",3,"المقارنة","Comparatives","نقارن بين شيئين: نضيف er للكلمات القصيرة، ونستعمل more للكلمات الطويلة، ثم than.",[["Ali is taller than Omar.","علي أطول من عمر"],["This book is more interesting than that one.","هذا الكتاب أمتع من ذاك"],["Today is better than yesterday.","اليوم أفضل من أمس"]],"comparative adjectives english",[["My car is ___ than yours.",["faster","more fast","fastest"]],["This lesson is ___ than the last one.",["more difficult","difficulter","most difficult"]]]);
M("g7","grm",4,"المستقبل","Future: will and going to","نستعمل will للقرارات والتوقعات، وgoing to للخطط ولما نرى أدلته الآن.",[["I will call you.","سأتصل بك"],["She is going to travel.","هي ستسافر (خطة)"],["It will rain tomorrow.","ستمطر غدًا"]],"future will going to english",[["Look at the clouds! It ___ rain.",["is going to","did","was"]],["I think she ___ win.",["will","wills","did"]]]);
M("g8","grm",4,"جمل الشرط","Conditionals","في الشرط الأول: If مع المضارع ثم will. وفي الثاني: If مع الماضي ثم would، لموقف غير حقيقي.",[["If it rains, we will stay home.","إذا أمطرت سنبقى في البيت"],["If I had more time, I would travel.","لو كان لدي وقت أكثر لسافرت"]],"first and second conditional english",[["If it rains, we ___ at home.",["will stay","stayed","staying"]],["If I ___ more time, I would travel.",["had","have","will have"]]]);

M("w1","wr",1,"تهجئة الكلمات","Spelling Simple Words","نكتب الكلمة بعد أن ننطقها صوتًا صوتًا: s-u-n تصبح sun.",[["c-a-t","cat"],["s-u-n","sun"],["b-e-d","bed"],["s-c-h-o-o-l","school"]],"spelling simple words english",[["رتّب الحروف: n-s-u",["sun","nus","snu"]],["كيف تُكتب كلمة \"مدرسة\"؟",["school","scool","skool"]]]);
M("w2","wr",1,"الحرف الكبير والنقطة","Capital Letters and Full Stops","تبدأ الجملة بحرف كبير وتنتهي بنقطة. وإذا كانت سؤالًا ننهيها بعلامة استفهام.",[["My name is Ali.","جملة خبرية"],["Where is Sara?","سؤال"],["I like Riyadh.","اسم مدينة بحرف كبير"]],"capital letters and full stops",[["أي جملة صحيحة؟",["My name is Ali.","my name is Ali","My name is ali"]],["ما الذي ينقص: She is my friend",[".","?","!"]]]);
M("w3","wr",2,"ترتيب الجملة","Sentence Word Order","الترتيب في الجملة الإنجليزية: الفاعل ثم الفعل ثم المفعول.",[["Sara eats apples.","سارة تأكل التفاح"],["He goes to school.","هو يذهب إلى المدرسة"],["I like tea.","أحب الشاي"]],"english sentence word order subject verb object",[["رتّب: apples / eats / Sara",["Sara eats apples.","Eats Sara apples.","Apples Sara eats."]],["أي جملة مرتبة؟",["I like tea.","Like I tea.","Tea like I."]]]);
M("w4","wr",3,"كلمات الربط","Linking Words","نربط الجمل بـ and للإضافة، وbut للاختلاف، وbecause لذكر السبب، وso للنتيجة.",[["I like tea and coffee.","شاي وقهوة"],["I am tired but happy.","متعب لكن سعيد"],["I stayed home because it rained.","بقيت لأنها أمطرت"],["It rained, so I stayed home.","أمطرت، لذلك بقيت"]],"linking words and but because so english",[["I was hungry, ___ I ate.",["so","but","because"]],["She passed the test ___ she studied hard.",["because","but","or"]]]);
M("w5","wr",4,"كتابة رسالة قصيرة","Writing a Short Email","الرسالة لها تحية ثم فقرة ثم خاتمة. نختار لغة مناسبة لمن نكتب له.",[["Dear Mr. Khalid,","تحية رسمية"],["I hope you are well.","أتمنى أنك بخير"],["Thank you for your help.","شكرًا لمساعدتك"],["Best regards,","مع أطيب التحيات"]],"how to write a short email english",[["أي افتتاحية مناسبة لرسالة رسمية؟",["Dear Mr. Khalid,","Hey dude,","Yo!"]],["أي ختام مناسب؟",["Best regards,","See ya,","Bye bye lol"]]]);

M("p1","sp",1,"التحيات","Greetings","نبدأ الحديث بتحية مناسبة للوقت، ونسأل عن الحال.",[["Hello!","مرحبًا"],["Good morning!","صباح الخير"],["Good evening!","مساء الخير"],["How are you?","كيف حالك؟"],["I'm fine, thank you.","بخير، شكرًا"]],"english greetings for beginners",[["تحية الصباح؟",["Good morning!","Good night!","Goodbye!"]],["How are you؟ أفضل جواب؟",["I'm fine, thank you.","My name is Ali.","See you."]]]);
M("p2","sp",1,"تعريف النفس","Introducing Yourself","نقول اسمنا وعمرنا وبلدنا بجمل قصيرة.",[["My name is Ali.","اسمي علي"],["I am ten years old.","عمري عشر سنوات"],["I am from Saudi Arabia.","أنا من السعودية"],["Nice to meet you.","سررت بلقائك"]],"introduce yourself in english",[["كيف تقول \"اسمي علي\"؟",["My name is Ali.","I am Ali name.","Name Ali my."]],["How old are you؟ أفضل جواب؟",["I am ten years old.","I am from Riyadh.","I am a teacher."]]]);
M("p3","sp",2,"طرح الأسئلة","Asking Questions","كلمات السؤال: What للشيء، Where للمكان، When للوقت، Who للشخص، Why للسبب، How للكيفية.",[["What is your name?","ما اسمك؟"],["Where do you live?","أين تسكن؟"],["When is the class?","متى الحصة؟"],["Why are you late?","لماذا تأخرت؟"]],"wh questions english what where when who why how",[["تسأل عن المكان:",["Where do you live?","Who do you live?","When do you live?"]],["تسأل عن السبب:",["Why are you sad?","Where are you sad?","Who are you sad?"]]]);
M("p4","sp",3,"الطلبات المهذبة","Polite Requests","نستعمل Could you وMay I وPlease لنطلب بأدب، ونرد بـ You're welcome بعد الشكر.",[["Could you help me, please?","هل يمكنك مساعدتي؟"],["May I come in?","هل أستطيع الدخول؟"],["Excuse me.","عذرًا"],["You're welcome.","على الرحب والسعة"]],"polite requests english could you may i",[["تريد أن تطلب إعادة الكلام بأدب:",["Could you repeat that, please?","Repeat that now.","What?"]],["Thank you! الرد المناسب؟",["You're welcome.","Excuse me.","Good night."]]]);
M("p5","sp",4,"التعبير عن الرأي","Giving Opinions","نعبّر عن رأينا بعبارات مثل In my opinion وI think، ونذكر السبب بـ because.",[["In my opinion, it is useful.","في رأيي هو مفيد"],["I think so.","أعتقد ذلك"],["I agree with you.","أوافقك"],["I disagree because...","لا أوافق لأن..."]],"giving opinions in english",[["أي عبارة تعبر عن رأيك؟",["In my opinion, it is useful.","It useful in me.","My opinion is in useful."]],["للموافقة نقول:",["I agree with you.","I am agree you.","I agreeing."]]]);

/* ===== Placement test: 2 questions per skill ===== */
const T=[
 {d:"snd",l:1,q:"بأي حرف تبدأ كلمة fish؟",o:["f","s","h"]},
 {d:"snd",l:2,q:"أي كلمة تبدأ بصوت /ش/؟",o:["ship","chip","thin"]},
 {d:"voc",l:1,q:"ما معنى apple؟",o:["تفاحة","برتقالة","موزة"]},
 {d:"voc",l:2,q:"ما عكس كلمة big؟",o:["small","tall","long"]},
 {d:"rd",l:1,q:"أين الحقيبة؟",o:["on the desk","under the desk","in the car"],p:"Sara has a red bag. The bag is on the desk."},
 {d:"rd",l:3,q:"لماذا بقيت هدى في المكتبة؟",o:["to finish her project","to meet friends","to borrow a book"],p:"Although the library closes at five, Huda stayed until it closed to finish her project."},
 {d:"ls",l:1,q:"استمع: ماذا سمعت؟",o:["cat","cut","cot"],s:"cat"},
 {d:"ls",l:2,q:"استمع: ماذا سمعت؟",o:["She goes to school every day.","She goes to the shop every day.","He goes to school every day."],s:"She goes to school every day."},
 {d:"grm",l:1,q:"أكمل: She ___ a student.",o:["is","am","are"]},
 {d:"grm",l:3,q:"أكمل: Yesterday we ___ to the park.",o:["went","go","goes"]},
 {d:"wr",l:1,q:"أي جملة مكتوبة بشكل صحيح؟",o:["My brother likes pizza.","my brother likes pizza","My brother like pizza."]},
 {d:"wr",l:2,q:"رتّب الكلمات: school / to / goes / He",o:["He goes to school.","Goes school he to.","School to he goes."]},
 {d:"sp",l:1,q:"كيف تحيّي شخصًا في الصباح؟",o:["Good morning!","Good night!","Goodbye!"]},
 {d:"sp",l:3,q:"تريد من شخص أن يعيد كلامه بأدب. ماذا تقول؟",o:["Could you repeat that, please?","Repeat that now.","I am repeat."]}
];
/* ===== Shared state ===== */
const PERSIST=["name","stage","grade","plan","pace","done","acc","ex","tests","joined","last","ll"];
const blank=()=>({step:"welcome",name:"",stage:"الابتدائية",grade:"e1",qi:0,ans:{},plan:null,pace:5,done:{},acc:{},ex:{},tests:[],joined:0,last:0,ll:""});
let PERIOD=30;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hash=s=>{let h=0;for(const c of String(s)){h=(Math.imul(h,31)+c.charCodeAt(0))>>>0}return h};
function shuf(opts,seed){const a=opts.slice();let h=hash(seed);for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const isAr=t=>/[؀-ۿ]/.test(t);
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2400)}
function say(txt){
  try{
    if(!window.speechSynthesis)throw 0;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(txt);u.lang="en-US";u.rate=.85;speechSynthesis.speak(u);
  }catch(e){toast("الصوت غير متاح في هذا المتصفح")}
}
const speakOf=t=>t.includes(" – ")?t.split(" – ").pop():t.includes(" → ")?t.split(" → ").pop():t;
/* ===== Dates ===== */
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const sunday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-x.getDay());return x};
const LOC="ar-u-ca-gregory-nu-latn";
function fd(t,o){try{return new Date(t).toLocaleDateString(LOC,o)}catch(e){return ymd(new Date(t))}}
const ago=n=>n<=0?"اليوم":n===1?"أمس":n===2?"منذ يومين":n<=10?"منذ "+n+" أيام":"منذ "+n+" يومًا";
/* ===== Student record ===== */
function calcTest(ans){
  const d={};ORDER.forEach(k=>d[k]=[0,0]);
  T.forEach((q,i)=>{d[q.d][1]++;if(ans[i]===q.o[0])d[q.d][0]++});
  return {at:Date.now(),c:ORDER.reduce((a,k)=>a+d[k][0],0),n:T.length,d,a:T.map((q,i)=>ans[i]||"")};
}
function normalize(st){
  st.tests=Array.isArray(st.tests)?st.tests:[];
  st.done=st.done&&typeof st.done==="object"?st.done:{};
  st.acc=st.acc&&typeof st.acc==="object"?st.acc:{};
  st.ex=st.ex&&typeof st.ex==="object"?st.ex:{};
  if(!st.tests.length&&st.ans&&Object.keys(st.ans).length>=T.length){const t=calcTest(st.ans);t.at=st.last||Date.now();st.tests.push(t)}
  return st;
}
function scOf(st){
  const t=st.tests[st.tests.length-1];if(!t)return null;
  const d={};let c=0;
  ORDER.forEach(k=>{const a=(t.d&&t.d[k])||[0,2];d[k]={c:a[0],n:a[1]};c+=a[0]});
  const pct=c/t.n;
  return {d,c,n:t.n,pct,rec:pct<.5?"found":pct<.8?"rem":"enr",at:t.at};
}
function buildPlan(st){
  const sc=scOf(st);if(!sc)return [];
  const b=gradeOf(st.grade).b,kind=st.plan||sc.rec;
  const idx=m=>MODS.indexOf(m);
  const byLvl=(x,y)=>x.l-y.l||ORDER.indexOf(x.d)-ORDER.indexOf(y.d)||idx(x)-idx(y);
  if(kind==="found")return MODS.filter(m=>m.l<=b).sort(byLvl);
  if(kind==="rem"){
    const weak=ORDER.filter(k=>sc.d[k].c<sc.d[k].n).sort((x,y)=>sc.d[x].c/sc.d[x].n-sc.d[y].c/sc.d[y].n);
    const pool=MODS.filter(m=>m.l<=b);
    const first=pool.filter(m=>weak.includes(m.d)).sort((x,y)=>weak.indexOf(x.d)-weak.indexOf(y.d)||x.l-y.l||idx(x)-idx(y));
    return first.concat(pool.filter(m=>!weak.includes(m.d)).sort(byLvl));
  }
  const top=Math.min(4,b+1);
  return MODS.filter(m=>m.l>=b&&m.l<=top).sort(byLvl).concat(MODS.filter(m=>m.l<b).sort(byLvl));
}
function pstats(st){
  const list=buildPlan(st),ids=new Set(list.map(m=>m.id));
  const dn=Object.keys(st.done).filter(k=>ids.has(k)).length;
  return {list,n:list.length,dn,pct:list.length?Math.round(dn/list.length*100):0};
}
const cutStr=()=>PERIOD?ymd(new Date(Date.now()-PERIOD*864e5)):"";
function doneIn(st){
  const c=cutStr();
  return Object.entries(st.done).filter(([k,v])=>!c||(typeof v==="string"&&v>=c));
}
function status(st){
  if(!st.tests.length)return {k:(st.joined||st.last)?"لم يبدأ":"لم يدخل بعد",c:"bad",days:null};
  const days=Math.floor((Date.now()-st.last)/864e5);
  return days<=7?{k:"نشط",c:"on",days}:days<=14?{k:"متأخر",c:"mid",days}:{k:"متوقف",c:"bad",days};
}
function weekly(st){
  const s0=sunday(new Date()),out=[];
  for(let i=7;i>=0;i--){const d=new Date(s0);d.setDate(d.getDate()-7*i);out.push({k:ymd(d),d,n:0})}
  Object.values(st.done).forEach(v=>{
    if(typeof v!=="string")return;
    const p=v.split("-").map(Number);
    const o=out.find(x=>x.k===ymd(sunday(new Date(p[0],p[1]-1,p[2]))));if(o)o.n++;
  });
  return out;
}
/* Progress over time: shared by the student's own tab and the teacher's detail page */
const PLBL={7:"7 أيام",30:"30 يومًا",0:"الكل"};
const periodSeg=()=>`<div class="seg" role="group" aria-label="الفترة">${[7,30,0].map(v=>`<button type="button" aria-pressed="${PERIOD===v}" data-act="period" data-v="${v}">${PLBL[v]}</button>`).join("")}</div>`;
function pbody(st){
  const ps=pstats(st),inP=doneIn(st),dates=new Set(inP.map(x=>x[1]).filter(v=>typeof v==="string"));
  const sc=scOf(st),wk=weekly(st),mx=Math.max(1,...wk.map(w=>w.n));
  const ts=st.tests;
  const tiles=`<div class="tiles">
    <div class="tile"><b class="num">${inP.length}</b><span class="small muted">دروس منجزة في الفترة</span></div>
    <div class="tile"><b class="num">${dates.size}</b><span class="small muted">أيام نشاط في الفترة</span></div>
    <div class="tile"><b class="num">${ps.pct}%</b><span class="small muted">إنجاز الخطة (${ps.dn} من ${ps.n})</span></div>
    <div class="tile"><b class="num">${sc?sc.c+"/"+sc.n:"–"}</b><span class="small muted">آخر اختبار</span></div></div>`;
  const chart=`<section class="card"><h3>الدروس المنجزة أسبوعيًا</h3>
    <div class="wkc" role="img" aria-label="عدد الدروس المنجزة في كل أسبوع من آخر 8 أسابيع">${wk.map((w,i)=>`<div class="wk ${i===7?"cur":""}"><b class="num">${w.n}</b><i style="height:${Math.max(3,w.n/mx*88)}px"></i><span>${fd(w.d,{day:"numeric",month:"short"})}</span></div>`).join("")}</div>
    <p class="small muted">كل عمود أسبوع يبدأ من يوم الأحد.</p></section>`;
  const hist=ts.length?`<section class="card"><h3>نتائج الاختبارات</h3>
    <div class="stack">${ts.slice().reverse().map((t,i,a)=>{const pr=a[i+1];const dl=pr?t.c-pr.c:null;return `<div class="hrow"><span>${fd(t.at,{day:"numeric",month:"long",year:"numeric"})}</span><b class="num">${t.c}/${t.n}</b><span class="pill en ${dl==null?"":dl>0?"on":dl<0?"bad":""}">${dl==null?"الأول":dl>0?"+"+dl:dl<0?dl:"="}</span></div>`}).join("")}</div>
    ${ts.length<2?`<p class="small muted">أعد الاختبار بعد أسبوعين إلى أربعة أسابيع لتقارن مستواك بهذه النتيجة.</p>`:""}</section>`:`<section class="card"><h3>نتائج الاختبارات</h3><p class="muted">لا توجد نتائج بعد.</p></section>`;
  let skills="";
  if(sc){
    const f=ts[0],l=ts[ts.length-1];
    skills=ts.length>1?`<section class="card"><h3>المهارات: أول اختبار وآخر اختبار</h3>
      <div class="cmp head small muted"><span>المهارة</span><span>الأول</span><span>الأخير</span><span></span></div>
      ${ORDER.map(k=>{const a=f.d[k]||[0,2],b=l.d[k]||[0,2];const dl=b[0]/b[1]-a[0]/a[1];return `<div class="cmp"><span>${DOM[k]}</span><span class="num">${a[0]}/${a[1]}</span><span class="num">${b[0]}/${b[1]}</span><span class="${dl>0?"up":dl<0?"down":"muted"}">${dl>0?"▲":dl<0?"▼":"="}</span></div>`}).join("")}</section>`
    :`<section class="card"><h3>المهارات في الاختبار</h3><div class="stack">${ORDER.map(k=>{const p=sc.d[k].c/sc.d[k].n;return `<div class="dom"><span>${DOM[k]}</span><div class="bar"><i class="${p===0?"low":p<1?"mid":""}" style="width:${Math.max(p*100,6)}%"></i></div><span class="num muted">${sc.d[k].c}/${sc.d[k].n}</span></div>`}).join("")}</div></section>`;
  }
  const am={};ORDER.forEach(k=>am[k]=[0,0]);
  Object.entries(st.acc).forEach(([id,v])=>{const m=MODS.find(x=>x.id===id);if(m&&Array.isArray(v)){am[m.d][0]+=v[0];am[m.d][1]+=v[1]}});
  const accRows=ORDER.filter(k=>am[k][1]>0);
  const acc=accRows.length?`<section class="card"><h3>دقة التمارين</h3><div class="stack">${accRows.map(k=>{const p=am[k][0]/am[k][1];return `<div class="dom"><span>${DOM[k]}</span><div class="bar"><i class="${p<.5?"low":p<.8?"mid":""}" style="width:${Math.max(p*100,6)}%"></i></div><span class="num muted">${Math.round(p*100)}%</span></div>`}).join("")}</div></section>`:"";
  return `<div class="row sb"><span class="lbl small">الفترة</span></div>${periodSeg()}${tiles}${chart}${hist}${skills}${acc}`;
}

/* ===== Server API (Supabase RPC) ===== */
async function rpc(fn,args,keepalive){
  const C=window.APP_CONFIG||{};
  if(!C.SUPABASE_URL||!C.SUPABASE_ANON_KEY||/YOUR/.test(C.SUPABASE_URL))throw new Error("config");
  const r=await fetch(C.SUPABASE_URL.replace(/\/+$/,"")+"/rest/v1/rpc/"+fn,{method:"POST",keepalive:!!keepalive,
    headers:{"apikey":C.SUPABASE_ANON_KEY,"Content-Type":"application/json"},body:JSON.stringify(args||{})});
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok){const e=new Error((j&&j.message)||"http "+r.status);e.status=r.status;throw e}
  return j;
}
const pickOf=o=>{const r={};PERSIST.forEach(k=>r[k]=o[k]);return r};
const lastL=st=>{const m=MODS.find(x=>x.id===st.ll);return m?"آخر درس: "+m.t:"لم يفتح دروسًا"};
const mark=ok=>ok?'<span class="up">✓</span>':'<span class="down">✗</span>';
