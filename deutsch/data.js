const LEVELS=[
{id:'S0',name:'Stage 0',sub:'First words and everyday basics: greet, order a coffee, numbers, time'},
{id:'F',name:'Foundations',sub:'Sounds, letters, numbers, greetings, sentence order, articles'},
{id:'A1',name:'A1',sub:'Beginner: first conversations'},
{id:'A2',name:'A2',sub:'Elementary: everyday life, past tense, work'},
{id:'B1',name:'B1',sub:'Intermediate: opinions, interviews, subordinate clauses'},
{id:'B2',name:'B2',sub:'Upper intermediate: formal, abstract, professional'}];
const P=(id,lvl,trk,t,note,text,o={})=>Object.assign({id,lvl,trk,t,note,items:text.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const x=l.split('|').map(s=>s.trim());return[x[0],x[1],x[3]||'',x[2]||'',x[4]||'']})},o);
const S0U=[
P('s0-greet','S0','core','First words: greetings and names',
`Day one: you can greet someone and say who you are before you learn any grammar. German has two ways to say "you": du (friends, family, children) and Sie (strangers, work, shops, doctors). Sie is always written with a capital S. When unsure, use Sie.
Learn each phrase as one block. Do not translate it word by word yet.`,
`Hallo!|Hello!|مرحبًا!
Guten Morgen!|Good morning!|صباح الخير!|Used until about 10 or 11 in the morning.|تُستخدم حتى العاشرة أو الحادية عشرة صباحًا تقريبًا.
Guten Tag!|Good day! (hello)|نهارك سعيد! (تحية نهارية)|The standard polite hello during the day.|التحية المهذبة المعتادة أثناء النهار.
Guten Abend!|Good evening!|مساء الخير!
Gute Nacht!|Good night!|تصبح على خير!|Only said when someone is going to bed.|تُقال فقط عندما يذهب أحد للنوم.
Wie geht es dir?|How are you? (informal)|كيف حالك؟ (لصديق)
Wie geht es Ihnen?|How are you? (formal)|كيف حالك؟ (بصيغة رسمية)|Ihnen is the formal "you". It starts with a capital letter.|Ihnen هي صيغة المجرور (Dativ) من ضمير المخاطب الرسمي Sie.
Mir geht es gut.|I am fine.|أنا بخير.
Es geht mir gut, danke.|I am fine, thank you.|أنا بخير، شكرًا.
Und dir?|And you? (informal)|وأنت؟
Und Ihnen?|And you? (formal)|وحضرتك؟
Nicht so gut.|Not so good.|لستُ بخير تمامًا.
Wie heißt du?|What is your name? (informal)|ما اسمك؟ (لصديق)
Wie heißen Sie?|What is your name? (formal)|ما اسمك؟ (بصيغة رسمية)
Ich heiße Ahmed.|My name is Ahmed.|اسمي أحمد.
Freut mich!|Nice to meet you!|تشرفت بمعرفتك!
Willkommen!|Welcome!|أهلًا وسهلًا!
Ja.|Yes.|نعم.
Nein.|No.|لا.
Tschüss!|Bye!|مع السلامة!|Informal goodbye.|وداع غير رسمي.
Auf Wiedersehen!|Goodbye!|إلى اللقاء!|The polite goodbye.|وداع مهذب.
Bis später!|See you later!|أراك لاحقًا!
Bis morgen!|See you tomorrow!|أراك غدًا!`,
{noteAr:`في اليوم الأول تستطيع أن تحيّي أحدًا وتعرّف بنفسك قبل أي قواعد. في الألمانية طريقتان لقول «أنت»: du للأصدقاء والعائلة والأطفال، وSie للغرباء والعمل والمحلات والأطباء. تُكتب Sie دائمًا بحرف S كبير. إذا شككت فاستخدم Sie.
احفظ كل عبارة ككتلة واحدة ولا تترجمها كلمة بكلمة الآن.`}),
P('s0-polite','S0','core','Polite phrases for shops and offices',
`These phrases open doors in a shop, an office or a hospital. Say Bitte and Danke often. Germans notice.
Entschuldigung gets someone's attention and also means "sorry" for a small thing. Es tut mir leid is a real apology.`,
`Danke!|Thank you!|شكرًا!
Danke schön!|Thank you very much!|شكرًا جزيلًا!
Vielen Dank!|Many thanks!|ألف شكر!
Bitte!|You are welcome! / Please|عفوًا! / من فضلك|Bitte means both "please" and "you are welcome".|كلمة Bitte تعني «من فضلك» و«عفوًا» معًا.
Bitte schön.|Here you are.|تفضّل.
Gern geschehen.|My pleasure.|على الرحب والسعة.
Kein Problem.|No problem.|لا مشكلة.
Entschuldigung!|Excuse me! / Sorry!|عفوًا! / آسف!
Es tut mir leid.|I am sorry.|أنا آسف.
Wie bitte?|Pardon? What did you say?|عفوًا؟ ماذا قلت؟
Noch einmal, bitte.|Once more, please.|مرة أخرى من فضلك.
Langsamer, bitte.|Slower, please.|أبطأ قليلًا من فضلك.
Einen Moment, bitte.|One moment, please.|لحظة من فضلك.
Ich verstehe.|I understand.|أنا أفهم.
Ich verstehe nicht.|I do not understand.|أنا لا أفهم.
Sprechen Sie Englisch?|Do you speak English?|هل تتكلم الإنجليزية؟
Ich spreche ein bisschen Deutsch.|I speak a little German.|أتحدث الألمانية قليلًا.
Können Sie mir helfen?|Can you help me?|هل يمكنك مساعدتي؟
Wo ist die Toilette?|Where is the toilet?|أين الحمّام؟
Was kostet das?|How much is that?|بكم هذا؟
Ich möchte bezahlen.|I would like to pay.|أريد أن أدفع.
Guten Appetit!|Enjoy your meal!|بالهناء والشفاء!
Gesundheit!|Bless you! (after a sneeze)|يرحمك الله! (عند العطس)
Viel Glück!|Good luck!|حظًا موفقًا!
Alles Gute!|All the best!|أطيب التمنيات!
Schönen Tag noch!|Have a nice day!|يومًا سعيدًا!`,
{noteAr:`هذه العبارات تفتح لك الأبواب في المحل والمكتب والمستشفى. قل Bitte وDanke كثيرًا، فالألمان ينتبهون لذلك.
Entschuldigung تلفت انتباه شخص وتعني «عفوًا» في الأمور الصغيرة. أما Es tut mir leid فهي اعتذار حقيقي.`}),
P('s0-day','S0','core','Times of day and today, tomorrow, yesterday',
`Every noun in German has an article: der, die or das. Learn the article together with the word. Here: der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend, but die Nacht.
heute, morgen and gestern are small words that never change. Careful: morgen alone means "tomorrow", while der Morgen means "the morning".`,
`der Morgen|the morning|الصباح|der = masculine.|der للمذكر.
der Vormittag|the late morning (about 9 to 12)|ما قبل الظهر
der Mittag|midday, noon|الظهيرة
der Nachmittag|the afternoon|بعد الظهر
der Abend|the evening|المساء
die Nacht|the night|الليل|die = feminine.|die للمؤنث.
der Tag|the day|اليوم (النهار)
heute|today|اليوم
morgen|tomorrow|غدًا
gestern|yesterday|أمس
Heute habe ich Zeit.|Today I have time.|اليوم لدي وقت.|The verb stays in second place, so "habe" comes right after "Heute".|الفعل يبقى في المكان الثاني، لذلك تأتي habe بعد Heute مباشرة.
Morgen habe ich Zeit.|Tomorrow I have time.|غدًا لدي وقت.
Gestern war ich zu Hause.|Yesterday I was at home.|أمس كنت في البيت.
Am Abend esse ich Brot.|In the evening I eat bread.|في المساء آكل خبزًا.
In der Nacht schlafe ich.|At night I sleep.|في الليل أنام.`,
{noteAr:`لكل اسم في الألمانية أداة تعريف: der أو die أو das. احفظ الأداة مع الكلمة. هنا: der Morgen وder Vormittag وder Mittag وder Nachmittag وder Abend، لكن die Nacht.
heute وmorgen وgestern كلمات صغيرة لا تتغير. انتبه: morgen وحدها تعني «غدًا»، أما der Morgen فتعني «الصباح».`}),
P('s0-eat','S0','core','Eating and drinking: order a coffee',
`With Ich möchte ("I would like") you can order anything. After it, the thing you want comes at the end: Ich möchte Kaffee.
Ich habe Hunger means "I have hunger", so German says "I have" where English says "I am". The same with Durst (thirst).
gern after a verb means "like doing it": Ich trinke gern Kaffee.`,
`essen|to eat|يأكل
trinken|to drink|يشرب
das Wasser|the water|الماء
der Kaffee|the coffee|القهوة
der Tee|the tea|الشاي
das Brot|the bread|الخبز
die Milch|the milk|الحليب
der Zucker|the sugar|السكر
das Frühstück|breakfast|الفطور
das Mittagessen|lunch|الغداء
das Abendessen|dinner|العشاء
der Hunger|hunger|الجوع
der Durst|thirst|العطش
Ich möchte Kaffee.|I would like coffee.|أريد قهوة.
Ich möchte Wasser, bitte.|I would like water, please.|أريد ماءً من فضلك.
Ein Kaffee, bitte.|A coffee, please.|قهوة من فضلك.
Ein Wasser, bitte.|A water, please.|ماء من فضلك.
Mit Milch, bitte.|With milk, please.|مع حليب من فضلك.
Ohne Zucker, bitte.|Without sugar, please.|بدون سكر من فضلك.
Ich habe Hunger.|I am hungry.|أنا جائع.|Literally "I have hunger".|حرفيًا: «لديّ جوع».
Ich habe Durst.|I am thirsty.|أنا عطشان.
Hast du Hunger?|Are you hungry?|هل أنت جائع؟
Ich trinke Wasser.|I drink water.|أنا أشرب ماءً.
Ich esse Brot.|I eat bread.|أنا آكل خبزًا.
Ich trinke gern Kaffee.|I like drinking coffee.|أحب شرب القهوة.
Ich esse gern Brot.|I like eating bread.|أحب أكل الخبز.
Möchten Sie Kaffee?|Would you like coffee? (formal)|هل تريد قهوة؟ (رسمي)
Möchtest du Tee?|Would you like tea? (informal)|هل تريد شايًا؟ (لصديق)
Das Frühstück ist um acht Uhr.|Breakfast is at eight o'clock.|الفطور في الثامنة.
Lecker!|Tasty!|لذيذ!`,
{noteAr:`بعبارة Ich möchte («أريد» بأدب) تستطيع أن تطلب أي شيء. بعدها يأتي ما تريده في آخر الجملة: Ich möchte Kaffee.
Ich habe Hunger تعني حرفيًا «لديّ جوع»، فالألمانية تقول «لدي» حيث نقول «أنا جائع». وكذلك Durst (العطش).
كلمة gern بعد الفعل تعني «أحب أن أفعل ذلك»: Ich trinke gern Kaffee.`}),
P('s0-num','S0','core','Numbers 1 to 20, and the tens',
`Learn 1 to 12 by heart. From 13 to 19 the pattern is: the unit + zehn (drei + zehn = dreizehn). Exceptions: sechzehn (not sechszehn) and siebzehn (not siebenzehn).
The tens end in -zig: zwanzig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig. Exceptions: dreißig ends in -ßig. ß is a sharp "ss".`,
`eins|one (1)|واحد (1)
zwei|two (2)|اثنان (2)
drei|three (3)|ثلاثة (3)
vier|four (4)|أربعة (4)
fünf|five (5)|خمسة (5)
sechs|six (6)|ستة (6)
sieben|seven (7)|سبعة (7)
acht|eight (8)|ثمانية (8)
neun|nine (9)|تسعة (9)
zehn|ten (10)|عشرة (10)
elf|eleven (11)|أحد عشر (11)
zwölf|twelve (12)|اثنا عشر (12)
dreizehn|thirteen (13)|ثلاثة عشر (13)
vierzehn|fourteen (14)|أربعة عشر (14)
fünfzehn|fifteen (15)|خمسة عشر (15)
sechzehn|sixteen (16)|ستة عشر (16)|Not "sechszehn": the s drops out.|ليست sechszehn: يسقط حرف s.
siebzehn|seventeen (17)|سبعة عشر (17)|Not "siebenzehn": the "en" drops out.|ليست siebenzehn: يسقط المقطع en.
achtzehn|eighteen (18)|ثمانية عشر (18)
neunzehn|nineteen (19)|تسعة عشر (19)
zwanzig|twenty (20)|عشرون (20)
dreißig|thirty (30)|ثلاثون (30)|Written with ß, not "dreizig".|تُكتب بحرف ß وليس dreizig.
vierzig|forty (40)|أربعون (40)
fünfzig|fifty (50)|خمسون (50)
sechzig|sixty (60)|ستون (60)
siebzig|seventy (70)|سبعون (70)
achtzig|eighty (80)|ثمانون (80)
neunzig|ninety (90)|تسعون (90)
hundert|one hundred (100)|مئة (100)
Ich bin dreißig Jahre alt.|I am thirty years old.|عمري ثلاثون سنة.
Das kostet zehn Euro.|That costs ten euros.|هذا يكلّف عشرة يورو.|In shops you will hear "Was kostet das?" more than the verb kosten.|في الكلام العادي نقول «بكام؟» أكثر من «كم يكلّف؟».
Das kostet fünf Euro.|That costs five euros.|هذا يكلّف خمسة يورو.
Ich habe zwei Kinder.|I have two children.|لدي طفلان.`,
{noteAr:`احفظ الأرقام من 1 إلى 12 عن ظهر قلب. من 13 إلى 19 القاعدة: الوحدة + zehn (drei + zehn تعني dreizehn). استثناءان: sechzehn (وليس sechszehn) وsiebzehn (وليس siebenzehn).
العشرات تنتهي بـ -zig: zwanzig وvierzig وfünfzig وsechzig وsiebzig وachtzig وneunzig. والاستثناء dreißig تنتهي بـ -ßig، وحرف ß ينطق «س» حادة.`}),
P('s0-time','S0','core','Telling the time',
`Wie viel Uhr ist es? or Wie spät ist es? asks the time. Answer with Es ist ... Uhr.
Careful with halb: halb drei means half past two (2:30), because it is "half way to three". Viertel nach = quarter past. Viertel vor = quarter to. nach = past, vor = to.`,
`Wie viel Uhr ist es?|What time is it?|كم الساعة الآن؟
Wie spät ist es?|What time is it? (how late is it?)|كم الساعة؟ (صيغة أخرى)
Es ist ein Uhr.|It is one o'clock.|الساعة الواحدة.|One o'clock is "ein Uhr", not "eins Uhr".|الواحدة تُقال ein Uhr وليس eins Uhr.
Es ist zwei Uhr.|It is two o'clock.|الساعة الثانية.
Es ist drei Uhr.|It is three o'clock.|الساعة الثالثة.
Es ist acht Uhr.|It is eight o'clock.|الساعة الثامنة.
Es ist zwölf Uhr.|It is twelve o'clock.|الساعة الثانية عشرة.
Es ist Viertel nach drei.|It is a quarter past three (3:15).|الساعة الثالثة والربع.
Es ist Viertel vor vier.|It is a quarter to four (3:45).|الساعة الرابعة إلا ربع.
Es ist fünf nach zwei.|It is five past two (2:05).|الساعة الثانية وخمس دقائق.
Es ist zehn vor sechs.|It is ten to six (5:50).|الساعة السادسة إلا عشر دقائق.
Es ist zwanzig nach acht.|It is twenty past eight (8:20).|الساعة الثامنة وعشرون دقيقة.
Es ist fünf vor zwölf.|It is five to twelve (11:55).|الثانية عشرة إلا خمس دقائق.
Es ist Mittag.|It is noon.|إنه وقت الظهر.
Es ist früh.|It is early.|الوقت مبكر.
Es ist spät.|It is late.|الوقت متأخر.
Um wie viel Uhr?|At what time?|في أي ساعة؟
Um acht Uhr.|At eight o'clock.|في الساعة الثامنة.
Der Termin ist um zehn Uhr.|The appointment is at ten o'clock.|الموعد في العاشرة.
Der Zug kommt um halb neun.|The train comes at half past eight.|القطار يصل في الثامنة والنصف.`,
{noteAr:`للسؤال عن الوقت: Wie viel Uhr ist es? أو Wie spät ist es؟ والجواب: Es ist ... Uhr.
انتبه إلى halb: halb drei تعني الثانية والنصف (2:30) لأنها «نصف الطريق إلى الثالثة». Viertel nach تعني والربع، وViertel vor تعني إلا ربع. nach تعني بعد، وvor تعني قبل.`}),
P('s0-uhr','S0','core','Uhrzeit: the clock, in full',
`Two systems. Official (trains, shops, doctors, TV): 24 hours, said as numbers: 14:30 = vierzehn Uhr dreißig, 18:45 = achtzehn Uhr fünfundvierzig. Everyday speech: 12 hours, with halb, Viertel, nach, vor: Es ist halb drei.
um = at an exact time (um neun Uhr). gegen = around (gegen acht). kurz nach / kurz vor = shortly after / shortly before. von ... bis ... = from ... to ...
THE TRAP: halb drei is 2:30, NOT 3:30. German counts the half hour toward the NEXT hour: "half to three". So halb acht = 7:30, halb eins = 12:30.
Five minutes around the half: fünf vor halb vier = 3:25 (five before half-four). fünf nach halb vier = 3:35 (five after half-four).`,
`Es ist vierzehn Uhr dreißig.|It is 14:30 (official).|الساعة 14:30 بالنظام الرسمي.|Official time is just the numbers: 14 Uhr 30.|الوقت الرسمي أرقام فقط، فنقول 14 ثم 30.
Der Zug fährt um achtzehn Uhr fünfundvierzig.|The train leaves at 18:45.|القطار يغادر في 18:45.
Es ist drei Uhr nachmittags.|It is three in the afternoon.|الساعة الثالثة بعد الظهر.|In everyday speech the 12-hour clock needs nachmittags, abends, morgens.|في الكلام اليومي نستخدم نظام 12 ساعة مع nachmittags وabends وmorgens.
Um zwölf Uhr mittags.|At twelve noon.|في الثانية عشرة ظهرًا.
Es ist drei Uhr nachts.|It is three at night.|الساعة الثالثة ليلًا.
Es ist Viertel nach zehn.|It is a quarter past ten (10:15).|الساعة العاشرة والربع.
Es ist Viertel vor acht.|It is a quarter to eight (7:45).|الساعة الثامنة إلا ربع.
Es ist kurz nach drei.|It is shortly after three.|الساعة الثالثة وبضع دقائق.
Es ist kurz vor vier.|It is shortly before four.|الساعة الرابعة إلا قليلًا.
Ich komme gegen acht Uhr.|I come at around eight o'clock.|آتي في حوالي الثامنة.|gegen means "around", not exact.|gegen تعني «حوالي» وليست وقتًا دقيقًا.
Es ist halb eins.|It is 12:30 (half past twelve), not 1:30.|الساعة 12:30 (الثانية عشرة والنصف)، وليست 1:30.|halb eins = half an hour BEFORE eins.|halb eins = قبل eins بنصف ساعة.
Es ist halb zwei.|It is 1:30 (half past one), not 2:30.|الساعة 1:30 (الواحدة والنصف)، وليست 2:30.|halb zwei = half an hour BEFORE zwei.|halb zwei = قبل zwei بنصف ساعة.
Es ist halb drei.|It is 2:30 (half past two), not 3:30.|الساعة 2:30 (الثانية والنصف)، وليست 3:30.|halb drei = half an hour BEFORE drei.|halb drei = قبل drei بنصف ساعة.
Es ist halb vier.|It is 3:30 (half past three), not 4:30.|الساعة 3:30 (الثالثة والنصف)، وليست 4:30.|halb vier = half an hour BEFORE vier.|halb vier = قبل vier بنصف ساعة.
Es ist halb fünf.|It is 4:30 (half past four), not 5:30.|الساعة 4:30 (الرابعة والنصف)، وليست 5:30.|halb fünf = half an hour BEFORE fünf.|halb fünf = قبل fünf بنصف ساعة.
Es ist halb sechs.|It is 5:30 (half past five), not 6:30.|الساعة 5:30 (الخامسة والنصف)، وليست 6:30.|halb sechs = half an hour BEFORE sechs.|halb sechs = قبل sechs بنصف ساعة.
Es ist halb sieben.|It is 6:30 (half past six), not 7:30.|الساعة 6:30 (السادسة والنصف)، وليست 7:30.|halb sieben = half an hour BEFORE sieben.|halb sieben = قبل sieben بنصف ساعة.
Es ist halb acht.|It is 7:30 (half past seven), not 8:30.|الساعة 7:30 (السابعة والنصف)، وليست 8:30.|halb acht = half an hour BEFORE acht.|halb acht = قبل acht بنصف ساعة.
Es ist halb neun.|It is 8:30 (half past eight), not 9:30.|الساعة 8:30 (الثامنة والنصف)، وليست 9:30.|halb neun = half an hour BEFORE neun.|halb neun = قبل neun بنصف ساعة.
Es ist halb zehn.|It is 9:30 (half past nine), not 10:30.|الساعة 9:30 (التاسعة والنصف)، وليست 10:30.|halb zehn = half an hour BEFORE zehn.|halb zehn = قبل zehn بنصف ساعة.
Es ist halb elf.|It is 10:30 (half past ten), not 11:30.|الساعة 10:30 (العاشرة والنصف)، وليست 11:30.|halb elf = half an hour BEFORE elf.|halb elf = قبل elf بنصف ساعة.
Es ist halb zwölf.|It is 11:30 (half past eleven), not 12:30.|الساعة 11:30 (الحادية عشرة والنصف)، وليست 12:30.|halb zwölf = half an hour BEFORE zwölf.|halb zwölf = قبل zwölf بنصف ساعة.
Es ist fünf vor halb vier.|It is 3:25 (five before half-four).|الساعة 3:25 (قبل 3:30 بخمس دقائق).|fünf vor halb vier: count back five minutes from 3:30.|fünf vor halb vier: ارجع خمس دقائق إلى الوراء من 3:30.
Es ist fünf nach halb vier.|It is 3:35 (five after half-four).|الساعة 3:35 (بعد 3:30 بخمس دقائق).
Es ist zehn vor halb acht.|It is 7:20 (ten before half-eight).|الساعة 7:20.
Es ist zehn nach halb acht.|It is 7:40 (ten after half-eight).|الساعة 7:40.
Ich komme um halb acht.|I am coming at half past seven (7:30).|آتي في السابعة والنصف.
Wann ist der Termin?|When is the appointment?|متى الموعد؟
Der Termin ist um neun Uhr.|The appointment is at nine o'clock.|الموعد في التاسعة.
Haben Sie heute um fünfzehn Uhr Zeit?|Do you have time today at 15:00?|هل لديك وقت اليوم في الساعة 15:00؟
Wann öffnet die Praxis?|When does the practice open?|متى تفتح العيادة؟
Die Praxis öffnet um acht Uhr.|The practice opens at eight o'clock.|العيادة تفتح في الثامنة.
Die Praxis schließt um achtzehn Uhr.|The practice closes at 18:00.|العيادة تغلق في 18:00.
Von acht bis zwölf Uhr.|From eight to twelve o'clock.|من الثامنة إلى الثانية عشرة.
Wir sind von acht bis zwölf Uhr geöffnet.|We are open from eight to twelve.|نحن مفتوحون من الثامنة حتى الثانية عشرة.
Der Unterricht beginnt um halb zehn.|The class begins at half past nine (9:30).|الدرس يبدأ في التاسعة والنصف.
Bis wann sind Sie da?|Until when are you here?|حتى متى ستكون هنا؟
Bis fünf Uhr.|Until five o'clock.|حتى الخامسة.`,
{tbl:[['German','Time','الوقت'],['halb drei','2:30','2:30 وليس 3:30'],['Viertel nach drei','3:15','3:15'],['Viertel vor vier','3:45','3:45'],['fünf vor halb vier','3:25','3:25'],['fünf nach halb vier','3:35','3:35']],th:1,noteAr:`نظامان للوقت. الرسمي (القطارات والمحلات والأطباء) يستخدم 24 ساعة بالأرقام، مثل 14:30 وتُقال vierzehn Uhr dreißig. والكلام اليومي يستخدم 12 ساعة مع halb وViertel وnach وvor.
um تعني في وقت دقيق (um neun Uhr). gegen تعني حوالي. kurz nach / kurz vor تعني بعد بقليل / قبل بقليل. von ... bis ... تعني من ... إلى ...
الفخ الأكبر لمن يتكلم العربية: halb drei تعني 2:30 وليس 3:30! في العربية نقول «الثالثة إلا نصفًا» أو «الثانية والنصف»، لكن الألماني يفكر هكذا: «نصف ساعة في اتجاه الثالثة». أي أن halb تشير دائمًا إلى الساعة التالية: halb acht تعني 7:30، وhalb eins تعني 12:30. تذكّر: halb + رقم تعني ذلك الرقم ناقص نصف ساعة.
حول النصف: fünf vor halb vier تعني 3:25 (قبل 3:30 بخمس دقائق)، وfünf nach halb vier تعني 3:35 (بعد 3:30 بخمس دقائق).`})
];const FU=[
P('f1','F','core','Alphabet, part 1',
`German uses the same 26 Latin letters you know, plus ä, ö, ü and ß. Spelling is regular: once you know the sounds, you can read any word aloud. Almost every letter is pronounced.
German is written left to right, like English.`,
`A wie Apfel|A as in Apfel (apple)|حرف A كما في Apfel (تفاحة)
B wie Buch|B as in Buch (book)|حرف B كما في Buch (كتاب)
D wie Dach|D as in Dach (roof)|حرف D كما في Dach (سقف)
E wie Essen|E as in Essen (food)|حرف E كما في Essen (طعام)|E is short and clear, like the e in "bed". Never say it like "ee".|حرف E قصير وواضح مثل e في كلمة bed، ولا يُنطق «ي» ممدودة.
F wie Fisch|F as in Fisch (fish)|حرف F كما في Fisch (سمكة)
G wie Garten|G as in Garten (garden)|حرف G كما في Garten (حديقة)|G is always hard, as in "go".|حرف G صلب دائماً مثل «ج» المصرية في «جاتو».
H wie Haus|H as in Haus (house)|حرف H كما في Haus (بيت)|H at the start of a word is breathed out, like Arabic هـ.|حرف H في أول الكلمة يُنطق بنفَس خفيف مثل «هـ» العربية.
K wie Katze|K as in Katze (cat)|حرف K كما في Katze (قطة)
L wie Lampe|L as in Lampe (lamp)|حرف L كما في Lampe (مصباح)
M wie Milch|M as in Milch (milk)|حرف M كما في Milch (حليب)
N wie Nase|N as in Nase (nose)|حرف N كما في Nase (أنف)
O wie Ofen|O as in Ofen (oven)|حرف O كما في Ofen (فرن)`,
{noteAr:`تستخدم الألمانية الحروف اللاتينية الـ26 نفسها، إضافة إلى ä وö وü وß. الإملاء منتظم: إذا عرفت الأصوات تستطيع قراءة أي كلمة بصوت عالٍ. كل حرف تقريباً يُنطق.
تُكتب الألمانية من اليسار إلى اليمين.`}),
P('f2','F','core','Alphabet, part 2 and spelling your name',
`In German, letters are spelled out when you give your name on the phone or at a reception. Practise spelling your own name.`,
`P wie Pause|P as in Pause (break)|حرف P كما في Pause (استراحة)|Arabic has no "p". Put your lips together and release a small puff of air.|لا يوجد حرف p في العربية. ضمّ شفتيك ثم أطلق نفَساً صغيراً.
R wie Rose|R as in Rose (rose)|حرف R كما في Rose (وردة)|The German r is made at the back of the throat, softer than Arabic ر.|الراء الألمانية تُنطق من الحلق، وهي أخف من «ر» العربية.
S wie Sonne|S as in Sonne (sun)|حرف S كما في Sonne (شمس)|S before a vowel sounds like English "z".|حرف S قبل حرف العلة يُنطق مثل «ز».
T wie Tisch|T as in Tisch (table)|حرف T كما في Tisch (طاولة)
U wie Uhr|U as in Uhr (clock)|حرف U كما في Uhr (ساعة)
W wie Wasser|W as in Wasser (water)|حرف W كما في Wasser (ماء)|W sounds like English "v".|حرف W يُنطق مثل «v» الإنجليزية، أي «ڤ».
Z wie Zug|Z as in Zug (train)|حرف Z كما في Zug (قطار)|Z sounds like "ts".|حرف Z يُنطق «تس».
Mein Name ist Ahmed: A, H, M, E, D.|My name is Ahmed: A, H, M, E, D.|اسمي أحمد: A, H, M, E, D.
Wie schreibt man das?|How do you spell that?|كيف تُكتب هذه الكلمة؟
Können Sie das bitte buchstabieren?|Can you spell that, please?|هل يمكنك تهجئة ذلك من فضلك؟`,
{noteAr:`في الألمانية يُهجّى الاسم حرفاً حرفاً عند الاتصال الهاتفي أو في الاستقبال. تدرّب على تهجئة اسمك أنت.`}),
P('f2b','F','core','Alphabet, part 3: the last letters',
`Seven more letters. Some look the same as in English but sound different: J sounds like English "y", V usually sounds like "f", W sounds like English "v".`,
`C wie Café|C as in Café|حرف C كما في Café (مقهى)|C is rare in German. In Café it sounds like k.|حرف C نادر في الألمانية. في كلمة Café يُنطق مثل k.
I wie Insel|I as in Insel (island)|حرف I كما في Insel (جزيرة)
J wie Jacke|J as in Jacke (jacket)|حرف J كما في Jacke (جاكيت)|J sounds like the English "y" in "yes".|حرف J يُنطق مثل «ي» في الكلمة الإنجليزية yes.
Q wie Quelle|Q as in Quelle (spring, source)|حرف Q كما في Quelle (نبع، مصدر)|Q is always followed by u. Together "qu" sounds like "kv".|بعد حرف Q يأتي دائمًا u، ومعًا تُنطقان تقريبًا «كف».
V wie Vogel|V as in Vogel (bird)|حرف V كما في Vogel (طائر)|V usually sounds like f.|حرف V يُنطق غالبًا مثل f.
X wie Xylophon|X as in Xylophon|حرف X كما في Xylophon (زيلوفون)|X sounds like "ks".|حرف X يُنطق «كس».
Y wie Yoga|Y as in Yoga|حرف Y كما في Yoga (يوغا)|Y is rare. Its German name is "Ypsilon".|حرف Y نادر. واسمه بالألمانية Ypsilon.`,
{noteAr:`سبعة حروف أخرى. بعضها يشبه الإنجليزية في الشكل لكنه يختلف في النطق: J يُنطق مثل «ي» الإنجليزية، وV يُنطق غالبًا مثل f، وW يُنطق مثل v الإنجليزية.`}),
P('f3','F','core','New sounds: ä ö ü ß',
`Three vowels with two dots, and ß. Ä is close to Arabic and English "e". Ö and ü do not exist in Arabic or English: shape your lips for one vowel and say another.`,
`Der Käse ist lecker.|The cheese is tasty.|الجبن لذيذ.|ä: like the e in "bed", mouth a little open.|ä: مثل e في bed، مع فتح الفم قليلاً.
Das ist schön.|That is beautiful.|هذا جميل.|ö: say "eh" but round your lips as for "oh".|ö: قل «إ» (e) مع تدوير الشفتين كما عند «o».
Die Tür ist grün.|The door is green.|الباب أخضر.|ü: say "ee" but round your lips as for "oo".|ü: قل «ي» مع تدوير الشفتين كما عند «و».
Die Straße ist groß.|The street is big.|الشارع كبير.|ß: a sharp "ss". The vowel before it is long.|ß: صوت «سس» حاد، وحرف العلة قبله طويل.
Ich möchte ein Brötchen.|I would like a bread roll.|أريد خبزًا صغيرًا (عيش فينو).|ö twice here: o with rounded lips.|حرف ö في الكلمتين: انطق e مع تدوير الشفتين.
Das Büro ist über der Apotheke.|The office is above the pharmacy.|المكتب فوق الصيدلية.|ü in Büro and über.|حرف ü في Büro وفي über.
Die Mädchen sind müde.|The girls are tired.|البنات متعبات.|ä in Mädchen, ü in müde.|ä في Mädchen وü في müde.`,
{noteAr:`ثلاثة أحرف علة بنقطتين، وحرف ß. حرف ä قريب من الإمالة في العربية. أما ö وü فلا وجود لهما في العربية ولا في الإنجليزية: شكّل شفتيك لحرف علة وانطق حرفاً آخر.`}),
P('f4','F','core','Letter combinations',
`Some letters change sound in combination. These are the ones that cause most trouble for Arabic and English speakers.`,
`Ich suche das Buch.|I am looking for the book.|أبحث عن الكتاب.|ch: after i, e, ä, ö, ü it is soft (ich). After a, o, u, au it is hard from the throat (Buch), close to Arabic خ.|ch: بعد i وe وä وö وü يكون خفيفاً (ich). وبعد a وo وu يكون خشناً من الحلق (Buch) قريباً من «خ».
Die Schule ist schön.|The school is nice.|المدرسة جميلة.|sch: like English "sh".|sch: تُنطق مثل «ش».
Ich spreche Deutsch und stehe auf.|I speak German and get up.|أتكلم الألمانية وأنهض.|sp and st at the start of a word: "shp" and "sht". tsch in Deutsch: like "ch" in "chip".|sp وst في أول الكلمة: «شب» و«شت». وtsch في Deutsch: «تش».
Die Zeitung liegt hier.|The newspaper is here.|الجريدة هنا.|ei sounds like English "eye". ie sounds like "ee".|ei تُنطق «آي»، وie تُنطق ياء ممدودة.
Meine neuen Freunde kommen heute.|My new friends are coming today.|أصدقائي الجدد سيأتون اليوم.|eu sounds like "oy". ei like "eye".|eu تُنطق «أوي». وei تُنطق «آي».
Zwei Wochen sind viel Zeit.|Two weeks are a lot of time.|أسبوعان وقت طويل.|z = ts, w = v, v in "viel" = f.|z = «تس»، وw = «ڤ»، وv في viel = «ف».
Das ist richtig und ehrlich.|That is correct and honest.|هذا صحيح وصادق.|-ig at the end is said "ich". The r after a vowel is soft.|النهاية -ig تُنطق «ich». والراء بعد حرف العلة خفيفة.
Der Apfel ist frisch.|The apple is fresh.|التفاحة طازجة.|pf: p and f together in one breath. Arabic has no p, so practise it slowly.|pf: «p» و«f» معاً بنفَس واحد. لا يوجد p في العربية، فتدرّب ببطء.
Die Qualität ist gut.|The quality is good.|الجودة جيدة.|qu sounds like "kv".|qu تُنطق «كڤ».
Jeden Tag lerne ich ein bisschen.|Every day I learn a little.|كل يوم أتعلم قليلاً.|j sounds like English "y".|j تُنطق «ي».`,
{noteAr:`بعض الحروف يتغيّر صوتها عند اجتماعها. هذه أكثر التراكيب إرباكاً لمتحدثي العربية والإنجليزية: ch وsch وsp وst وei وie وeu وz وw وv وj وpf وqu.`}),
P('f4b','F','core','Final devoicing and the German r',
`At the end of a syllable, b, d and g are pronounced like p, t and k. This is called die Auslautverhärtung (final devoicing). You write Tag with g, but you say "tak". The r at the end of a word is soft, almost like a short "a".`,
`Der Tag ist lang.|The day is long.|اليوم طويل.|Tag sounds like "tahk": the final g is said like k.|Tag تُنطق «تاك»: حرف g في آخر الكلمة يُنطق مثل k.
Der Hund ist klein.|The dog is small.|الكلب صغير.|Hund sounds like "hunt".|Hund تُنطق «هونت»: حرف d في الآخر يُنطق t.
Das Land ist schön.|The country is beautiful.|البلد جميل.|Land sounds like "lant".|Land تُنطق «لانت».
Die Wand ist gelb.|The wall is yellow.|الجدار أصفر.|gelb ends like "gelp".|gelb تنتهي بصوت p.
Das Kind ist krank.|The child is ill.|الطفل مريض.|Kind sounds like "kint".|Kind تُنطق «كينت».
Der Berg ist hoch.|The mountain is high.|الجبل عالٍ.|Berg ends like "berk". hoch has the hard ch.|Berg تنتهي بصوت k. وhoch فيها ch الخشنة.
Der Bus ist da.|The bus is here.|الحافلة هنا.|r in "der" is soft and short, like "dea".|r في der خفيفة وقصيرة جداً.
Wir sind hier, und er ist dort.|We are here, and he is there.|نحن هنا وهو هناك.|Practise the soft r in wir, hier, er.|تدرّب على الراء الخفيفة في wir وhier وer.`,
{noteAr:`في آخر المقطع تُنطق b وd وg مثل p وt وk. تُسمى هذه الظاهرة die Auslautverhärtung (القسوة النهائية). تكتب Tag بحرف g لكنك تقول «تاك». والراء في آخر الكلمة خفيفة جداً، تكاد تكون فتحة قصيرة.`}),
P('f5','F','core','Numbers above 20, and zero',
`Stage 0 taught 1 to 20 and the tens. Above 20 the units come first, then "und", then the tens: 21 is einundzwanzig, "one-and-twenty". It is one long word. Same order as in Arabic.
Big numbers: hundert (100), tausend (1000). You will need numbers for prices, dates, years and phone numbers.`,
`null|zero (0)|صفر (0)
einundzwanzig|twenty-one (21)|واحد وعشرون (21)|Units first: ein + und + zwanzig.|الآحاد أولًا: ein + und + zwanzig.
zweiundzwanzig|twenty-two (22)|اثنان وعشرون (22)
dreiundzwanzig|twenty-three (23)|ثلاثة وعشرون (23)
fünfundzwanzig|twenty-five (25)|خمسة وعشرون (25)
neunundzwanzig|twenty-nine (29)|تسعة وعشرون (29)
vierunddreißig|thirty-four (34)|أربعة وثلاثون (34)|Keep the ß from dreißig.|يبقى حرف ß من dreißig.
fünfundvierzig|forty-five (45)|خمسة وأربعون (45)
sechsundfünfzig|fifty-six (56)|ستة وخمسون (56)
siebenundsechzig|sixty-seven (67)|سبعة وستون (67)
achtundsiebzig|seventy-eight (78)|ثمانية وسبعون (78)
neunundachtzig|eighty-nine (89)|تسعة وثمانون (89)
neunundneunzig|ninety-nine (99)|تسعة وتسعون (99)
zweihundert|two hundred (200)|مئتان (200)
tausend|one thousand (1000)|ألف (1000)
Das kostet fünfundzwanzig Euro.|That costs twenty-five euros.|هذا يكلّف خمسة وعشرين يورو.
Ich bin vierunddreißig Jahre alt.|I am thirty-four years old.|عمري أربعة وثلاثون عامًا.
Die Station hat achtundvierzig Betten.|The ward has forty-eight beds.|القسم فيه ثمانية وأربعون سريرًا.`,
{noteAr:`في الألمانية يأتي الأحاد أولًا ثم «und» ثم العشرات، تمامًا كما في العربية: واحد وعشرون = einundzwanzig. وتُكتب كلمة واحدة طويلة. تعلّمت في المرحلة صفر الأعداد من 1 إلى 20 والعشرات. وهنا: الصفر (null) وما فوق العشرين، وhundert (مئة) وtausend (ألف).`}),
P('f7','F','core','Basic sentence order',
`The conjugated verb is always in second position in a statement. A yes/no question starts with the verb. With a modal verb (können, müssen, möchten) the second verb goes to the end as an infinitive.`,
`Ich lerne Deutsch.|I am learning German.|أتعلم الألمانية.|Subject, verb, rest. Verb in position 2.|الفاعل ثم الفعل ثم الباقي. الفعل في الموضع الثاني.
Heute lerne ich Deutsch.|Today I am learning German.|اليوم أتعلم الألمانية.|Something else first? The verb still stays in position 2, so the subject moves behind it.|إذا بدأت بشيء آخر يبقى الفعل في الموضع الثاني، ويأتي الفاعل بعده.
Lernst du Deutsch?|Are you learning German?|هل تتعلم الألمانية؟|Yes/no question: verb first.|سؤال بنعم/لا: الفعل أولاً.
Was lernst du?|What are you learning?|ماذا تتعلم؟|Question word first, then the verb.|أداة الاستفهام أولاً ثم الفعل.
Ich kann Deutsch lernen.|I can learn German.|أستطيع تعلم الألمانية.|Modal verb in position 2, infinitive at the end.|الفعل الناقص في الموضع الثاني، والمصدر في آخر الجملة.
Ich möchte jeden Tag Deutsch sprechen.|I would like to speak German every day.|أريد أن أتكلم الألمانية كل يوم.|Same pattern, longer sentence: the infinitive waits at the end.|النمط نفسه في جملة أطول: المصدر ينتظر في النهاية.`,
{noteAr:`الفعل المصرَّف دائماً في الموضع الثاني في الجملة الخبرية. السؤال بنعم/لا يبدأ بالفعل. ومع الأفعال الناقصة (können وmüssen وmöchten) يذهب الفعل الثاني إلى آخر الجملة بصيغة المصدر (der Infinitiv).`}),
P('f8','F','core','Articles and cases, simply',
`Every noun has a gender: der (masculine), die (feminine), das (neuter), and die for all plurals. Learn each noun with its article, der Artikel. Case, der Kasus, is the job of the noun in the sentence. Nominativ: who does it. Akkusativ: what is acted on, and only masculine changes (der becomes den). Dativ: to whom (der becomes dem, die becomes der, das becomes dem).`,
`Das ist der Arzt.|That is the doctor (male).|هذا هو الطبيب.|Nominativ, masculine: der.|حالة الفاعل (Nominativ)، مذكر: der.
Das ist die Ärztin.|That is the doctor (female).|هذه هي الطبيبة.|Feminine: die.|مؤنث: die.
Das ist das Krankenhaus.|That is the hospital.|هذا هو المستشفى.|Neuter: das.|محايد: das.
Das sind die Patienten.|Those are the patients.|هؤلاء هم المرضى.|Plural: always die.|الجمع: دائماً die.
Ich sehe den Arzt.|I see the doctor.|أرى الطبيب.|Akkusativ: masculine der becomes den.|حالة المفعول به (Akkusativ): المذكر der يصبح den.
Ich sehe die Ärztin.|I see the doctor (female).|أرى الطبيبة.|Akkusativ: feminine does not change.|في Akkusativ لا يتغير المؤنث.
Ich gebe dem Arzt das Rezept.|I give the doctor the prescription.|أعطي الطبيب الوصفة الطبية.|Dativ: the person receiving, der becomes dem.|حالة Dativ (المتلقّي): der يصبح dem.
Ich helfe der Patientin.|I help the patient (female).|أساعد المريضة.|Dativ feminine: die becomes der. "helfen" always takes Dativ.|المؤنث في Dativ: die تصبح der. والفعل helfen يأتي دائماً مع Dativ.`,
{noteAr:`لكل اسم جنس: der (مذكر) وdie (مؤنث) وdas (محايد)، وdie لكل الجمع. تعلّم كل اسم مع أداته (der Artikel، أداة التعريف). الحالة الإعرابية (der Kasus) هي وظيفة الاسم في الجملة. Nominativ: الفاعل. Akkusativ: المفعول به، ويتغير فيه المذكر فقط (der إلى den). Dativ: المتلقّي (der إلى dem، وdie إلى der، وdas إلى dem).`})
];
const A1U=[
P('a1-sein','A1','core','sein: to be, and the pronouns',
`"sein" (to be) is the most important verb and it is irregular. German always needs the verb, even where Arabic leaves it out: Arabic says "أنا طبيب", German says "Ich bin Arzt".
The personal pronouns, die Personalpronomen: ich (I), du (you, informal), er (he), sie (she), es (it), wir (we), ihr (you, plural informal), sie (they), Sie (you, formal, always capital S).`,
`Ich bin Ahmed.|I am Ahmed.|أنا أحمد.
Du bist müde.|You are tired.|أنت متعب.
Er ist Arzt.|He is a doctor.|هو طبيب.|No article before a job: Er ist Arzt, not "ein Arzt".|لا تُستخدم أداة قبل المهنة: Er ist Arzt.
Sie ist Ärztin.|She is a doctor.|هي طبيبة.
Es ist kalt.|It is cold.|الجو بارد.
Wir sind Kollegen.|We are colleagues.|نحن زملاء.
Ihr seid pünktlich.|You (plural) are on time.|أنتم في الموعد.
Sie sind Studenten.|They are students.|هم طلاب.
Sind Sie Herr Müller?|Are you Mr Müller?|هل أنت السيد مولر؟
Bin ich hier richtig?|Am I in the right place?|هل أنا في المكان الصحيح؟
Wie alt bist du?|How old are you?|كم عمرك؟
Ich bin nicht müde.|I am not tired.|أنا لست متعباً.
Das Wetter ist heute schön.|The weather is nice today.|الطقس جميل اليوم.`,
{th:1,tbl:[['Pronoun','sein','Arabic'],['ich','bin','أنا'],['du','bist','أنتَ / أنتِ (غير رسمي)'],['er / sie / es','ist','هو / هي / هو أو هي لغير العاقل'],['wir','sind','نحن'],['ihr','seid','أنتم (غير رسمي)'],['sie / Sie','sind','هم / حضرتك (رسمي)']],
noteAr:`الفعل sein (يكون) أهم فعل في الألمانية وهو شاذ. الألمانية تحتاج الفعل دائماً حتى حين تحذفه العربية: نقول في العربية «أنا طبيب» وفي الألمانية Ich bin Arzt.
الضمائر الشخصية تسمى die Personalpronomen، وهي مبيّنة في الجدول أدناه. انتبه: Sie بحرف S كبير تعني «حضرتك» (رسمي)، أما sie بحرف صغير فتعني «هي» أو «هم».`}),
P('a1-haben','A1','core','haben: to have',
`"haben" (to have) is also irregular. Many German expressions use "haben" where English uses "to be": Ich habe Hunger means "I am hungry" (literally "I have hunger"). Arabic does the same with "عندي".`,
`Ich habe einen Termin.|I have an appointment.|لدي موعد.|Termin is masculine: einen Termin.|Termin مذكر، لذلك einen Termin.
Du hast Durst.|You are thirsty.|أنت عطشان.
Er hat einen Bruder.|He has a brother.|عنده أخ.|einen: masculine after haben is Akkusativ (more on this soon).|einen: المذكر بعد haben يكون في حالة Akkusativ (سنشرحها قريباً).
Sie hat eine Schwester.|She has a sister.|عندها أخت.
Wir haben ein Auto.|We have a car.|عندنا سيارة.
Habt ihr Zeit?|Do you (plural) have time?|هل عندكم وقت؟
Sie haben Glück.|They are lucky.|هم محظوظون.
Haben Sie Kinder?|Do you have children?|هل عندك أطفال؟ (رسمي)
Ich habe keine Kinder.|I have no children.|ليس عندي أطفال.|kein / keine says "no, not any" before a noun.|kein وkeine تعنيان «لا يوجد» قبل الاسم.
Hast du Fieber?|Do you have a fever?|هل عندك حمّى؟
Ich habe heute Unterricht.|I have class today.|عندي درس اليوم.
Ich habe Hunger, aber ich habe kein Geld.|I am hungry, but I have no money.|أنا جائع لكن ليس عندي مال.`,
{th:1,tbl:[['Pronoun','haben','Arabic'],['ich','habe','عندي'],['du','hast','عندك'],['er / sie / es','hat','عنده / عندها'],['wir','haben','عندنا'],['ihr','habt','عندكم'],['sie / Sie','haben','عندهم / عندك (رسمي)']],
noteAr:`الفعل haben (يملك / عنده) شاذ أيضاً. كثير من التعابير الألمانية تستخدم haben حيث نستخدم «يكون» في العربية: Ich habe Hunger تعني «أنا جائع» (حرفياً: عندي جوع). والعربية تفعل الشيء نفسه بكلمة «عندي».`}),
P('a1-regular','A1','core','Regular verbs in the present',
`Take the infinitive (der Infinitiv), for example lernen. Remove -en to get the stem (der Stamm): lern-. Add the ending for each person.
If the stem ends in -t or -d, add an extra e before -st and -t: du arbeitest, er arbeitet.
"gern" after a verb means you like doing it: Sie kocht gern.`,
`Ich wohne in Ismailia.|I live in Ismailia.|أسكن في الإسماعيلية.
Du lernst Deutsch.|You are learning German.|أنت تتعلم الألمانية.
Er arbeitet im Krankenhaus.|He works in the hospital.|هو يعمل في المستشفى.|The stem arbeit- ends in t, so: er arbeitet, with an extra e.|جذر arbeit- ينتهي بـ t، لذلك نضيف e: er arbeitet.
Sie kocht gern.|She likes cooking.|هي تحب الطبخ.
Wir spielen Fußball.|We are playing football.|نحن نلعب كرة القدم.
Ihr macht eine Pause.|You (plural) are taking a break.|أنتم تأخذون استراحة.
Sie wohnen in Berlin.|They live in Berlin.|هم يسكنون في برلين.
Du arbeitest viel.|You work a lot.|أنت تعمل كثيراً.
Ich lerne jeden Tag.|I study every day.|أتعلم كل يوم.
Was machst du?|What are you doing?|ماذا تفعل؟
Wo wohnen Sie?|Where do you live?|أين تسكن؟ (رسمي)
Ich höre Musik.|I am listening to music.|أستمع إلى الموسيقى.
Er kauft Brot.|He buys bread.|هو يشتري خبزاً.
Sie trinkt Tee.|She drinks tea.|هي تشرب الشاي.
Wir lernen zusammen.|We study together.|نتعلم معاً.`,
{th:1,tbl:[['Pronoun','Ending','lernen'],['ich','-e','ich lerne'],['du','-st','du lernst'],['er / sie / es','-t','er lernt'],['wir','-en','wir lernen'],['ihr','-t','ihr lernt'],['sie / Sie','-en','sie lernen']],
noteAr:`خذ المصدر (der Infinitiv) مثل lernen. احذف -en لتحصل على الجذر (der Stamm): lern-. ثم أضف النهاية المناسبة لكل ضمير.
إذا انتهى الجذر بحرف t أو d فأضف e قبل -st و-t: du arbeitest، er arbeitet.
كلمة gern بعد الفعل تعني أنك تحب هذا الفعل: Sie kocht gern.`}),
P('a1-irregular','A1','core','Verbs that change their vowel',
`Some very common verbs change their stem vowel, but only for du and er/sie/es. The other persons are regular. Learn the changed form with the verb.
e becomes i or ie: sprechen, du sprichst, er spricht. essen, du isst, er isst. lesen, du liest. sehen, du siehst. nehmen, du nimmst. geben, du gibst.
a becomes ä: fahren, du fährst, er fährt. schlafen, du schläfst.
"wissen" (to know a fact) is its own irregular verb: ich weiß, du weißt, er weiß.`,
`Er spricht gut Englisch.|He speaks English well.|هو يتكلم الإنجليزية جيداً.
Du sprichst schnell.|You speak fast.|أنت تتكلم بسرعة.
Ich esse einen Apfel.|I am eating an apple.|آكل تفاحة.
Sie isst kein Fleisch.|She does not eat meat.|هي لا تأكل اللحم.
Er fährt nach Berlin.|He is travelling to Berlin.|هو يسافر إلى برلين.|fahren: to go by vehicle. The a becomes ä for er.|fahren: الذهاب بوسيلة نقل. والحرف a يصبح ä مع er.
Du fährst mit dem Bus.|You go by bus.|أنت تذهب بالحافلة.
Sie liest ein Buch.|She is reading a book.|هي تقرأ كتاباً.
Du siehst müde aus.|You look tired.|تبدو متعباً.|aussehen: to look (like). It is a separable verb: du siehst ... aus.|aussehen: يبدو. وهو فعل منفصل: du siehst ... aus.
Er schläft lange.|He sleeps for a long time.|هو ينام طويلاً.
Nimmst du den Bus?|Are you taking the bus?|هل تركب الحافلة؟
Sie gibt mir das Rezept.|She gives me the prescription.|هي تعطيني الوصفة الطبية.
Ich weiß es nicht.|I do not know.|لا أعرف.
Weißt du, wo die Apotheke ist?|Do you know where the pharmacy is?|هل تعرف أين الصيدلية؟`,
{th:1,tbl:[['','sprechen','fahren','essen'],['ich','spreche','fahre','esse'],['du','sprichst','fährst','isst'],['er / sie / es','spricht','fährt','isst'],['wir','sprechen','fahren','essen'],['ihr','sprecht','fahrt','esst'],['sie / Sie','sprechen','fahren','essen']],
noteAr:`بعض الأفعال الشائعة جداً تغيّر حرف العلة في الجذر، لكن فقط مع du ومع er/sie/es. أما بقية الضمائر فتبقى منتظمة. تعلّم الصيغة المتغيرة مع الفعل.
حرف e يصبح i أو ie: sprechen (du sprichst)، lesen (du liest)، sehen (du siehst)، nehmen (du nimmst)، geben (du gibst).
حرف a يصبح ä: fahren (du fährst)، schlafen (du schläfst).
الفعل wissen (يعرف معلومة) شاذ: ich weiß، du weißt، er weiß.`}),
P('a1-gender1','A1','core','Nouns at home: learn them with der, die, das',
`Always learn a noun together with its article. There is no safe way to guess the gender from the meaning, so learn "der Tisch", not "Tisch". All nouns are written with a capital letter. These are the first things in a home.`,
`der Tisch|the table|الطاولة
der Stuhl|the chair|الكرسي
das Bett|the bed|السرير
das Fenster|the window|النافذة
die Tür|the door|الباب
die Lampe|the lamp|المصباح
das Zimmer|the room|الغرفة
die Küche|the kitchen|المطبخ
das Bad|the bathroom|الحمّام
der Schlüssel|the key|المفتاح
das Haus|the house|البيت
der Computer|the computer|الحاسوب
das Handy|the mobile phone|الهاتف المحمول
die Tasche|the bag|الحقيبة`,
{noteAr:`تعلّم الاسم دائماً مع أداته. لا توجد طريقة مضمونة لتخمين الجنس من المعنى، لذلك احفظ «der Tisch» وليس «Tisch» فقط. وكل الأسماء تُكتب بحرف كبير. هذه أول الأشياء في البيت.`}),
P('a1-gender2','A1','core','Gender from word endings',
`Some endings give away the gender.
-ung, -heit, -keit, -schaft, -ion: always die. (die Wohnung, die Gesundheit, die Freundschaft, die Information)
-er for people: usually der (der Lehrer).
-chen and -lein: always das (das Mädchen).
-ment: das (das Medikament).
Days, months and seasons: always der (der Montag, der Sommer).`,
`die Wohnung|the flat|الشقة|-ung is always die.|النهاية -ung دائماً die.
die Gesundheit|health|الصحة|-heit is always die.|النهاية -heit دائماً die.
die Möglichkeit|the possibility|الإمكانية|-keit is always die.|النهاية -keit دائماً die.
die Information|the information|المعلومة|-ion is always die.|النهاية -ion دائماً die.
die Freundschaft|friendship|الصداقة|-schaft is always die.|النهاية -schaft دائماً die.
der Lehrer|the teacher (male)|المعلم|-er for a male person: der.|النهاية -er لشخص مذكر: der.
das Mädchen|the girl|الفتاة|-chen is always das, even for a girl.|النهاية -chen دائماً das حتى للفتاة.
der Montag|Monday|يوم الاثنين|Days are always der.|أيام الأسبوع دائماً der.
der Sommer|summer|الصيف|Seasons are always der.|الفصول دائماً der.
das Medikament|the medicine|الدواء|-ment is das.|النهاية -ment هي das.`,
{noteAr:`بعض النهايات تكشف الجنس.
-ung و-heit و-keit و-schaft و-ion: دائماً die.
-er لشخص مذكر: غالباً der.
-chen و-lein: دائماً das.
-ment: غالباً das.
أيام الأسبوع والأشهر والفصول: دائماً der.`}),
P('a1-plural','A1','core','The plural: die Mehrzahl',
`The plural article is always die. The noun itself changes in one of five ways: add -e (Tag, Tage), add -er (Kind, Kinder), add -n or -en (Frau, Frauen), add -s (Auto, Autos), or no ending. Many also add an umlaut: Apfel, Äpfel. There is no reliable rule, so learn the plural together with the noun, as dictionaries show it.`,
`der Tag, die Tage|the day, the days|اليوم، الأيام
das Buch, die Bücher|the book, the books|الكتاب، الكتب|Umlaut and -er: u becomes ü.|حرف u يصبح ü مع النهاية -er.
die Frau, die Frauen|the woman, the women|المرأة، النساء
das Auto, die Autos|the car, the cars|السيارة، السيارات|Foreign words often take -s.|الكلمات الأجنبية تأخذ غالباً النهاية -s.
der Lehrer, die Lehrer|the teacher, the teachers|المعلم، المعلمون|Words ending in -er often stay the same.|الكلمات المنتهية بـ -er لا تتغير غالباً.
der Apfel, die Äpfel|the apple, the apples|التفاحة، التفاح
die Stadt, die Städte|the city, the cities|المدينة، المدن
der Mann, die Männer|the man, the men|الرجل، الرجال
das Zimmer, die Zimmer|the room, the rooms|الغرفة، الغرف
die Tasche, die Taschen|the bag, the bags|الحقيبة، الحقائب
das Hotel, die Hotels|the hotel, the hotels|الفندق، الفنادق
der Arzt, die Ärzte|the doctor, the doctors|الطبيب، الأطباء
das Medikament, die Medikamente|the medicine, the medicines|الدواء، الأدوية
die Wohnung, die Wohnungen|the flat, the flats|الشقة، الشقق|-ung always makes -ungen.|النهاية -ung تصبح دائماً -ungen.
der Freund, die Freunde|the friend, the friends|الصديق، الأصدقاء
die Mutter, die Mütter|the mother, the mothers|الأم، الأمهات
der Bruder, die Brüder|the brother, the brothers|الأخ، الإخوة
das Foto, die Fotos|the photo, the photos|الصورة، الصور
der Patient, die Patienten|the patient, the patients|المريض، المرضى
die Hand, die Hände|the hand, the hands|اليد، الأيدي`,
{noteAr:`أداة الجمع هي دائماً die. أما الاسم نفسه فيتغيّر بإحدى خمس طرق: إضافة -e (Tag, Tage) أو -er (Kind, Kinder) أو -n/-en (Frau, Frauen) أو -s (Auto, Autos) أو بلا نهاية. وكثير منها يضيف نقطتي umlaut: Apfel, Äpfel. لا توجد قاعدة موثوقة، لذلك تعلّم الجمع مع الاسم كما يظهر في القاموس.`})
];
const A1V=[
P('a1-questions','A1','core','Questions and the W-words',
`Yes/no question: the verb comes first. "Sprichst du Deutsch?" W-question: W-word first, then the verb in second place. "Wo wohnst du?"
The W-words (die W-Fragen): wer (who), was (what), wo (where), woher (where from), wohin (where to), wann (when), wie (how), warum (why), wie viel (how much), wie viele (how many).`,
`Wer ist das?|Who is that?|من هذا؟
Was ist das?|What is that?|ما هذا؟
Wo wohnst du?|Where do you live?|أين تسكن؟
Woher kommst du?|Where do you come from?|من أين أنت؟|woher asks about origin.|woher تسأل عن الأصل أو البلد.
Ich komme aus Ägypten.|I come from Egypt.|أنا من مصر.
Wohin gehst du?|Where are you going?|إلى أين تذهب؟|wohin asks about direction.|wohin تسأل عن الاتجاه.
Ich gehe nach Hause.|I am going home.|أنا ذاهب إلى البيت.
Wann kommst du?|When are you coming?|متى تأتي؟
Wie viel kostet das Brot?|How much does the bread cost?|كم يكلّف الخبز؟
Wie viele Kinder haben Sie?|How many children do you have?|كم طفلًا لديك؟
Warum lernst du Deutsch?|Why are you learning German?|لماذا تتعلم الألمانية؟
Wie alt ist er?|How old is he?|كم عمره؟
Wie heißt das auf Deutsch?|What is that called in German?|ماذا يُسمّى هذا بالألمانية؟
Was machst du heute?|What are you doing today?|ماذا تفعل اليوم؟
Wo ist der Bahnhof?|Where is the station?|أين محطة القطار؟
Wo ist die Apotheke?|Where is the pharmacy?|أين الصيدلية؟
Wo arbeitest du?|Where do you work?|أين تعمل؟
Kommst du aus Ägypten?|Do you come from Egypt?|هل أنت من مصر؟|A yes/no question: the verb is first.|سؤال بنعم أو لا: يأتي الفعل أولًا.
Sprichst du Deutsch?|Do you speak German?|هل تتكلم الألمانية؟
Ja, ein bisschen.|Yes, a little.|نعم، قليلًا.
Hast du Zeit?|Do you have time?|هل لديك وقت؟
Ist das dein Buch?|Is that your book?|هل هذا كتابك؟
Was möchten Sie?|What would you like?|ماذا تريد؟
Wie komme ich zum Bahnhof?|How do I get to the station?|كيف أصل إلى محطة القطار؟`,
{noteAr:`سؤال نعم/لا: يأتي الفعل أولًا. Sprichst du Deutsch؟ وسؤال بأداة استفهام: تأتي أداة الاستفهام أولًا ثم الفعل في المكان الثاني. Wo wohnst du؟
أدوات الاستفهام (die W-Fragen): wer من، was ماذا، wo أين، woher من أين، wohin إلى أين، wann متى، wie كيف، warum لماذا، wie viel كم (للكمية)، wie viele كم (للعدد).`}),
P('a1-negation','A1','core','Saying no: nicht and kein',
`Two words for "not". kein negates a noun that has "ein" or no article: ein Auto becomes kein Auto. nicht negates everything else: verbs, adjectives, names, and nouns with der/die/das or mein/dein.
kein has the same endings as ein: keinen (masculine accusative), keine (feminine and plural), kein (neuter).`,
`Ich habe keine Zeit.|I have no time.|ليس لدي وقت.
Ich habe kein Auto.|I do not have a car.|ليس لدي سيارة.|Auto is neuter, so kein.|Auto محايد، لذلك kein.
Er hat keinen Bruder.|He has no brother.|ليس له أخ.|Bruder is masculine, accusative: keinen.|Bruder مذكر ومفعول به: keinen.
Sie hat keine Katze.|She has no cat.|ليس لديها قطة.
Das ist kein Problem.|That is not a problem.|هذه ليست مشكلة.
Das ist keine Apotheke.|That is not a pharmacy.|هذه ليست صيدلية.
Ich trinke keinen Kaffee.|I do not drink coffee.|أنا لا أشرب القهوة.
Ich esse kein Brot.|I do not eat bread.|أنا لا آكل الخبز.
Ich mag keinen Fisch.|I do not like fish.|لا أحب السمك.
Ich spreche kein Deutsch.|I do not speak German.|لا أتكلم الألمانية.
Das ist kein Kaffee, das ist Tee.|That is not coffee, that is tea.|هذا ليس قهوة، هذا شاي.
Ich bin nicht krank.|I am not ill.|أنا لست مريضًا.|nicht comes after sein and before an adjective.|nicht تأتي بعد sein وقبل الصفة.
Er ist nicht hier.|He is not here.|هو ليس هنا.
Das ist nicht gut.|That is not good.|هذا ليس جيدًا.
Wir arbeiten heute nicht.|We do not work today.|لا نعمل اليوم.|With a verb, nicht usually goes to the end.|مع الفعل تأتي nicht غالبًا في آخر الجملة.
Ich komme nicht.|I am not coming.|لن آتي.
Ich verstehe das nicht.|I do not understand that.|لا أفهم هذا.
Das ist nicht mein Buch.|That is not my book.|هذا ليس كتابي.|With mein, use nicht, not kein.|مع mein نستخدم nicht وليس kein.
Ich kenne den Arzt nicht.|I do not know the doctor.|لا أعرف الطبيب.
Das Essen ist nicht teuer.|The food is not expensive.|الطعام ليس غاليًا.
Nein, ich habe keinen Hunger.|No, I am not hungry.|لا، لست جائعًا.
Nicht heute.|Not today.|ليس اليوم.
Noch nicht.|Not yet.|ليس بعد.`,
{noteAr:`كلمتان للنفي. kein تنفي الاسم الذي معه ein أو بلا أداة: ein Auto تصبح kein Auto. أما nicht فتنفي كل شيء آخر: الأفعال والصفات والأسماء ومعها der/die/das أو mein/dein.
kein تأخذ نهايات ein نفسها: keinen للمذكر المفعول به، وkeine للمؤنث والجمع، وkein للمحايد.`}),
P('a1-modals','A1','core','Modal verbs: können, müssen, wollen',
`A modal verb takes the second place and the main verb goes to the end as an infinitive: "Ich muss heute arbeiten."
The modals change in the singular: ich kann, du kannst, er kann. In the plural they look like the infinitive: wir können, sie können.
können = can, müssen = must, wollen = want, dürfen = may, sollen = should, möchten = would like.`,
`Ich kann schwimmen.|I can swim.|أستطيع السباحة.
Kannst du mir helfen?|Can you help me?|هل تستطيع مساعدتي؟|The main verb "helfen" goes to the end.|الفعل الأساسي helfen يذهب إلى آخر الجملة.
Ich kann nicht kommen.|I cannot come.|لا أستطيع أن آتي.
Er kann gut kochen.|He can cook well.|يستطيع أن يطبخ جيدًا.
Wir können morgen kommen.|We can come tomorrow.|نستطيع أن نأتي غدًا.
Ich muss arbeiten.|I have to work.|يجب أن أعمل.
Du musst viel lernen.|You have to study a lot.|عليك أن تتعلم كثيرًا.
Sie muss zum Arzt gehen.|She has to go to the doctor.|عليها أن تذهب إلى الطبيب.
Wir müssen jetzt gehen.|We have to go now.|علينا أن نذهب الآن.
Ich muss heute nicht arbeiten.|I do not have to work today.|لا يلزم أن أعمل اليوم.|müssen + nicht means "do not need to".|müssen مع nicht تعني «ليس مضطرًا».
Ich will Deutsch lernen.|I want to learn German.|أريد أن أتعلم الألمانية.
Er will nach Deutschland ziehen.|He wants to move to Germany.|يريد أن ينتقل إلى ألمانيا.
Ich möchte einen Termin machen.|I would like to make an appointment.|أريد أن أحجز موعدًا.
Möchten Sie einen Termin machen?|Would you like to make an appointment?|هل تريد أن تحجز موعدًا؟
Darf ich hier sitzen?|May I sit here?|هل يُسمح لي بالجلوس هنا؟
Darf ich Sie etwas fragen?|May I ask you something?|هل يمكنني أن أسألك شيئًا؟
Hier darf man nicht rauchen.|You may not smoke here.|يُمنع التدخين هنا.
Du darfst jetzt gehen.|You may go now.|يمكنك أن تذهب الآن.
Du sollst mehr Wasser trinken.|You should drink more water.|عليك أن تشرب ماءً أكثر.
Der Patient soll viel schlafen.|The patient should sleep a lot.|على المريض أن ينام كثيرًا.
Ihr müsst pünktlich sein.|You (plural) must be on time.|عليكم أن تكونوا في الموعد.
Sie können hier warten.|You can wait here.|يمكنكم الانتظار هنا.
Kannst du langsamer sprechen?|Can you speak more slowly?|هل تستطيع أن تتكلم ببطء أكثر؟
Ich kann das nicht lesen.|I cannot read that.|لا أستطيع قراءة هذا.`,
{th:1,tbl:[['','können','müssen','wollen','dürfen','sollen'],['ich','kann','muss','will','darf','soll'],['du','kannst','musst','willst','darfst','sollst'],['er/sie/es','kann','muss','will','darf','soll'],['wir','können','müssen','wollen','dürfen','sollen'],['ihr','könnt','müsst','wollt','dürft','sollt'],['sie/Sie','können','müssen','wollen','dürfen','sollen']],noteAr:`الفعل المساعد (das Modalverb) يأخذ المكان الثاني، والفعل الأساسي يذهب إلى آخر الجملة بصيغة المصدر: Ich muss heute arbeiten.
تتغير هذه الأفعال في المفرد: ich kann، du kannst، er kann. وفي الجمع تشبه المصدر: wir können، sie können.
können تعني يستطيع، müssen يجب، wollen يريد، dürfen يُسمح له، sollen عليه أن، möchten يودّ.`}),
P('a1-separable','A1','core','Separable verbs: aufstehen, anrufen, einkaufen',
`Many German verbs have a prefix that splits off: aufstehen (to get up). In a normal sentence the verb stays in second place and the prefix goes to the very end: "Ich stehe um sieben Uhr auf."
With a modal verb the verb stays whole at the end: "Ich muss früh aufstehen."`,
`aufstehen|to get up|يستيقظ / ينهض
Ich stehe um sieben Uhr auf.|I get up at seven o'clock.|أستيقظ في السابعة.|The prefix "auf" goes to the end.|البادئة auf تذهب إلى آخر الجملة.
Ich muss früh aufstehen.|I have to get up early.|يجب أن أستيقظ باكرًا.|After a modal, the verb stays whole.|بعد الفعل المساعد يبقى الفعل كاملًا.
anrufen|to call (by phone)|يتصل هاتفيًا
Ich rufe dich an.|I will call you.|سأتصل بك.
Rufst du mich an?|Will you call me?|هل ستتصل بي؟
einkaufen|to shop|يتسوّق
Wir kaufen im Supermarkt ein.|We shop at the supermarket.|نتسوّق من السوبرماركت.
Ich will heute einkaufen.|I want to go shopping today.|أريد أن أتسوّق اليوم.
ankommen|to arrive|يصل
Der Zug kommt um acht Uhr an.|The train arrives at eight o'clock.|القطار يصل في الثامنة.
abfahren|to depart|يغادر (مركبة)
Der Bus fährt um zehn Uhr ab.|The bus leaves at ten o'clock.|الحافلة تغادر في العاشرة.
anfangen|to begin|يبدأ
Der Kurs fängt um neun Uhr an.|The course begins at nine o'clock.|الدورة تبدأ في التاسعة.
aufhören|to stop, to finish|يتوقف / ينتهي
Der Unterricht hört um zwölf Uhr auf.|The class ends at twelve o'clock.|الدرس ينتهي في الثانية عشرة.
mitkommen|to come along|يأتي مع الآخرين
Kommst du mit?|Are you coming along?|هل ستأتي معنا؟
Er kann heute nicht mitkommen.|He cannot come along today.|لا يستطيع أن يأتي معنا اليوم.
fernsehen|to watch TV|يشاهد التلفاز
Er sieht abends fern.|He watches TV in the evening.|هو يشاهد التلفاز في المساء.
zurückkommen|to come back|يعود
Ich komme um fünf Uhr zurück.|I come back at five o'clock.|أعود في الخامسة.
aufmachen|to open|يفتح
Machst du das Fenster auf?|Are you opening the window?|هل ستفتح النافذة؟
zumachen|to close|يغلق
Ich mache die Tür zu.|I close the door.|أغلق الباب.
aussteigen|to get off|ينزل (من مركبة)
Wir steigen am Bahnhof aus.|We get off at the station.|ننزل في المحطة.`,
{noteAr:`كثير من الأفعال الألمانية لها بادئة تنفصل: aufstehen تعني ينهض. في الجملة العادية يبقى الفعل في المكان الثاني وتذهب البادئة إلى آخر الجملة تمامًا: Ich stehe um sieben Uhr auf.
مع الفعل المساعد يبقى الفعل كاملًا في الآخر: Ich muss früh aufstehen.`}),
P('a1-imperative','A1','core','Giving instructions: the imperative',
`Three forms. du: the verb stem, no ending: "Komm!" Sie: the verb, then Sie: "Kommen Sie!" ihr: the ihr form: "Kommt!"
Irregular verbs with e to i change for du: sprechen, "Sprich!"; lesen, "Lies!"; nehmen, "Nimm!". Separable verbs send the prefix to the end: "Hör zu!"
sein is special: "Sei pünktlich!", "Seien Sie pünktlich!"`,
`Komm!|Come! (to one friend)|تعال!
Kommen Sie!|Come! (formal)|تفضّل بالقدوم! (رسمي)
Warte bitte.|Wait, please. (to one friend)|انتظر من فضلك.
Warten Sie bitte.|Wait, please. (formal)|انتظر من فضلك. (رسمي)
Sprich langsam!|Speak slowly! (to one friend)|تكلّم ببطء!|sprechen changes e to i: sprich.|الفعل sprechen يغيّر e إلى i: sprich.
Lies den Text!|Read the text! (to one friend)|اقرأ النص!|lesen becomes lies.|الفعل lesen يصبح lies.
Nimm das Buch!|Take the book! (to one friend)|خذ الكتاب!
Hör zu!|Listen! (to one friend)|اسمع!|zuhören is separable: the prefix goes to the end.|الفعل zuhören منفصل: تذهب البادئة إلى الآخر.
Seid leise!|Be quiet! (to several friends)|اهدؤوا! (لعدة أصدقاء)
Sei pünktlich!|Be on time! (to one friend)|كن في الموعد!
Seien Sie bitte pünktlich.|Please be on time. (formal)|من فضلك كن في الموعد. (رسمي)
Machen Sie bitte den Mund auf.|Please open your mouth.|افتح فمك من فضلك.
Atmen Sie tief ein.|Breathe in deeply.|خذ نفسًا عميقًا.
Bleiben Sie im Bett.|Stay in bed.|ابقَ في السرير.
Trink viel Wasser!|Drink a lot of water!|اشرب ماءً كثيرًا!
Rufen Sie mich an.|Call me.|اتصل بي.
Schreiben Sie Ihren Namen.|Write your name.|اكتب اسمك.
Gehen Sie geradeaus.|Go straight ahead.|امشِ إلى الأمام مباشرة.
Biegen Sie links ab.|Turn left.|انعطف يسارًا.
Biegen Sie rechts ab.|Turn right.|انعطف يمينًا.
Fahr vorsichtig!|Drive carefully! (to one friend)|قُد بحذر!
Nehmen Sie Platz, bitte.|Please take a seat.|تفضّل بالجلوس.`,
{noteAr:`للأمر ثلاث صيغ. للمفرد المخاطب du: جذر الفعل بلا نهاية، Komm! وللرسمي Sie: الفعل ثم Sie، Kommen Sie! ولجمع المخاطبين ihr: صيغة ihr، Kommt!
الأفعال التي تغيّر e إلى i تفعل ذلك مع du: sprechen → Sprich! وlesen → Lies! وnehmen → Nimm! والأفعال المنفصلة تُرسل البادئة إلى الآخر: Hör zu!
sein فعل خاص: Sei pünktlich! وSeien Sie pünktlich!`}),
P('a1-calendar','A1','core','Days, months and dates',
`The days: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. All are masculine: der Montag. "On Monday" is "am Montag".
The months are masculine too: der Januar. "In May" is "im Mai".
Ordinal numbers ("the first"): 1 to 19 add -te (der vierte), 20 and up add -ste (der zwanzigste). Irregular: erste, dritte, siebte, achte. "On the fifth of May" is "am fünften Mai".`,
`Heute ist Montag.|Today is Monday.|اليوم هو الاثنين.
Heute ist Dienstag.|Today is Tuesday.|اليوم هو الثلاثاء.
Heute ist Mittwoch.|Today is Wednesday.|اليوم هو الأربعاء.
Heute ist Donnerstag.|Today is Thursday.|اليوم هو الخميس.
Heute ist Freitag.|Today is Friday.|اليوم هو الجمعة.
Heute ist Samstag.|Today is Saturday.|اليوم هو السبت.
Heute ist Sonntag.|Today is Sunday.|اليوم هو الأحد.
Am Montag habe ich einen Termin.|On Monday I have an appointment.|يوم الاثنين لدي موعد.|"am" with a day of the week.|am مع أيام الأسبوع.
Am Wochenende habe ich frei.|At the weekend I am off.|في عطلة نهاية الأسبوع أكون في إجازة.
Welcher Tag ist heute?|What day is it today?|ما هو اليوم؟
der Januar|January|يناير
der Februar|February|فبراير
der März|March|مارس
der April|April|أبريل
der Mai|May|مايو
der Juni|June|يونيو
der Juli|July|يوليو
der August|August|أغسطس
der September|September|سبتمبر
der Oktober|October|أكتوبر
der November|November|نوفمبر
der Dezember|December|ديسمبر
Mein Geburtstag ist im September.|My birthday is in September.|عيد ميلادي في سبتمبر.|"im" with months.|im مع الشهور.
Heute ist der erste Mai.|Today is the first of May.|اليوم هو الأول من مايو.|Irregular: erste.|شاذة: erste.
Heute ist der dritte Mai.|Today is the third of May.|اليوم هو الثالث من مايو.|Irregular: dritte.|شاذة: dritte.
Heute ist der siebte Juni.|Today is the seventh of June.|اليوم هو السابع من يونيو.
Morgen ist der zwanzigste Dezember.|Tomorrow is the twentieth of December.|غدًا هو العشرون من ديسمبر.|From 20 on: -ste.|من العشرين فما فوق: -ste.
Der Termin ist am fünften Mai.|The appointment is on the fifth of May.|الموعد في الخامس من مايو.|"am" + ordinal + -n.|am + العدد الترتيبي + n.
Wann hast du Geburtstag?|When is your birthday?|متى عيد ميلادك؟
Welches Datum ist heute?|What is the date today?|ما هو تاريخ اليوم؟`,
{noteAr:`أيام الأسبوع: Montag الاثنين، Dienstag الثلاثاء، Mittwoch الأربعاء، Donnerstag الخميس، Freitag الجمعة، Samstag السبت، Sonntag الأحد. كلها مذكرة: der Montag. و«يوم الاثنين» تُقال am Montag.
الشهور مذكرة أيضًا: der Januar. و«في مايو» تُقال im Mai.
الأعداد الترتيبية («الأول، الثاني»): من 1 إلى 19 نضيف -te (der vierte)، ومن 20 فما فوق نضيف -ste (der zwanzigste). والشاذة: erste وdritte وsiebte وachte. و«في الخامس من مايو» تُقال am fünften Mai.`}),
P('a1-shop','A1','core','Shopping',
`Useful phrases for the market and the supermarket. "Ich nehme das" means "I will take that". For prices say the number, then Euro: "zwölf Euro fünfzig".`,
`Ich möchte ein Kilo Äpfel.|I would like a kilo of apples.|أريد كيلو تفاح.
Haben Sie Brot?|Do you have bread?|هل لديكم خبز؟
Wo finde ich die Milch?|Where do I find the milk?|أين أجد الحليب؟
Das ist zu teuer.|That is too expensive.|هذا غالٍ جدًا.
Das ist billig.|That is cheap.|هذا رخيص.
Ich nehme das.|I will take that.|سآخذ هذا.
Kann ich mit Karte zahlen?|Can I pay by card?|هل يمكنني الدفع بالبطاقة؟
Zahlen Sie bar oder mit Karte?|Do you pay in cash or by card?|هل تدفع نقدًا أم بالبطاقة؟
Bar, bitte.|Cash, please.|نقدًا من فضلك.
Das macht fünf Euro.|That comes to five euros.|المجموع خمسة يورو.
Das macht zusammen zwölf Euro fünfzig.|That comes to twelve euros fifty altogether.|المجموع اثنا عشر يورو وخمسون سنتًا.
Möchten Sie noch etwas?|Would you like anything else?|هل تريد شيئًا آخر؟
Nein, danke, das ist alles.|No, thank you, that is all.|لا، شكرًا، هذا كل شيء.
Wo ist die Kasse?|Where is the checkout?|أين الصندوق؟
Wann schließt der Supermarkt?|When does the supermarket close?|متى يغلق السوبرماركت؟
Ich suche eine Jacke.|I am looking for a jacket.|أبحث عن جاكيت.`,
{noteAr:`عبارات مفيدة للسوق والسوبرماركت. Ich nehme das تعني «سآخذ هذا». للأسعار قل الرقم ثم Euro: zwölf Euro fünfzig.`}),
P('a1-doctor','A1','health','At the doctor: symptoms and pain',
`To say where it hurts: "Mein Hals tut weh" (my throat hurts) or "Ich habe Kopfschmerzen" (I have a headache). The doctor asks "Wo tut es weh?" and "Seit wann?"
Mir ist schlecht means "I feel sick (nauseous)".`,
`Ich bin krank.|I am ill.|أنا مريض.
Ich habe Kopfschmerzen.|I have a headache.|عندي صداع.
Ich habe Bauchschmerzen.|I have a stomachache.|عندي ألم في البطن.
Mein Hals tut weh.|My throat hurts.|حلقي يؤلمني.|"weh tun" means to hurt.|weh tun تعني يؤلم.
Mir tut der Rücken weh.|My back hurts.|ظهري يؤلمني.
Ich habe Husten.|I have a cough.|عندي سعال.
Ich habe Schnupfen.|I have a cold (runny nose).|عندي زكام.
Ich habe Fieber.|I have a fever.|عندي حرارة.
Mir ist schlecht.|I feel sick.|أشعر بالغثيان.
Ich habe Schmerzen.|I am in pain.|أشعر بألم.
Wo tut es weh?|Where does it hurt?|أين الألم؟
Hier tut es weh.|It hurts here.|الألم هنا.
Seit wann haben Sie die Schmerzen?|Since when have you had the pain?|منذ متى لديك هذا الألم؟
Seit zwei Tagen.|For two days.|منذ يومين.
Ich brauche ein Rezept.|I need a prescription.|أحتاج إلى وصفة طبية.
Nehmen Sie die Tabletten zweimal am Tag.|Take the tablets twice a day.|خذ الأقراص مرتين في اليوم.
Ich bin allergisch gegen Penicillin.|I am allergic to penicillin.|عندي حساسية من البنسلين.
Die Apotheke ist neben der Praxis.|The pharmacy is next to the practice.|الصيدلية بجانب العيادة.
Der Arzt untersucht den Patienten.|The doctor examines the patient.|الطبيب يفحص المريض.
Die Krankenschwester misst den Blutdruck.|The nurse measures the blood pressure.|الممرضة تقيس ضغط الدم.`,
{noteAr:`لتقول أين الألم: Mein Hals tut weh (حلقي يؤلمني) أو Ich habe Kopfschmerzen (عندي صداع). ويسأل الطبيب: Wo tut es weh؟ وSeit wann؟
Mir ist schlecht تعني «أشعر بالغثيان».`}),
P('a1-directions','A1','core','Directions and public transport',
`To ask the way: "Wo ist ...?" or "Wie komme ich zum ...?" To answer: links (left), rechts (right), geradeaus (straight ahead).
"zum" is zu + dem: zum Bahnhof, zum Krankenhaus.`,
`Entschuldigung, wo ist die Haltestelle?|Excuse me, where is the bus stop?|عفوًا، أين موقف الحافلة؟
Wie komme ich zum Krankenhaus?|How do I get to the hospital?|كيف أصل إلى المستشفى؟
Die Apotheke ist rechts.|The pharmacy is on the right.|الصيدلية على اليمين.
Das Krankenhaus ist links.|The hospital is on the left.|المستشفى على اليسار.
Es ist nicht weit.|It is not far.|ليس بعيدًا.
Es ist ganz in der Nähe.|It is very close by.|إنه قريب جدًا من هنا.
Ich fahre mit dem Bus.|I go by bus.|أذهب بالحافلة.
Ich fahre mit der U-Bahn.|I go by underground.|أذهب بالمترو.
Der Zug fährt von Gleis drei ab.|The train leaves from platform three.|القطار يغادر من الرصيف الثالث.
Eine Fahrkarte nach Berlin, bitte.|A ticket to Berlin, please.|تذكرة إلى برلين من فضلك.
Der nächste Bus kommt in zehn Minuten.|The next bus comes in ten minutes.|الحافلة التالية تأتي بعد عشر دقائق.`,
{noteAr:`للسؤال عن الطريق: Wo ist ...؟ أو Wie komme ich zum ...؟ وللجواب: links يسار، rechts يمين، geradeaus إلى الأمام.
zum هي zu + dem: zum Bahnhof، zum Krankenhaus.`})
];
const A1W=[
P('a1-case','A1','core','Nominative and accusative: der becomes den',
`The subject of the sentence is in the nominative. The thing that receives the action (the direct object) is in the accusative. Only the masculine changes: der becomes den, ein becomes einen. Die, das, eine, ein stay the same.
"Der Mann kauft einen Tisch": the man is the subject (der), the table is the object (einen).`,
`Der Hund ist groß.|The dog is big.|الكلب كبير.|Subject: nominative, so "der".|الفاعل في حالة الرفع، لذلك der.
Ich sehe den Hund.|I see the dog.|أرى الكلب.|Object: accusative, so "den".|المفعول به في حالة النصب، لذلك den.
Ich sehe die Frau.|I see the woman.|أرى المرأة.|Feminine does not change.|المؤنث لا يتغيّر.
Ich sehe das Kind.|I see the child.|أرى الطفل.|Neuter does not change.|المحايد لا يتغيّر.
Ich kaufe einen Tisch.|I buy a table.|أشتري طاولة.|der Tisch becomes einen Tisch.|der Tisch تصبح einen Tisch.
Ich kaufe eine Lampe.|I buy a lamp.|أشتري مصباحًا.
Ich kaufe ein Buch.|I buy a book.|أشتري كتابًا.
Der Mann kauft einen Apfel.|The man buys an apple.|الرجل يشتري تفاحة.|Der Mann is the subject, einen Apfel the object.|Der Mann هو الفاعل وeinen Apfel هو المفعول به.
Die Frau liest den Brief.|The woman reads the letter.|المرأة تقرأ الرسالة.
Ich brauche einen Stift.|I need a pen.|أحتاج إلى قلم.
Er hat einen Hund.|He has a dog.|عنده كلب.
Ich trinke den Tee.|I drink the tea.|أشرب الشاي.
Kennst du den Arzt?|Do you know the doctor?|هل تعرف الطبيب؟
Ich suche den Schlüssel.|I am looking for the key.|أبحث عن المفتاح.
Der Schlüssel ist hier.|The key is here.|المفتاح هنا.
Ich lese eine Zeitung.|I read a newspaper.|أقرأ جريدة.
Er isst einen Fisch.|He eats a fish.|هو يأكل سمكة.
Ich nehme den Bus.|I take the bus.|أركب الحافلة.
Wir besuchen einen Freund.|We visit a friend.|نزور صديقًا.
Hast du einen Stift?|Do you have a pen?|هل عندك قلم؟
Er kauft ein Handy.|He buys a mobile phone.|هو يشتري هاتفًا.
Sie hat eine Wohnung in Berlin.|She has a flat in Berlin.|عندها شقة في برلين.`,
{th:1,tbl:[['','nominative','accusative'],['masculine','der / ein','den / einen'],['feminine','die / eine','die / eine'],['neuter','das / ein','das / ein'],['plural','die','die']],noteAr:`فاعل الجملة في حالة الرفع (Nominativ). والشيء الذي يقع عليه الفعل (المفعول به) في حالة النصب (Akkusativ). المذكر وحده يتغيّر: der يصبح den، وein يصبح einen. أما die وdas وeine وein فتبقى كما هي.
Der Mann kauft einen Tisch: الرجل هو الفاعل (der)، والطاولة هي المفعول به (einen).`}),
P('a1-possessive','A1','core','Possessives: mein, dein, sein, ihr',
`mein (my), dein (your), sein (his), ihr (her), unser (our), euer (your, plural), ihr (their), Ihr (your, formal). They take the same endings as ein: meine for feminine and plural, meinen for masculine accusative.
The word depends on the owner: "sein Vater" (his father), "ihre Mutter" (her mother).`,
`Das ist mein Bruder.|That is my brother.|هذا أخي.
Das ist meine Schwester.|That is my sister.|هذه أختي.|Feminine: meine.|المؤنث: meine.
Das ist mein Kind.|That is my child.|هذا طفلي.
Das sind meine Eltern.|These are my parents.|هؤلاء والداي.|Plural: meine.|الجمع: meine.
Wie heißt dein Bruder?|What is your brother called?|ما اسم أخيك؟
Wo wohnt deine Familie?|Where does your family live?|أين تسكن عائلتك؟
Sein Vater ist Arzt.|His father is a doctor.|أبوه طبيب.|sein = his.|sein تعني «له» للمذكر.
Ihre Mutter ist Lehrerin.|Her mother is a teacher.|أمها معلمة.|ihr = her.|ihr تعني «لها» للمؤنث.
Unser Haus ist klein.|Our house is small.|بيتنا صغير.
Euer Auto ist schön.|Your car is nice. (to several people)|سيارتكم جميلة.
Ist das Ihr Auto?|Is that your car? (formal)|هل هذه سيارتك؟ (رسمي)
Ich liebe meine Familie.|I love my family.|أحب عائلتي.
Ich besuche meinen Bruder.|I visit my brother.|أزور أخي.|Masculine accusative: meinen.|المذكر في النصب: meinen.
Er besucht seinen Vater.|He visits his father.|هو يزور أباه.
Sie besucht ihre Mutter.|She visits her mother.|هي تزور أمها.
Wir besuchen unsere Eltern.|We visit our parents.|نزور والدينا.
Hast du deinen Schlüssel?|Do you have your key?|هل معك مفتاحك؟
Das ist mein Handy.|That is my phone.|هذا هاتفي.
Meine Tasche ist hier.|My bag is here.|حقيبتي هنا.`,
{noteAr:`الضمائر الملكية: mein (لي)، dein (لك)، sein (له)، ihr (لها)، unser (لنا)، euer (لكم)، ihr (لهم)، Ihr (لحضرتك). وتأخذ نهايات ein نفسها: meine للمؤنث والجمع، وmeinen للمذكر في النصب.
الكلمة تتبع المالك: sein Vater (أبوه)، ihre Mutter (أمها).`}),
P('a1-family','A1','core','Family',
`Learn each family word with its article. die Eltern (parents) and die Geschwister (siblings) exist only in the plural.`,
`die Familie|the family|العائلة
der Vater|the father|الأب
der Sohn|the son|الابن
die Tochter|the daughter|الابنة
die Eltern|the parents|الوالدان|Only plural.|تُستخدم في الجمع فقط.
die Geschwister|the siblings|الإخوة والأخوات|Only plural.|تُستخدم في الجمع فقط.
der Großvater|the grandfather|الجد
die Großmutter|the grandmother|الجدة
der Onkel|the uncle|العم أو الخال
die Tante|the aunt|العمة أو الخالة
Ich habe zwei Geschwister.|I have two siblings.|عندي أخوان (أخ وأخت، أو أختان).
Wie viele Geschwister hast du?|How many siblings do you have?|كم أخًا وأختًا عندك؟
Mein Vater ist Ingenieur.|My father is an engineer.|أبي مهندس.
Meine Mutter arbeitet als Lehrerin.|My mother works as a teacher.|أمي تعمل معلمة.
Ich bin verheiratet.|I am married.|أنا متزوج.
Ich bin ledig.|I am single.|أنا أعزب.
Das ist meine Frau.|That is my wife.|هذه زوجتي.
Das ist mein Mann.|That is my husband.|هذا زوجي.
Meine Familie wohnt in Ägypten.|My family lives in Egypt.|عائلتي تسكن في مصر.`,
{noteAr:`تعلّم كل كلمة مع أداة تعريفها. die Eltern (الوالدان) وdie Geschwister (الإخوة) لا تُستخدمان إلا في الجمع.`}),
P('a1-daily','A1','core','A normal day',
`Putting it together: time words, separable verbs and the verb in second place. "Um sieben Uhr stehe ich auf" and "Ich stehe um sieben Uhr auf" are both correct: the verb stays in second place.`,
`Ich frühstücke um halb acht.|I have breakfast at half past seven.|أتناول الفطور في السابعة والنصف.
Ich dusche am Morgen.|I shower in the morning.|أستحم في الصباح.
Ich fahre um acht Uhr zur Arbeit.|I go to work at eight o'clock.|أذهب إلى العمل في الثامنة.
Ich arbeite von neun bis siebzehn Uhr.|I work from nine to five (17:00).|أعمل من التاسعة حتى الخامسة مساءً.
Um zwölf Uhr esse ich zu Mittag.|At twelve o'clock I have lunch.|في الثانية عشرة أتناول الغداء.|The verb "esse" stays in second place.|الفعل esse يبقى في المكان الثاني.
Nach der Arbeit gehe ich einkaufen.|After work I go shopping.|بعد العمل أذهب للتسوق.
Ich koche das Abendessen.|I cook dinner.|أطبخ العشاء.
Am Abend sehe ich fern.|In the evening I watch TV.|في المساء أشاهد التلفاز.
Ich gehe um elf Uhr ins Bett.|I go to bed at eleven o'clock.|أذهب إلى السرير في الحادية عشرة.
Ich lerne zwei Stunden Deutsch.|I study German for two hours.|أتعلم الألمانية ساعتين.
Am Wochenende schlafe ich lange.|At the weekend I sleep late.|في عطلة نهاية الأسبوع أنام طويلًا.
Wir gehen zusammen spazieren.|We go for a walk together.|نذهب معًا في نزهة.
Ich putze die Wohnung.|I clean the flat.|أنظّف الشقة.
Ich mache Sport.|I do sport.|أمارس الرياضة.`,
{noteAr:`نجمع الآن ما تعلمناه: كلمات الوقت والأفعال المنفصلة والفعل في المكان الثاني. الجملتان Um sieben Uhr stehe ich auf وIch stehe um sieben Uhr auf صحيحتان: الفعل يبقى في المكان الثاني.`}),
P('a1-weather','A1','core','Weather',
`German uses "es" for the weather: Es regnet (it rains), Es schneit (it snows). "Die Sonne scheint" means the sun shines.`,
`Wie ist das Wetter?|What is the weather like?|كيف الطقس؟
Es regnet.|It is raining.|السماء تمطر.
Es schneit.|It is snowing.|الثلج يتساقط.
Die Sonne scheint.|The sun is shining.|الشمس مشرقة.
Heute scheint die Sonne.|Today the sun is shining.|اليوم الشمس مشرقة.
Morgen regnet es.|Tomorrow it will rain.|غدًا ستمطر.|German often uses the present for the near future.|تستخدم الألمانية المضارع غالبًا للمستقبل القريب.
Es ist heiß.|It is hot.|الجو حار.
Es ist warm.|It is warm.|الجو دافئ.
Es ist windig.|It is windy.|الجو عاصف.
Es ist bewölkt.|It is cloudy.|الجو غائم.
Wie warm ist es?|How warm is it?|كم درجة الحرارة؟
Es sind zehn Grad.|It is ten degrees.|الحرارة عشر درجات.
Im Winter schneit es in Deutschland.|In winter it snows in Germany.|في الشتاء يتساقط الثلج في ألمانيا.
In Ägypten ist es im Sommer sehr heiß.|In Egypt it is very hot in summer.|في مصر يكون الجو حارًا جدًا في الصيف.`,
{noteAr:`تستخدم الألمانية es مع الطقس: Es regnet (تمطر)، Es schneit (يتساقط الثلج). و Die Sonne scheint تعني «الشمس مشرقة».`}),
P('a1-phone','A1','core','On the phone',
`On the phone people say their name first: "Hier ist Ahmed." Ask "Mit wem spreche ich?" to find out who is calling. Use Sie with strangers.`,
`Hallo, hier ist Ahmed.|Hello, this is Ahmed.|مرحبًا، معك أحمد.
Mit wem spreche ich?|Who am I speaking to?|مع من أتكلم؟
Kann ich bitte Frau Schmidt sprechen?|May I speak to Mrs Schmidt, please?|هل يمكنني التحدث إلى السيدة شميت من فضلك؟
Frau Schmidt ist leider nicht da.|Mrs Schmidt is unfortunately not here.|السيدة شميت ليست هنا للأسف.
Rufen Sie später noch einmal an.|Call again later.|اتصل مرة أخرى لاحقًا.
Ich rufe Sie später zurück.|I will call you back later.|سأعاود الاتصال بك لاحقًا.
Wie ist Ihre Telefonnummer?|What is your phone number?|ما هو رقم هاتفك؟
Ich möchte einen Termin vereinbaren.|I would like to arrange an appointment.|أريد أن أحجز موعدًا.
Haben Sie am Dienstag Zeit?|Do you have time on Tuesday?|هل لديك وقت يوم الثلاثاء؟
Die Leitung ist besetzt.|The line is busy.|الخط مشغول.
Ich verstehe Sie schlecht.|I cannot understand you well.|لا أفهمك جيدًا.
Können Sie das bitte wiederholen?|Can you repeat that, please?|هل يمكنك أن تعيد ذلك من فضلك؟`,
{noteAr:`في الهاتف يقول الناس اسمهم أولًا: Hier ist Ahmed. وللسؤال عن المتصل: Mit wem spreche ich؟ استخدم Sie مع الغرباء.`}),
P('a1-prepositions','A1','core','Small words: in, mit, zu, aus, bei, für',
`Prepositions decide the case. mit, zu, aus, bei, von, nach always take the dative: "mit dem Bus", "zu der Apotheke" (zur). für, ohne take the accusative: "für den Arzt".
in, auf, an, vor, unter, neben take the dative for "where?" and the accusative for "where to?": "Ich bin im Büro" (where) but "Ich gehe ins Büro" (where to).
The dative changes the article: der and das become dem, die becomes der, and in the plural add -n.`,
`Ich wohne in der Stadt.|I live in the city.|أسكن في المدينة.
Er ist im Büro.|He is in the office.|هو في المكتب.|im = in dem. Where? dative.|im هي in dem. سؤال «أين؟» يأخذ الجر.
Wir sind im Krankenhaus.|We are in the hospital.|نحن في المستشفى.
Ich gehe ins Büro.|I go to the office.|أذهب إلى المكتب.|ins = in das. Where to? accusative.|ins هي in das. سؤال «إلى أين؟» يأخذ النصب.
Ich gehe ins Krankenhaus.|I go to the hospital.|أذهب إلى المستشفى.
Ich fahre mit dem Zug.|I travel by train.|أسافر بالقطار.|mit + dative: dem.|mit مع حالة الجر: dem.
Ich gehe mit meiner Schwester.|I go with my sister.|أذهب مع أختي.
Ich gehe zum Arzt.|I go to the doctor.|أذهب إلى الطبيب.|zum = zu dem.|zum هي zu dem.
Ich gehe zur Apotheke.|I go to the pharmacy.|أذهب إلى الصيدلية.|zur = zu der.|zur هي zu der.
Ich komme aus der Schweiz.|I come from Switzerland.|أنا من سويسرا.
Das Geschenk ist von meinem Bruder.|The present is from my brother.|الهدية من أخي.
Ich wohne bei meinen Eltern.|I live with my parents.|أسكن عند والديّ.
Das ist für dich.|That is for you.|هذا لك.
Ich trinke Kaffee ohne Zucker.|I drink coffee without sugar.|أشرب القهوة بدون سكر.
Ich warte auf den Bus.|I wait for the bus.|أنتظر الحافلة.
Das Buch liegt auf dem Tisch.|The book is on the table.|الكتاب على الطاولة.
Die Tasche steht unter dem Tisch.|The bag is under the table.|الحقيبة تحت الطاولة.
Das Bild hängt an der Wand.|The picture hangs on the wall.|الصورة معلّقة على الجدار.
Das Auto steht vor dem Haus.|The car is in front of the house.|السيارة أمام البيت.`,
{noteAr:`حرف الجر يحدد الحالة الإعرابية. mit وzu وaus وbei وvon وnach تأخذ دائمًا حالة الجر (Dativ): mit dem Bus، zur Apotheke. وfür وohne تأخذان النصب (Akkusativ): für den Arzt.
in وauf وan وvor وunter وneben تأخذ الجر للسؤال «أين؟» والنصب للسؤال «إلى أين؟»: Ich bin im Büro (أين) لكن Ich gehe ins Büro (إلى أين).
الجر يغيّر الأداة: der وdas تصبحان dem، وdie تصبح der، وفي الجمع نضيف -n.`}),
P('a1-body','A1','health','The body',
`Body words with their articles. To say something hurts: "Mein Kopf tut weh" (singular) and "Meine Augen tun weh" (plural, so "tun").`,
`der Kopf|the head|الرأس
der Hals|the neck, the throat|الرقبة أو الحلق
der Arm|the arm|الذراع
das Bein|the leg|الساق
der Fuß|the foot|القدم
der Bauch|the stomach, the belly|البطن
der Rücken|the back|الظهر
das Herz|the heart|القلب
das Auge|the eye|العين
das Ohr|the ear|الأذن
die Nase|the nose|الأنف
der Mund|the mouth|الفم
der Zahn|the tooth|السن
der Finger|the finger|الإصبع
das Knie|the knee|الركبة
die Schulter|the shoulder|الكتف
Mein Kopf tut weh.|My head hurts.|رأسي يؤلمني.
Meine Augen tun weh.|My eyes hurt.|عيناي تؤلمانني.|Plural: "tun", not "tut".|الجمع: tun وليس tut.
Mein Bein tut weh.|My leg hurts.|ساقي تؤلمني.
Mir tut der Fuß weh.|My foot hurts.|قدمي تؤلمني.
Ich habe Zahnschmerzen.|I have a toothache.|عندي ألم في الأسنان.
Mein Herz schlägt schnell.|My heart is beating fast.|قلبي يخفق بسرعة.`,
{noteAr:`كلمات الجسم مع أدوات تعريفها. لتقول إن شيئًا يؤلمك: Mein Kopf tut weh (مفرد) وMeine Augen tun weh (جمع، لذلك tun).`}),
P('a1-clinic','A1','health','At the clinic or hospital',
`First visit to a practice or hospital: registration, forms, the waiting room, the insurance card. Use Sie with staff.`,
`Wo ist die Anmeldung?|Where is the registration desk?|أين مكتب التسجيل؟
Bitte füllen Sie das Formular aus.|Please fill in the form.|املأ الاستمارة من فضلك.|ausfüllen is separable.|ausfüllen فعل منفصل.
Haben Sie eine Versicherung?|Do you have insurance?|هل لديك تأمين؟
Hier ist meine Gesundheitskarte.|Here is my health insurance card.|هذه بطاقتي الصحية.
Bitte warten Sie im Wartezimmer.|Please wait in the waiting room.|انتظر في غرفة الانتظار من فضلك.
Das Wartezimmer ist dort.|The waiting room is over there.|غرفة الانتظار هناك.
Die Ärztin kommt gleich.|The doctor (female) will come right away.|الطبيبة ستأتي حالًا.
Ich habe einen Termin um zehn Uhr.|I have an appointment at ten o'clock.|لدي موعد في العاشرة.
Wie ist Ihr Geburtsdatum?|What is your date of birth?|ما هو تاريخ ميلادك؟
Ich bin am zehnten Mai geboren.|I was born on the tenth of May.|وُلدت في العاشر من مايو.
Der Patient liegt auf Station drei.|The patient is on ward three.|المريض في القسم الثالث.
Die Krankenschwester bringt die Medikamente.|The nurse brings the medicines.|الممرضة تحضر الأدوية.`,
{noteAr:`أول زيارة لعيادة أو مستشفى: التسجيل والاستمارات وغرفة الانتظار وبطاقة التأمين. استخدم Sie مع الموظفين.`})
];
const A2U=[
P('a2-perfect','A2','core','The perfect tense: talking about the past',
`Most past events use the perfect tense: haben or sein in second place, and the participle at the end. "Ich habe gearbeitet."
Regular participles: ge + stem + t (arbeiten, gearbeitet). Strong verbs: ge + changed stem + en (lesen, gelesen).
No ge- with verbs on be-, ver-, er- (besucht, verstanden) or on -ieren (studiert).
sein, not haben, with movement and change: gegangen, gefahren, gekommen, geblieben, geworden, aufgestanden.
Separable verbs put ge- inside: aufgestanden, angerufen, angekommen.`,
`Ich habe heute viel gearbeitet.|I worked a lot today.|عملت كثيرًا اليوم.|Regular: ge + arbeit + et.|فعل منتظم: ge + arbeit + et.
Hast du das Buch gelesen?|Have you read the book?|هل قرأت الكتاب؟|Strong verb: lesen, gelesen.|فعل قوي: lesen ثم gelesen.
Wir haben in Berlin gewohnt.|We lived in Berlin.|سكنّا في برلين.
Er ist nach Hause gegangen.|He went home.|ذهب إلى البيت.|Movement: sein, not haben.|حركة: نستخدم sein لا haben.
Ich bin mit dem Zug gefahren.|I travelled by train.|سافرت بالقطار.
Sie ist gestern gekommen.|She came yesterday.|جاءت أمس.
Wir sind zu Hause geblieben.|We stayed at home.|بقينا في البيت.|bleiben takes sein.|الفعل bleiben يأخذ sein.
Ich habe einen Termin gemacht.|I made an appointment.|حجزت موعدًا.
Der Arzt hat mich untersucht.|The doctor examined me.|فحصني الطبيب.|untersuchen has no ge-.|الفعل untersuchen بلا ge-.
Ich habe die Tabletten genommen.|I took the tablets.|أخذت الأقراص.
Hast du schon gegessen?|Have you eaten yet?|هل أكلت بعد؟
Ich habe noch nicht gegessen.|I have not eaten yet.|لم آكل بعد.
Sie hat mir geholfen.|She helped me.|ساعدتني.
Er hat das nicht verstanden.|He did not understand that.|لم يفهم ذلك.|verstehen has no ge-.|الفعل verstehen بلا ge-.
Ich habe Medizin studiert.|I studied medicine.|درست الطب.|Verbs on -ieren take no ge-.|الأفعال المنتهية بـ -ieren بلا ge-.
Das hat gut funktioniert.|That worked well.|هذا نجح جيدًا.
Ich bin früh aufgestanden.|I got up early.|استيقظت باكرًا.|Separable: ge- goes inside.|الفعل المنفصل: ge- في الوسط.
Er hat mich angerufen.|He called me.|اتصل بي.
Wann bist du angekommen?|When did you arrive?|متى وصلت؟
Die Schmerzen sind besser geworden.|The pain has got better.|تحسّن الألم.|werden, geworden, with sein.|werden ثم geworden مع sein.
Ich habe nichts gegessen.|I ate nothing.|لم آكل شيئًا.`,
{th:1,tbl:[['','haben','sein'],['most verbs','gearbeitet, gelesen, gemacht',''],['movement and change','','gegangen, gefahren, gekommen'],['stay, become','','geblieben, geworden']],noteAr:`معظم أحداث الماضي تُقال بالزمن التام (Perfekt): haben أو sein في المكان الثاني، واسم المفعول (Partizip) في آخر الجملة. Ich habe gearbeitet.
الأفعال المنتظمة: ge + الجذر + t (arbeiten ثم gearbeitet). والأفعال القوية: ge + الجذر المتغير + en (lesen ثم gelesen).
ولا نضيف ge- مع الأفعال المبدوءة بـ be- أو ver- أو er- (besucht، verstanden) ولا مع المنتهية بـ -ieren (studiert).
ونستخدم sein لا haben مع الحركة والتغيّر: gegangen، gefahren، gekommen، geblieben، geworden، aufgestanden.
والأفعال المنفصلة تضع ge- في وسطها: aufgestanden، angerufen، angekommen.`}),
P('a2-dative','A2','core','The dative case',
`The dative is the case of the indirect object: the person something is given to, helped, or belongs to. "Ich helfe dem Mann."
Articles in the dative: der and das become dem, die becomes der, and the plural adds -n: den Kindern.
Some verbs always take the dative: helfen, danken, gefallen, gehören, passen, schmecken, antworten, folgen.
The dative pronouns: mir, dir, ihm, ihr, uns, euch, ihnen.`,
`Ich helfe dem Mann.|I help the man.|أساعد الرجل.|helfen always takes the dative.|الفعل helfen يأخذ الجر دائمًا.
Wir danken Ihnen für die Hilfe.|We thank you for the help.|نشكركم على المساعدة.
Ich danke dir.|I thank you.|أشكرك.
Das Buch gehört dem Lehrer.|The book belongs to the teacher.|الكتاب للمعلم.
Der Termin passt mir gut.|The appointment suits me well.|الموعد يناسبني.
Die Suppe schmeckt dem Kind.|The soup tastes good to the child.|الحساء يعجب الطفل.
Ich antworte der Ärztin.|I answer the doctor (female).|أجيب الطبيبة.
Ich gebe dem Patienten die Tabletten.|I give the patient the tablets.|أعطي المريض الأقراص.
Ich gebe der Patientin das Rezept.|I give the patient (female) the prescription.|أعطي المريضة الوصفة.
Er zeigt mir den Weg.|He shows me the way.|يريني الطريق.
Das gefällt mir sehr.|I like that very much.|هذا يعجبني كثيرًا.
Ich wünsche dir gute Besserung.|I wish you a speedy recovery.|أتمنى لك الشفاء العاجل.
Es geht mir gut.|I am well.|أنا بخير.
Das tut mir leid.|I am sorry.|أنا آسف.
Er hilft seinem Vater.|He helps his father.|يساعد أباه.|Possessive in the dative: seinem.|الملكية في الجر: seinem.
Mit dem Auto fahre ich zur Arbeit.|I drive to work by car.|أذهب إلى العمل بالسيارة.
Nach dem Essen gehe ich spazieren.|After the meal I go for a walk.|بعد الأكل أذهب في نزهة.
Seit einem Jahr lerne ich Deutsch.|I have been learning German for a year.|أتعلم الألمانية منذ سنة.
Von wem ist das Geschenk?|Who is the present from?|مِمَّن الهدية؟
Ich spreche mit ihm.|I speak with him.|أتحدث معه.`,
{th:1,tbl:[['','masculine','feminine','neuter','plural'],['nominative','der','die','das','die'],['accusative','den','die','das','die'],['dative','dem','der','dem','den + n']],noteAr:`الجر (Dativ) حالة المفعول به غير المباشر: الشخص الذي يُعطى له شيء أو يُساعد أو يُنتمي إليه شيء. Ich helfe dem Mann.
أدوات الجر: der وdas تصبحان dem، وdie تصبح der، والجمع يضيف n: den Kindern.
وهناك أفعال تأخذ الجر دائمًا: helfen وdanken وgefallen وgehören وpassen وschmecken وantworten وfolgen.
وضمائر الجر: mir وdir وihm وihr وuns وeuch وihnen.`}),
P('a2-twoway','A2','core','Where or where to: the nine prepositions',
`These nine prepositions take the dative for a place (wo?) and the accusative for a direction (wohin?).
"Ich bin im Büro" (where, dative). "Ich gehe ins Büro" (where to, accusative).
in + dem = im, in + das = ins, an + dem = am, an + das = ans.`,
`Ich bin im Büro.|I am in the office.|أنا في المكتب.|Place: dative, im = in dem.|مكان: جر، وim هي in dem.
Ich gehe in die Apotheke.|I go into the pharmacy.|أدخل إلى الصيدلية.|Direction: accusative, so in die.|اتجاه: نصب، لذلك in die.
Die Tabletten liegen auf dem Tisch.|The tablets are on the table.|الأقراص على الطاولة.|Place: dative, auf dem.|مكان: جر، auf dem.
Ich lege das Buch auf den Tisch.|I put the book on the table.|أضع الكتاب على الطاولة.|Direction: accusative.|اتجاه: نصب.
Die Katze sitzt unter dem Stuhl.|The cat is sitting under the chair.|القطة جالسة تحت الكرسي.
Die Katze läuft unter den Stuhl.|The cat runs under the chair.|القطة تجري إلى تحت الكرسي.
Der Schrank steht an der Wand.|The cupboard stands against the wall.|الخزانة عند الجدار.
Ich hänge das Bild an die Wand.|I hang the picture on the wall.|أعلّق الصورة على الجدار.
Der Bus steht vor der Praxis.|The bus is in front of the practice.|الحافلة أمام العيادة.
Ich stelle das Auto vor das Haus.|I put the car in front of the house.|أضع السيارة أمام البيت.
Der Garten ist hinter dem Haus.|The garden is behind the house.|الحديقة خلف البيت.
Das Krankenhaus ist neben dem Park.|The hospital is next to the park.|المستشفى بجانب المنتزه.
Ich gehe in die Schule.|I go to school.|أذهب إلى المدرسة.|Feminine: die stays die.|المؤنث: die تبقى die.
Wir sind in der Stadt.|We are in the city.|نحن في المدينة.
Er arbeitet in einem Krankenhaus.|He works in a hospital.|يعمل في مستشفى.
Wir treffen uns am Bahnhof.|We meet at the station.|نتقابل في محطة القطار.|am = an dem.|am هي an dem.
Wir warten auf den Arzt.|We are waiting for the doctor.|ننتظر الطبيب.|auf + accusative with warten.|auf مع النصب بعد warten.
Ich freue mich auf das Wochenende.|I look forward to the weekend.|أتطلع إلى عطلة نهاية الأسبوع.
Ich denke an dich.|I think of you.|أفكر فيك.
Sie wohnt in einer kleinen Wohnung.|She lives in a small flat.|تسكن في شقة صغيرة.`,
{noteAr:`حروف الجر التسعة هذه تأخذ الجر للمكان (wo؟) والنصب للاتجاه (wohin؟).
Ich bin im Büro (أين، جر). وIch gehe ins Büro (إلى أين، نصب).
وin + dem = im، وin + das = ins، وan + dem = am، وan + das = ans.`}),
P('a2-compare','A2','core','Comparing: faster, better, best',
`Comparative: add -er to the adjective, then "als" for the comparison. "schneller als ich" (faster than me). Many short adjectives add an umlaut: alt, älter; groß, größer.
Superlative: "am" + adjective + -sten: "am schnellsten". With "der/die/das" it is "-ste": "der beste Arzt".
Irregular: gut, besser, am besten; gern, lieber, am liebsten; viel, mehr, am meisten; hoch, höher, am höchsten.`,
`Der Zug ist schneller als der Bus.|The train is faster than the bus.|القطار أسرع من الحافلة.
Mein Bruder ist älter als ich.|My brother is older than me.|أخي أكبر مني.
Berlin ist größer als Bonn.|Berlin is bigger than Bonn.|برلين أكبر من بون.
Ich bin genauso müde wie du.|I am as tired as you.|أنا متعب مثلك تمامًا.|"so ... wie" for equal.|so ... wie للمساواة.
Das Wetter ist heute besser als gestern.|The weather is better today than yesterday.|الطقس اليوم أفضل من أمس.
Dieses Medikament ist besser.|This medicine is better.|هذا الدواء أفضل.
Der Arzt sagt, ich soll mehr schlafen.|The doctor says I should sleep more.|يقول الطبيب إن عليّ أن أنام أكثر.
Ich trinke lieber Tee.|I prefer to drink tea.|أفضّل شرب الشاي.
Am liebsten trinke ich Wasser.|Most of all I like drinking water.|أكثر ما أحب أن أشرب الماء.
Der schnellste Zug fährt um acht.|The fastest train leaves at eight.|أسرع قطار يغادر في الثامنة.
Das ist die beste Lösung.|That is the best solution.|هذا أفضل حل.
Er ist der jüngste Patient hier.|He is the youngest patient here.|هو أصغر مريض هنا.
Ich gehe am liebsten zu Fuß.|I prefer to walk.|أفضل المشي.
Das Zimmer ist kleiner als das andere.|The room is smaller than the other one.|الغرفة أصغر من الأخرى.
Welches ist billiger?|Which one is cheaper?|أيهما أرخص؟
Je mehr ich lerne, desto besser verstehe ich.|The more I learn, the better I understand.|كلما تعلمت أكثر فهمت أفضل.|"je ... desto" grows together.|je ... desto تعني «كلما».`,
{noteAr:`المقارنة: نضيف -er إلى الصفة ثم als للمقارنة: schneller als ich (أسرع مني). وكثير من الصفات القصيرة تضيف umlaut: alt ثم älter، وgroß ثم größer.
والتفضيل: am + الصفة + sten، مثل am schnellsten. ومع der/die/das تكون -ste: der beste Arzt.
والشاذة: gut ثم besser ثم am besten، وgern ثم lieber ثم am liebsten، وviel ثم mehr ثم am meisten، وhoch ثم höher ثم am höchsten.`}),
P('a2-subordinate','A2','core','Joining sentences: weil, dass, wenn, obwohl',
`With weil (because), dass (that), wenn (if, when) and obwohl (although), the conjugated verb moves to the very end of the clause. "Ich lerne Deutsch, weil ich in Deutschland arbeiten will."
With "denn" the word order stays normal: "Ich bleibe zu Hause, denn ich bin krank."
If the clause comes first, the main clause starts with the verb: "Weil ich krank bin, bleibe ich zu Hause."`,
`Ich lerne Deutsch, weil ich in Deutschland arbeiten will.|I am learning German because I want to work in Germany.|أتعلم الألمانية لأنني أريد العمل في ألمانيا.|"will" goes to the end.|الفعل will في الآخر.
Ich bleibe zu Hause, weil ich krank bin.|I am staying at home because I am ill.|أبقى في البيت لأنني مريض.
Er kann nicht kommen, weil er arbeiten muss.|He cannot come because he has to work.|لا يستطيع المجيء لأنه يجب أن يعمل.
Ich glaube, dass er Recht hat.|I think that he is right.|أعتقد أنه على حق.|dass sends "hat" to the end.|dass تُرسل hat إلى الآخر.
Sie sagt, dass sie morgen kommt.|She says that she is coming tomorrow.|تقول إنها ستأتي غدًا.
Ich weiß, dass das schwer ist.|I know that this is difficult.|أعرف أن هذا صعب.
Wenn ich Zeit habe, gehe ich schwimmen.|When I have time, I go swimming.|عندما يكون لدي وقت أذهب للسباحة.|Clause first: the main verb follows.|الجملة الثانوية أولًا: يأتي الفعل بعدها.
Wenn es morgen regnet, bleibe ich zu Hause.|If it rains tomorrow, I will stay at home.|إذا أمطرت غدًا سأبقى في البيت.
Ich rufe dich an, wenn ich angekommen bin.|I will call you when I have arrived.|سأتصل بك عندما أصل.
Obwohl ich müde bin, lerne ich weiter.|Although I am tired, I keep studying.|رغم أنني متعب، أستمر في التعلم.
Er geht zur Arbeit, obwohl er Fieber hat.|He goes to work although he has a fever.|يذهب إلى العمل رغم أن عنده حرارة.
Ich bleibe zu Hause, denn ich bin krank.|I am staying at home, because I am ill.|أبقى في البيت، لأنني مريض.|After "denn" the word order is normal.|بعد denn يبقى ترتيب الكلمات عاديًا.
Ich komme nicht, weil ich keine Zeit habe.|I am not coming because I have no time.|لن آتي لأنه ليس لدي وقت.
Sie arbeitet im Krankenhaus, weil sie Ärztin ist.|She works in the hospital because she is a doctor.|تعمل في المستشفى لأنها طبيبة.
Ich hoffe, dass du bald gesund wirst.|I hope that you get well soon.|أرجو أن تتعافى قريبًا.`,
{noteAr:`مع weil (لأن) وdass (أن) وwenn (إذا أو عندما) وobwohl (رغم أن) ينتقل الفعل المصرّف إلى آخر الجملة الثانوية. Ich lerne Deutsch, weil ich in Deutschland arbeiten will.
ومع denn يبقى ترتيب الكلمات عاديًا: Ich bleibe zu Hause, denn ich bin krank.
وإذا جاءت الجملة الثانوية أولًا، بدأت الجملة الرئيسية بالفعل: Weil ich krank bin, bleibe ich zu Hause.`})
];
const A2H=[
P('a2-hospital-it','A2','health','Hospital IT: the systems and the records',
`The words you meet in a German hospital IT department. Most nouns are feminine when they end in -ung, -heit, -keit, -schaft, -tät, -tion, and all of these are feminine: die Aufnahme, die Entlassung, die Berechtigung, die Datenbank.
"der Zugang" means access to a system and also an IV line. "die Schnittstelle" is the interface between two systems.
Data protection (der Datenschutz) and confidentiality (die Schweigepflicht) are strong in Germany: never write patient names anywhere they do not belong.`,
`das Krankenhausinformationssystem|the hospital information system|نظام معلومات المستشفى|Often shortened to KIS.|يُختصر غالبًا إلى KIS.
die Patientenakte|the patient record|ملف المريض
Ich öffne die Patientenakte im System.|I open the patient record in the system.|أفتح ملف المريض في النظام.
die Aufnahme|the admission|القبول، دخول المريض
die Entlassung|the discharge|الخروج، تسريح المريض
der Befund|the findings, the report|نتيجة الفحص
die Station|the ward|القسم
die Zuweisung|the referral, the assignment|الإحالة
das Labor|the laboratory|المختبر
Die Blutprobe geht ins Labor.|The blood sample goes to the laboratory.|عينة الدم تذهب إلى المختبر.
der Zugang|access, also an IV line|الوصول، وأيضًا خط الوريد
Ich habe keinen Zugang zu diesem Bereich.|I have no access to this area.|ليس لدي وصول إلى هذا القسم.
das Passwort|the password|كلمة المرور
das Benutzerkonto|the user account|حساب المستخدم
die Berechtigung|the permission|الصلاحية
die Software|the software|البرنامج
die Datenbank|the database|قاعدة البيانات
die Schnittstelle|the interface between systems|الواجهة بين نظامين
der Datenschutz|data protection|حماية البيانات
die Schweigepflicht|the duty of confidentiality|واجب السرية
der Notfall|the emergency|الحالة الطارئة
Ich dokumentiere die Aufnahme im System.|I document the admission in the system.|أوثّق القبول في النظام.
Der Befund ist noch nicht da.|The report is not there yet.|النتيجة لم تصل بعد.
Bitte schicken Sie den Befund an die Station.|Please send the report to the ward.|أرسل النتيجة إلى القسم من فضلك.
Die Datenbank wird jede Nacht gesichert.|The database is backed up every night.|تُؤخذ نسخة احتياطية من قاعدة البيانات كل ليلة.`,
{noteAr:`كلمات تقابلها في قسم تقنية المعلومات في مستشفى ألماني. الأسماء التي تنتهي بـ ung أو heit أو keit أو schaft أو tät أو tion مؤنثة دائماً. ومن الأمثلة: die Aufnahme، die Entlassung، die Berechtigung، die Datenbank.
كلمة der Zugang تعني الوصول إلى نظام، وتعني أيضًا خط الوريد. أما die Schnittstelle فهي الواجهة بين نظامين.
حماية البيانات (der Datenschutz) والسرية (die Schweigepflicht) صارمتان في ألمانيا: لا تكتب أسماء المرضى في أي مكان لا يجب أن تكون فيه.`}),
P('a2-passive','A2','health','The passive: what is done, not who does it',
`The passive says what happens to something. Present passive: werden in second place, the participle at the end. "Die Akte wird geöffnet."
The person who does it can be added with "von": "Der Befund wird von der Ärztin geschrieben."
Reports and hospital procedures use the passive a lot, because the action matters more than the person.`,
`Die Patientenakte wird geöffnet.|The patient record is opened.|يُفتح ملف المريض.
Der Patient wird aufgenommen.|The patient is admitted.|يُقبل المريض.
Die Blutprobe wird ins Labor geschickt.|The blood sample is sent to the laboratory.|تُرسل عينة الدم إلى المختبر.
Die Daten werden gespeichert.|The data are stored.|تُحفظ البيانات.
Der Befund wird an die Station geschickt.|The report is sent to the ward.|تُرسل النتيجة إلى القسم.
Das Formular wird ausgefüllt.|The form is filled in.|تُملأ الاستمارة.
Die Medikamente werden dokumentiert.|The medicines are documented.|تُوثَّق الأدوية.
Der Termin wird verschoben.|The appointment is postponed.|يُؤجَّل الموعد.
Die Untersuchung wird morgen gemacht.|The examination is done tomorrow.|يُجرى الفحص غدًا.
Das Zimmer wird gereinigt.|The room is cleaned.|تُنظَّف الغرفة.
Die Patienten werden entlassen.|The patients are discharged.|يُخرَج المرضى.
Wann wird der Patient entlassen?|When is the patient discharged?|متى يُخرَج المريض؟
Die Werte werden eingetragen.|The values are entered.|تُدخَل القيم.
Das System wird aktualisiert.|The system is updated.|يُحدَّث النظام.
Der Befund wird von der Ärztin geschrieben.|The report is written by the doctor.|تُكتب النتيجة بواسطة الطبيبة.|The doer comes with "von".|الفاعل يُذكر بعد von.
Die Tabletten werden dreimal am Tag gegeben.|The tablets are given three times a day.|تُعطى الأقراص ثلاث مرات في اليوم.`,
{noteAr:`المبني للمجهول يقول ما يحدث للشيء، لا من يفعله. في المضارع: werden في المكان الثاني واسم المفعول في آخر الجملة. Die Akte wird geöffnet.
ويمكن ذكر من يفعل الفعل بـ von: Der Befund wird von der Ärztin geschrieben.
تستخدم التقارير وإجراءات المستشفى المبني للمجهول كثيرًا، لأن الحدث أهم من الشخص.`}),
P('a2-ward','A2','health','The ward day: Visite, Übergabe, Dienstplan',
`The working day on a ward. "Visite" is the doctors' round, "Übergabe" is the handover between shifts, "Dienstplan" is the roster, "Dienst" is a shift or being on duty.
Useful verbs: aufnehmen (admit), entlassen (discharge), verlegen (move to another ward), eintragen (enter into the record), dokumentieren (document).`,
`die Visite|the doctors' ward round|الجولة الطبية
die Übergabe|the handover between shifts|تسليم المناوبة
die Schicht|the shift|المناوبة
der Dienstplan|the duty roster|جدول المناوبات
Ich arbeite in der Frühschicht.|I work the early shift.|أعمل في المناوبة الصباحية.
Die Übergabe ist um sieben Uhr.|The handover is at seven o'clock.|تسليم المناوبة في السابعة.
Bei der Visite gehen die Ärzte von Zimmer zu Zimmer.|During the ward round the doctors go from room to room.|في الجولة الطبية ينتقل الأطباء من غرفة إلى غرفة.
Ich trage die Werte in die Akte ein.|I enter the values in the record.|أُدخل القيم في الملف.
Der Patient wird auf Station drei verlegt.|The patient is moved to ward three.|يُنقل المريض إلى القسم الثالث.
Wir nehmen heute zwei Patienten auf.|We are admitting two patients today.|نقبل اليوم مريضين.
Bitte dokumentieren Sie alles.|Please document everything.|وثّق كل شيء من فضلك.
Der Arzt braucht den Befund vor der Visite.|The doctor needs the report before the ward round.|يحتاج الطبيب النتيجة قبل الجولة.
Die Schwester misst Fieber und Blutdruck.|The nurse measures temperature and blood pressure.|الممرضة تقيس الحرارة وضغط الدم.
Ich habe die Übergabe für heute Abend vorbereitet.|I have prepared the handover for this evening.|أعددت تسليم المناوبة لهذا المساء.
Am Wochenende habe ich keinen Dienst.|At the weekend I am not on duty.|في عطلة نهاية الأسبوع ليس لدي مناوبة.
Der Patient klagt über Schmerzen.|The patient complains of pain.|المريض يشكو من الألم.
Die Entlassung ist für morgen geplant.|The discharge is planned for tomorrow.|الخروج مقرر غدًا.
Ich rufe die Station an.|I call the ward.|أتصل بالقسم.
Können Sie mir den Dienstplan für nächste Woche schicken?|Can you send me next week's roster?|هل يمكنك إرسال جدول المناوبات للأسبوع القادم؟`,
{noteAr:`يوم العمل في القسم. Visite هي جولة الأطباء، وÜbergabe هي تسليم المناوبة، وDienstplan جدول المناوبات، وDienst مناوبة أو خدمة.
وأفعال مفيدة: aufnehmen يقبل المريض، وentlassen يخرجه، وverlegen ينقله إلى قسم آخر، وeintragen يُدخل في السجل، وdokumentieren يوثّق.`})
];
const A2B=[
P('a2-modalpast','A2','core','The past of modal verbs',
`In the past, modals use the Präteritum even in speech: konnte, musste, wollte, durfte, sollte. There is no ge- form in normal use.
With another verb, the second verb goes to the end as an infinitive: "Ich konnte nicht kommen."
If you do use the perfect, the word order is haben + infinitive + modal infinitive: "Ich habe nicht kommen können."`,
`Ich konnte nicht kommen.|I could not come.|لم أستطع المجيء.
Ich musste gestern arbeiten.|I had to work yesterday.|اضطررت للعمل أمس.
Er wollte nach Deutschland fahren.|He wanted to go to Germany.|أراد أن يذهب إلى ألمانيا.
Wir durften nicht rauchen.|We were not allowed to smoke.|لم يكن مسموحًا لنا بالتدخين.
Sie sollte mehr schlafen.|She was supposed to sleep more.|كان يُفترض أن تنام أكثر.
Ich konnte nicht schlafen.|I could not sleep.|لم أستطع النوم.
Konntest du den Arzt erreichen?|Were you able to reach the doctor?|هل استطعت الوصول إلى الطبيب؟
Ich musste einen Termin machen.|I had to make an appointment.|اضطررت لحجز موعد.
Der Patient musste lange warten.|The patient had to wait a long time.|اضطر المريض للانتظار طويلًا.
Ich habe nicht kommen können.|I was not able to come.|لم أستطع المجيء.|Perfect: haben, then both infinitives at the end.|التام: haben ثم المصدران في الآخر.
Er hat nicht arbeiten müssen.|He did not have to work.|لم يكن مضطرًا للعمل.
Wir haben früher gehen dürfen.|We were allowed to leave early.|كان مسموحًا لنا بالمغادرة مبكرًا.
Ich wollte dich anrufen.|I wanted to call you.|أردت أن أتصل بك.
Sie konnte nicht einschlafen.|She could not fall asleep.|لم تستطع النوم.
Was musstest du machen?|What did you have to do?|ماذا كان عليك أن تفعل؟
Ich sollte zum Arzt gehen.|I was supposed to go to the doctor.|كان يُفترض أن أذهب إلى الطبيب.`,
{th:1,tbl:[['','present','past'],['können','kann','konnte'],['müssen','muss','musste'],['wollen','will','wollte'],['dürfen','darf','durfte'],['sollen','soll','sollte']],noteAr:`في الماضي تستخدم الأفعال المساعدة صيغة Präteritum حتى في الكلام: konnte وmusste وwollte وdurfte وsollte. ولا تُستخدم صيغة ge- في الكلام العادي.
ومع فعل آخر يذهب الفعل الثاني إلى آخر الجملة بصيغة المصدر: Ich konnte nicht kommen.
وإذا استخدمت الزمن التام فالترتيب: haben ثم المصدر ثم الفعل المساعد بصيغة المصدر: Ich habe nicht kommen können.`}),
P('a2-reflexive','A2','core','Reflexive verbs: sich freuen, sich beeilen',
`A reflexive verb points back to the subject: "Ich wasche mich." The reflexive pronoun is mich, dich, sich, uns, euch, sich.
Some verbs need the dative pronoun: sich etwas ansehen, sich die Hände waschen. Then it is mir, dir, sich, uns, euch, sich.
Common ones: sich freuen, sich interessieren für, sich anmelden, sich beeilen, sich fühlen, sich setzen, sich erholen, sich treffen.`,
`Ich wasche mich.|I wash myself.|أغسل نفسي.
Du musst dich beeilen.|You have to hurry.|عليك أن تسرع.
Er fühlt sich nicht gut.|He does not feel well.|لا يشعر بخير.
Wir freuen uns auf den Urlaub.|We are looking forward to the holiday.|نتطلع إلى العطلة.
Ich interessiere mich für Medizin.|I am interested in medicine.|أهتم بالطب.
Sie erholt sich zu Hause.|She is recovering at home.|تتعافى في البيت.
Setzen Sie sich bitte.|Please sit down.|تفضّل بالجلوس.
Ich muss mich anmelden.|I have to register.|عليّ أن أسجّل.
Wir treffen uns um acht.|We meet at eight.|نتقابل في الثامنة.
Ich wasche mir die Hände.|I wash my hands.|أغسل يديّ.|Dative: mir, because "die Hände" is the object.|جر: mir لأن die Hände هي المفعول.
Er zieht sich die Jacke an.|He puts on his jacket.|يرتدي جاكيته.
Ich habe mich erkältet.|I have caught a cold.|أصبت بالزكام.
Beeil dich, der Bus kommt!|Hurry, the bus is coming!|أسرع، الحافلة قادمة!
Ich freue mich sehr.|I am very glad.|أنا سعيد جدًا.
Sie interessiert sich für Technik.|She is interested in technology.|تهتم بالتقنية.
Wir müssen uns ausruhen.|We have to rest.|علينا أن نستريح.`,
{noteAr:`الفعل الانعكاسي يعود على الفاعل: Ich wasche mich. وضمير الانعكاس: mich وdich وsich وuns وeuch وsich.
وبعض الأفعال تحتاج ضمير الجر: sich etwas ansehen، وsich die Hände waschen. وحينها يكون الضمير mir وdir وsich وuns وeuch وsich.
ومن الأفعال الشائعة: sich freuen وsich interessieren für وsich anmelden وsich beeilen وsich fühlen وsich setzen وsich erholen وsich treffen.`}),
P('a2-pastsein','A2','core','war, hatte, es gab',
`sein and haben use their own past forms, war and hatte, in speech too. "Es gab" means "there was" or "there were".
These three carry most of the everyday past that is not in the perfect tense.`,
`Ich war gestern krank.|I was ill yesterday.|كنت مريضًا أمس.
Wir waren im Krankenhaus.|We were in the hospital.|كنّا في المستشفى.
Er hatte Fieber.|He had a fever.|كانت عنده حرارة.
Ich hatte keine Zeit.|I had no time.|لم يكن لدي وقت.
Es gab ein Problem.|There was a problem.|كانت هناك مشكلة.
Es gab keinen Termin.|There was no appointment.|لم يكن هناك موعد.
Wie war das Wetter?|How was the weather?|كيف كان الطقس؟
Das Essen war gut.|The food was good.|كان الطعام جيدًا.
Die Schmerzen waren stark.|The pain was severe.|كان الألم شديدًا.
Ich hatte Angst.|I was afraid.|كنت خائفًا.
Wir hatten viel Arbeit.|We had a lot of work.|كان لدينا عمل كثير.
Sie war sehr müde.|She was very tired.|كانت متعبة جدًا.
Es war sehr kalt.|It was very cold.|كان الجو باردًا جدًا.
Wann war der Termin?|When was the appointment?|متى كان الموعد؟
Wo waren Sie gestern?|Where were you yesterday?|أين كنت أمس؟
Es gab viele Patienten.|There were many patients.|كان هناك مرضى كثيرون.`,
{noteAr:`sein وhaben لهما صيغ ماضٍ خاصة تُستخدم في الكلام أيضًا: war وhatte. وEs gab تعني «كان هناك».
وهذه الثلاثة تحمل معظم الماضي اليومي الذي لا يُقال بالزمن التام.`}),
P('a2-paperwork','A2','core','Appointments, forms and official letters',
`Everyday German bureaucracy: registering, signing, certificates, the insurance card, postponing an appointment.
Useful: sich anmelden (register), unterschreiben (sign), ausfüllen (fill in), verschieben (postpone), die Unterlagen (documents).`,
`Ich möchte mich anmelden.|I would like to register.|أريد أن أسجّل.
Bitte unterschreiben Sie hier.|Please sign here.|وقّع هنا من فضلك.
Ich brauche eine Bescheinigung.|I need a certificate.|أحتاج إلى شهادة.
Haben Sie Ihren Ausweis dabei?|Do you have your ID with you?|هل معك هويتك؟
Ich bin bei der Krankenkasse versichert.|I am insured with the health insurance fund.|أنا مؤمَّن لدى صندوق التأمين الصحي.
Ich muss meine Wohnung anmelden.|I have to register my flat.|عليّ أن أسجّل سكني.
Der Termin ist am Montag um neun.|The appointment is on Monday at nine.|الموعد يوم الاثنين في التاسعة.
Kann ich den Termin verschieben?|Can I postpone the appointment?|هل يمكنني تأجيل الموعد؟
Ich brauche einen neuen Termin.|I need a new appointment.|أحتاج موعدًا جديدًا.
Bitte schicken Sie mir die Unterlagen.|Please send me the documents.|أرسل لي المستندات من فضلك.
Ich habe das Formular ausgefüllt.|I have filled in the form.|ملأت الاستمارة.
Wo muss ich unterschreiben?|Where do I have to sign?|أين يجب أن أوقّع؟
Die Praxis ist heute geschlossen.|The practice is closed today.|العيادة مغلقة اليوم.
Ich habe eine Frage zu dem Brief.|I have a question about the letter.|لدي سؤال عن الرسالة.`,
{noteAr:`البيروقراطية اليومية في ألمانيا: التسجيل والتوقيع والشهادات وبطاقة التأمين وتأجيل المواعيد.
وأفعال مفيدة: sich anmelden يسجّل، وunterschreiben يوقّع، وausfüllen يملأ، وverschieben يؤجّل، وdie Unterlagen المستندات.`})
];
const A2C=[
P('a2-work','A2','core','At work: meetings, emails and deadlines',
`Office words and the phrases you need in the first weeks at a German employer. "die Frist" is a deadline, "erledigen" means to get a task done, "die Besprechung" is a meeting (also "das Meeting" in IT).`,
`die Abteilung|the department|القسم
die IT-Abteilung|the IT department|قسم تقنية المعلومات
der Kollege|the colleague (male)|الزميل
die Kollegin|the colleague (female)|الزميلة
die Besprechung|the meeting|الاجتماع
der Bericht|the report|التقرير
die Aufgabe|the task|المهمة
die Frist|the deadline|الموعد النهائي
Ich arbeite in der IT-Abteilung.|I work in the IT department.|أعمل في قسم تقنية المعلومات.
Die Besprechung ist um zehn Uhr.|The meeting is at ten o'clock.|الاجتماع في العاشرة.
Ich schicke Ihnen die E-Mail heute.|I will send you the email today.|سأرسل لك البريد اليوم.
Kannst du mir den Bericht bis Freitag schicken?|Can you send me the report by Friday?|هل يمكنك إرسال التقرير إليّ بحلول الجمعة؟
Ich habe viel zu tun.|I have a lot to do.|لدي الكثير لأفعله.
Der Kollege ist krank.|The colleague is ill.|الزميل مريض.
Ich mache heute Homeoffice.|I am working from home today.|أعمل من المنزل اليوم.
Wir haben eine Videokonferenz.|We have a video conference.|لدينا مؤتمر بالفيديو.
Bitte antworten Sie auf meine E-Mail.|Please reply to my email.|أجب على بريدي من فضلك.
Die Frist ist am Montag.|The deadline is on Monday.|الموعد النهائي يوم الاثنين.
Ich habe die Aufgabe erledigt.|I have completed the task.|أنجزت المهمة.`,
{noteAr:`كلمات المكتب والعبارات التي تحتاجها في أول أسابيع العمل عند جهة ألمانية. die Frist هي الموعد النهائي، وerledigen تعني ينجز المهمة، وdie Besprechung هي الاجتماع (وتُقال أيضًا das Meeting في مجال التقنية).`}),
P('a2-travel','A2','core','Restaurant, hotel and travel',
`Ordering, paying, booking a room and the words you need when a train is late. "Die Rechnung, bitte" is the standard way to ask for the bill.`,
`die Speisekarte|the menu|قائمة الطعام
Ich möchte bestellen.|I would like to order.|أريد أن أطلب.
Ich nehme das Tagesgericht.|I will take the dish of the day.|سآخذ طبق اليوم.
Die Rechnung, bitte.|The bill, please.|الحساب من فضلك.
Die Rechnung stimmt nicht.|The bill is not right.|الحساب غير صحيح.
Ich bin Vegetarier.|I am a vegetarian.|أنا نباتي.
Haben Sie noch ein Zimmer frei?|Do you have a room available?|هل لديكم غرفة متاحة؟
Ein Zimmer für zwei Nächte, bitte.|A room for two nights, please.|غرفة لليلتين من فضلك.
Wann ist das Frühstück?|When is breakfast?|متى الفطور؟
Ich möchte auschecken.|I would like to check out.|أريد تسجيل الخروج.
Ich habe meinen Schlüssel verloren.|I have lost my key.|أضعت مفتاحي.
Können Sie mir ein Taxi rufen?|Can you call me a taxi?|هل يمكنك استدعاء سيارة أجرة لي؟
Der Zug hat Verspätung.|The train is delayed.|القطار متأخر.
Gibt es hier in der Nähe ein Restaurant?|Is there a restaurant nearby?|هل هناك مطعم قريب من هنا؟
Ich reise morgen ab.|I am leaving tomorrow.|سأسافر غدًا.`,
{noteAr:`الطلب والدفع وحجز غرفة والكلمات التي تحتاجها عندما يتأخر القطار. وDie Rechnung, bitte هي الطريقة المعتادة لطلب الحساب.`}),
P('a2-clinical','A2','health','Clinical reporting: Aufnahme, Befund, Arztbrief',
`The words that appear in a German clinical report, and the sentences used to write one. Reports are written in the passive and in a formal register: "Die Anamnese wird erhoben."
Useful: erheben (take, of a history), dokumentieren (document), anpassen (adjust), verlegen (transfer), eintragen (enter into the record).`,
`die Anamnese|the medical history|التاريخ المرضي
die Aufnahmeuntersuchung|the admission examination|فحص القبول
der Aufnahmebefund|the findings at admission|نتائج الفحص عند القبول
die Diagnose|the diagnosis|التشخيص
die Therapie|the treatment|العلاج
der Verlauf|the course of the illness|مسار المرض
die Vitalwerte|the vital signs|العلامات الحيوية
die Blutentnahme|the blood draw|سحب الدم
der Arztbrief|the discharge letter, the doctor's letter|تقرير الطبيب
die Verlegung|the transfer to another ward|النقل إلى قسم آخر
Die Anamnese wird bei der Aufnahme erhoben.|The medical history is taken at admission.|يُؤخذ التاريخ المرضي عند القبول.
Der Aufnahmebefund wird dokumentiert.|The findings at admission are documented.|تُوثَّق نتائج الفحص عند القبول.
Die Diagnose steht noch nicht fest.|The diagnosis is not yet confirmed.|التشخيص لم يتحدد بعد.
Die Therapie wird angepasst.|The treatment is adjusted.|يُعدَّل العلاج.
Der Verlauf ist unauffällig.|The course is unremarkable.|مسار المرض طبيعي.
Die Vitalwerte werden alle vier Stunden gemessen.|The vital signs are measured every four hours.|تُقاس العلامات الحيوية كل أربع ساعات.
Die Blutentnahme erfolgt am Morgen.|The blood sample is taken in the morning.|يُسحب الدم في الصباح.
Der Arztbrief wird am Entlassungstag geschrieben.|The discharge letter is written on the day of discharge.|يُكتب تقرير الطبيب يوم الخروج.
Die Verlegung wurde dokumentiert.|The transfer was documented.|وُثّق النقل.
Bitte tragen Sie den Befund in die Akte ein.|Please enter the findings in the record.|أدخل النتائج في الملف من فضلك.`,
{noteAr:`الكلمات التي تظهر في التقرير السريري الألماني، والجمل التي تُكتب بها التقارير. تُكتب التقارير بالمبني للمجهول وبأسلوب رسمي: Die Anamnese wird erhoben.
وأفعال مفيدة: erheben يؤخذ (للتاريخ المرضي)، وdokumentieren يوثّق، وanpassen يعدّل، وverlegen ينقل، وeintragen يُدخل في السجل.`})
];
const B1U=[
P('b1-email','B1','core','Work emails in German',
`German business email has fixed frames. Open with "Sehr geehrte Frau ..." or "Sehr geehrter Herr ...", close with "Mit freundlichen Grüßen". Use Sie throughout.
Useful frames: "Ich melde mich bei Ihnen" (I will get back to you), "Für Rückfragen stehe ich Ihnen gern zur Verfügung" (I am happy to answer questions), "Bitte geben Sie mir kurz Bescheid" (please let me know).`,
`Sehr geehrte Frau Schmidt,|Dear Ms Schmidt,|عزيزتي السيدة شميت،
Sehr geehrter Herr Müller,|Dear Mr Müller,|عزيزي السيد مولر،
Mit freundlichen Grüßen|Kind regards|مع أطيب التحيات
Vielen Dank für Ihre Nachricht.|Thank you for your message.|شكرًا على رسالتك.
Vielen Dank im Voraus.|Thank you in advance.|شكرًا مقدمًا.
Ich melde mich nächste Woche bei Ihnen.|I will get back to you next week.|سأتواصل معك الأسبوع القادم.
Könnten Sie mir bitte die Unterlagen zusenden?|Could you please send me the documents?|هل يمكنك إرسال المستندات إليّ من فضلك؟
Leider kann ich am Termin nicht teilnehmen.|Unfortunately I cannot attend the appointment.|للأسف لا أستطيع حضور الموعد.
Ich schlage einen neuen Termin vor.|I suggest a new appointment.|أقترح موعدًا جديدًا.
Bitte bestätigen Sie den Termin kurz.|Please confirm the appointment briefly.|من فضلك أكّد الموعد باختصار.
Ich habe Ihre E-Mail erhalten.|I have received your email.|تلقيت بريدك.
Anbei finden Sie den Bericht.|Attached you will find the report.|تجد التقرير مرفقًا.
Für Rückfragen stehe ich Ihnen gern zur Verfügung.|I am happy to answer any questions.|يسعدني الإجابة عن أي استفسار.
Ich entschuldige mich für die Verspätung.|I apologise for the delay.|أعتذر عن التأخير.
Wir freuen uns auf Ihre Antwort.|We look forward to your reply.|نتطلع إلى ردك.
Bitte geben Sie mir kurz Bescheid.|Please let me know briefly.|أخبرني باختصار من فضلك.
Ich bin ab Montag wieder im Büro.|I am back in the office from Monday.|سأعود إلى المكتب من الاثنين.`,
{noteAr:`البريد الإلكتروني في العمل له صيغ ثابتة. نبدأ بـ Sehr geehrte Frau ... أو Sehr geehrter Herr ... وننهي بـ Mit freundlichen Grüßen، ونستخدم Sie دائمًا.
وصيغ مفيدة: Ich melde mich bei Ihnen (سأتواصل معك)، وFür Rückfragen stehe ich Ihnen gern zur Verfügung (يسعدني الإجابة عن أي استفسار)، وBitte geben Sie mir kurz Bescheid (أخبرني باختصار).`}),
P('b1-interview','B1','core','The job interview',
`What you say about yourself in a German interview: your degree, your experience, your strengths, and the questions you ask back.
Useful: der Abschluss (degree), die Erfahrung (experience), die Stärke (strength), die Kenntnisse (knowledge), sich bewerben (to apply), das Gespräch (the interview, the conversation).`,
`Ich habe einen Abschluss in Informatik.|I have a degree in computer science.|لدي شهادة في علوم الحاسوب.
Ich arbeite seit drei Jahren als Softwareentwickler.|I have been working as a software developer for three years.|أعمل مطور برمجيات منذ ثلاث سنوات.
Meine Stärken sind Genauigkeit und Geduld.|My strengths are accuracy and patience.|من نقاط قوتي الدقة والصبر.
Ich interessiere mich für Krankenhausinformationssysteme.|I am interested in hospital information systems.|أهتم بأنظمة معلومات المستشفيات.
Warum möchten Sie bei uns arbeiten?|Why would you like to work with us?|لماذا تريد العمل عندنا؟
Ich möchte meine Kenntnisse erweitern.|I would like to broaden my knowledge.|أريد توسيع معرفتي.
Ich kann gut im Team arbeiten.|I work well in a team.|أستطيع العمل جيدًا ضمن فريق.
Ich lerne schnell neue Systeme.|I learn new systems quickly.|أتعلم الأنظمة الجديدة بسرعة.
Ich habe Erfahrung mit Datenbanken.|I have experience with databases.|لدي خبرة في قواعد البيانات.
Wann können Sie anfangen?|When can you start?|متى يمكنك البدء؟
Ich kann ab dem ersten Oktober anfangen.|I can start from the first of October.|أستطيع البدء من الأول من أكتوبر.
Ich habe noch Fragen zum Vertrag.|I still have questions about the contract.|لدي أسئلة عن العقد.
Wie sind die Arbeitszeiten?|What are the working hours?|ما هي ساعات العمل؟
Besteht die Möglichkeit, im Homeoffice zu arbeiten?|Is there the possibility of working from home?|هل هناك إمكانية للعمل من المنزل؟
Ich bin flexibel und belastbar.|I am flexible and can work under pressure.|أنا مرن وأتحمل ضغط العمل.
Vielen Dank für das Gespräch.|Thank you for the interview.|شكرًا على المقابلة.`,
{noteAr:`ما تقوله عن نفسك في مقابلة عمل ألمانية: شهادتك وخبرتك ونقاط قوتك، والأسئلة التي تسألها أنت.
وكلمات مفيدة: der Abschluss الشهادة، وdie Erfahrung الخبرة، وdie Stärke نقطة القوة، وdie Kenntnisse المعرفة، وsich bewerben يتقدم بطلب، وdas Gespräch المقابلة أو الحديث.`}),
P('b1-support','B1','health','Health IT support: Störungen and Anwender',
`The daily language of application support in a hospital: a fault is a Störung, the user is der Anwender, access is der Zugriff, and maintenance is die Wartung.
Reporting a fault: "Das System ist ausgefallen" (the system has failed), "Der Fehler tritt nur morgens auf" (the error only occurs in the morning).`,
`die Anwendungsbetreuung|application support|دعم التطبيقات
der Anwender|the user|المستخدم
die Störung|the fault, the outage|العطل
die Störungsmeldung|the incident report|بلاغ العطل
Ich bearbeite die Störungsmeldungen.|I process the incident reports.|أعالج بلاغات الأعطال.
Das System ist ausgefallen.|The system has failed.|تعطّل النظام.
Wir müssen das Problem schnell lösen.|We have to solve the problem quickly.|علينا حل المشكلة بسرعة.
Die Anwender brauchen eine Schulung.|The users need training.|المستخدمون يحتاجون إلى تدريب.
Die Daten werden jede Nacht übertragen.|The data are transferred every night.|تُنقل البيانات كل ليلة.
Der Zugriff wird protokolliert.|Access is logged.|يُسجَّل الوصول.
Bitte prüfen Sie die Berechtigungen.|Please check the permissions.|تحقق من الصلاحيات من فضلك.
Die Software wird nächste Woche aktualisiert.|The software is updated next week.|يُحدَّث البرنامج الأسبوع القادم.
Ich habe den Fehler gefunden.|I have found the error.|وجدت الخطأ.
Der Fehler tritt nur morgens auf.|The error only occurs in the morning.|الخطأ يظهر في الصباح فقط.
Die Ärzte können den Befund nicht sehen.|The doctors cannot see the report.|الأطباء لا يستطيعون رؤية النتيجة.
Ich leite die Meldung an die Technik weiter.|I forward the report to the technical team.|أحوّل البلاغ إلى الفريق التقني.
Der Server läuft wieder.|The server is running again.|الخادم يعمل مرة أخرى.
Die Wartung ist für Samstag geplant.|The maintenance is planned for Saturday.|الصيانة مقررة يوم السبت.`,
{noteAr:`لغة دعم التطبيقات اليومية في المستشفى: العطل هو Störung، والمستخدم der Anwender، والوصول der Zugriff، والصيانة die Wartung.
وللإبلاغ عن عطل: Das System ist ausgefallen (تعطّل النظام)، وDer Fehler tritt nur morgens auf (الخطأ يظهر في الصباح فقط).`})
];
const B1V=[
P('b1-passivepast','B1','core','The passive in the past',
`Past passive: wurde (from werden) in second place, participle at the end. "Das System wurde installiert."
Perfect passive: sein + participle + worden. "Das System ist installiert worden." Note "worden", not "geworden", in the passive.
Plural: wurden. "Die Daten wurden gespeichert."`,
`Das System wurde letzte Woche installiert.|The system was installed last week.|ثُبّت النظام الأسبوع الماضي.
Der Patient wurde gestern operiert.|The patient was operated on yesterday.|أُجريت للمريض عملية أمس.
Die Daten wurden gespeichert.|The data were stored.|حُفظت البيانات.
Das Problem wurde schnell gelöst.|The problem was solved quickly.|حُلّت المشكلة بسرعة.
Die Software ist aktualisiert worden.|The software has been updated.|تم تحديث البرنامج.|Perfect passive uses "worden".|التام في المبني للمجهول يستخدم worden.
Die Akte ist geschlossen worden.|The record has been closed.|تم إغلاق الملف.
Wann wurde das Krankenhaus gebaut?|When was the hospital built?|متى بُني المستشفى؟
Die Station wurde 1998 eröffnet.|The ward was opened in 1998.|افتُتح القسم في عام 1998.
Die Ergebnisse wurden dokumentiert.|The results were documented.|وُثّقت النتائج.
Der Fehler wurde behoben.|The error was fixed.|أُصلح الخطأ.
Die Anwender wurden informiert.|The users were informed.|أُبلغ المستخدمون.
Das Formular wurde nicht ausgefüllt.|The form was not filled in.|لم تُملأ الاستمارة.
Das Projekt wurde verschoben.|The project was postponed.|أُجّل المشروع.
Die Schulung ist abgesagt worden.|The training has been cancelled.|أُلغي التدريب.
Die Geräte werden jedes Jahr geprüft.|The devices are checked every year.|تُفحص الأجهزة كل عام.|Present passive for contrast.|مبني للمجهول في المضارع للمقارنة.`,
{noteAr:`المبني للمجهول في الماضي: wurde (من werden) في المكان الثاني واسم المفعول في الآخر. Das System wurde installiert.
وفي الزمن التام: sein ثم اسم المفعول ثم worden. Das System ist installiert worden. ولاحظ worden وليس geworden في المبني للمجهول.
والجمع wurden: Die Daten wurden gespeichert.`}),
P('b1-relative','B1','core','Relative clauses: der, die, das',
`A relative clause describes a noun. The relative pronoun takes the gender and number of that noun, and its case from its job in the relative clause.
The verb goes to the end: "Der Arzt, der mich untersucht hat, ist freundlich."
With a preposition the preposition comes first: "die Firma, bei der ich arbeite".`,
`Der Arzt, der mich untersucht hat, ist sehr freundlich.|The doctor who examined me is very friendly.|الطبيب الذي فحصني لطيف جدًا.
Die Kollegin, die das Projekt leitet, ist heute nicht da.|The colleague who leads the project is not here today.|الزميلة التي تقود المشروع ليست هنا اليوم.
Das System, das wir benutzen, ist alt.|The system that we use is old.|النظام الذي نستخدمه قديم.
Die Patienten, die heute kommen, warten im Wartezimmer.|The patients who are coming today are waiting in the waiting room.|المرضى الذين سيأتون اليوم ينتظرون في غرفة الانتظار.
Das ist der Kollege, mit dem ich arbeite.|That is the colleague I work with.|هذا هو الزميل الذي أعمل معه.|Preposition first, dative pronoun.|حرف الجر أولًا، والضمير في حالة الجر.
Die Firma, bei der ich arbeite, ist in Berlin.|The company I work for is in Berlin.|الشركة التي أعمل بها في برلين.
Der Bericht, den ich geschickt habe, ist fertig.|The report I sent is finished.|التقرير الذي أرسلته جاهز.|Accusative: den.|نصب: den.
Das Zimmer, in dem der Patient liegt, ist ruhig.|The room in which the patient lies is quiet.|الغرفة التي يرقد فيها المريض هادئة.
Ich kenne den Mann, der dort steht.|I know the man who is standing there.|أعرف الرجل الواقف هناك.
Das ist die Ärztin, deren Termin ich habe.|That is the doctor whose appointment I have.|هذه هي الطبيبة التي لديّ موعد عندها.|"deren" = whose, feminine.|deren تعني «التي لها».
Die Software, die wir nutzen, ist veraltet.|The software that we use is outdated.|البرنامج الذي نستخدمه قديم.
Der Patient, dem ich geholfen habe, ist gegangen.|The patient I helped has left.|المريض الذي ساعدته ذهب.|Dative: dem.|جر: dem.`,
{noteAr:`الجملة الوصلية تصف اسمًا. وضمير الوصل يأخذ جنس ذلك الاسم وعدده، وحالته الإعرابية من وظيفته في الجملة الوصلية.
والفعل يذهب إلى آخر الجملة: Der Arzt, der mich untersucht hat, ist freundlich.
ومع حرف جر يأتي حرف الجر أولًا: die Firma, bei der ich arbeite.`}),
P('b1-calls','B1','core','Complaints and work calls',
`Phrases for a work call about a problem: reporting it, asking to be connected, asking for written confirmation, and staying polite while being firm.
"Bleiben Sie bitte in der Leitung" means please hold the line. "Ich gebe das weiter" means I will pass it on.`,
`Ich rufe wegen der Störung an.|I am calling about the fault.|أتصل بخصوص العطل.
Können Sie mich bitte mit der Technik verbinden?|Could you connect me to the technical team, please?|هل يمكنك تحويلي إلى الفريق التقني من فضلك؟
Ich habe eine Beschwerde.|I have a complaint.|لدي شكوى.
Das Problem besteht seit gestern.|The problem has existed since yesterday.|المشكلة قائمة منذ أمس.
Ich habe das schon zweimal gemeldet.|I have already reported this twice.|أبلغت عن هذا مرتين بالفعل.
Wir kümmern uns darum.|We will take care of it.|سنتولى الأمر.
Ich gebe das weiter.|I will pass it on.|سأحوّل الأمر.
Können Sie mir das schriftlich bestätigen?|Can you confirm that in writing?|هل يمكنك تأكيد ذلك كتابيًا؟
Ich rufe später noch einmal an.|I will call again later.|سأتصل مرة أخرى لاحقًا.
Es tut mir leid, das war unser Fehler.|I am sorry, that was our mistake.|أعتذر، كان هذا خطأنا.
Bleiben Sie bitte in der Leitung.|Please hold the line.|ابقَ على الخط من فضلك.
Wann können Sie das erledigen?|When can you get that done?|متى يمكنك إنجاز ذلك؟
Vielen Dank für Ihre Hilfe.|Thank you for your help.|شكرًا على مساعدتك.`,
{noteAr:`عبارات لمكالمة عمل بخصوص مشكلة: الإبلاغ عنها، وطلب التحويل، وطلب تأكيد كتابي، والبقاء مؤدبًا مع الحزم.
وBleiben Sie bitte in der Leitung تعني «ابقَ على الخط». وIch gebe das weiter تعني «سأحوّل الأمر».`})
];
const B1W=[
P('b1-letters','B1','health','Clinical correspondence: the Arztbrief',
`The phrases a German discharge letter and doctor-to-doctor letter actually use. Reports are impersonal and in the passive, and they often start with the reason for admission.
"Der Patient stellte sich vor" means the patient presented. "Die Behandlung wurde gut vertragen" means the treatment was well tolerated. "Mit kollegialen Grüßen" closes a letter from one doctor to another.`,
`der Aufnahmegrund|the reason for admission|سبب القبول
die Nebendiagnosen|the secondary diagnoses|التشخيصات الثانوية
die Medikation|the medication|الأدوية
Der Patient stellte sich am dritten Mai in unserer Notaufnahme vor.|The patient presented at our emergency department on the third of May.|حضر المريض إلى قسم الطوارئ عندنا في الثالث من مايو.
Die Aufnahme erfolgte bei Verdacht auf eine Lungenentzündung.|Admission was due to suspected pneumonia.|تم القبول بسبب الاشتباه في التهاب رئوي.
Die Behandlung wurde gut vertragen.|The treatment was well tolerated.|تحمّل المريض العلاج جيدًا.
Der Patient ist beschwerdefrei.|The patient is free of symptoms.|المريض خالٍ من الأعراض.
Die Medikation wurde angepasst.|The medication was adjusted.|عُدّلت الأدوية.
Wir empfehlen eine Kontrolle in vier Wochen.|We recommend a follow-up in four weeks.|نوصي بمراجعة بعد أربعة أسابيع.
Der Patient wurde in die häusliche Umgebung entlassen.|The patient was discharged home.|خُرّج المريض إلى منزله.
Bei Beschwerden soll der Patient die Praxis kontaktieren.|If symptoms occur the patient should contact the practice.|إذا ظهرت أعراض فعلى المريض التواصل مع العيادة.
Der Befund wird nachgereicht.|The findings will follow.|ستُرسل النتيجة لاحقًا.
die Wiedervorstellung|the follow-up visit|المراجعة
Die Wiedervorstellung ist in zwei Wochen geplant.|The follow-up visit is planned in two weeks.|المراجعة مقررة بعد أسبوعين.
Mit kollegialen Grüßen|with collegial greetings (doctor to doctor)|مع تحياتي المهنية.`,
{noteAr:`العبارات التي يستخدمها تقرير الخروج الألماني والخطاب بين الأطباء فعليًا. التقارير غير شخصية وتُكتب بالمبني للمجهول، وتبدأ غالبًا بسبب القبول.
وDer Patient stellte sich vor تعني «حضر المريض». وDie Behandlung wurde gut vertragen تعني «تحمّل المريض العلاج جيدًا». وMit kollegialen Grüßen تُنهي الخطاب من طبيب إلى طبيب.`}),
P('b1-meetings','B1','core','Meetings and project language',
`Running and joining a meeting in German: the agenda, the minutes, a decision, feedback, coordination, and saying the project is late without drama.
Useful: die Tagesordnung (agenda), das Protokoll (minutes), der Beschluss (decision), die Rückmeldung (feedback), abstimmen (to coordinate), im Verzug sein (to be behind schedule).`,
`die Tagesordnung|the agenda|جدول الأعمال
das Protokoll|the minutes|محضر الاجتماع
der Beschluss|the decision|القرار
die Rückmeldung|the feedback|الرد أو الملاحظات
Ich schicke Ihnen vorab die Tagesordnung.|I will send you the agenda in advance.|سأرسل لكم جدول الأعمال مسبقًا.
Wer schreibt das Protokoll?|Who is writing the minutes?|من يكتب المحضر؟
Wir müssen das im Team abstimmen.|We have to coordinate that in the team.|علينا التنسيق في الفريق.
Ich brauche Ihre Rückmeldung bis Donnerstag.|I need your feedback by Thursday.|أحتاج ردكم بحلول الخميس.
Das Projekt liegt im Zeitplan.|The project is on schedule.|المشروع في الموعد المحدد.
Wir sind im Verzug.|We are behind schedule.|نحن متأخرون عن الجدول.
Die Ressourcen sind knapp.|Resources are tight.|الموارد محدودة.
Können wir das Thema auf die nächste Besprechung verschieben?|Can we move that topic to the next meeting?|هل يمكننا تأجيل الموضوع إلى الاجتماع القادم؟
Ich fasse die Ergebnisse zusammen.|I will summarise the results.|سألخّص النتائج.
Das Protokoll schicke ich heute Abend herum.|I will send the minutes round this evening.|سأرسل المحضر مساء اليوم.
Der nächste Schritt ist die Schulung der Anwender.|The next step is training the users.|الخطوة القادمة تدريب المستخدمين.`,
{noteAr:`إدارة الاجتماع والمشاركة فيه بالألمانية: جدول الأعمال والمحضر والقرار والملاحظات والتنسيق، وقول إن المشروع متأخر دون مبالغة.
وكلمات مفيدة: die Tagesordnung جدول الأعمال، وdas Protokoll المحضر، وder Beschluss القرار، وdie Rückmeldung الرد، وabstimmen ينسّق، وim Verzug sein متأخر عن الجدول.`}),
P('b1-followup','B1','core','Email follow-ups and handovers',
`Following up politely, giving the current status, and handing over while you are away. German follow-ups stay formal and soften with "leider" and "freundlich".
"Wie besprochen" means as discussed. "Meine Vertretung ist ..." names your stand-in.`,
`Ich komme auf Ihre E-Mail vom Montag zurück.|I am coming back to your email from Monday.|أعود إلى بريدكم من يوم الاثنين.
Leider habe ich noch keine Antwort erhalten.|Unfortunately I have not received an answer yet.|للأسف لم أتلقَّ ردًا بعد.
Ich möchte freundlich an den Termin erinnern.|I would like to remind you of the appointment politely.|أود التذكير بالموعد بلطف.
Könnten Sie mir den aktuellen Stand mitteilen?|Could you let me know the current status?|هل يمكنكم إبلاغي بالوضع الحالي؟
Ich habe die Unterlagen noch einmal geprüft.|I have checked the documents once more.|راجعت المستندات مرة أخرى.
Wie besprochen schicke ich Ihnen die Zusammenfassung.|As discussed I am sending you the summary.|كما اتفقنا أرسل لكم الملخص.
Ich bin nächste Woche nicht erreichbar.|I am not reachable next week.|لن أكون متاحًا الأسبوع القادم.
Meine Vertretung ist Frau Weber.|My stand-in is Ms Weber.|من ينوب عني هي السيدة فيبر.
Bitte leiten Sie die Anfrage an die zuständige Abteilung weiter.|Please forward the request to the responsible department.|حوّلوا الطلب إلى القسم المختص من فضلكم.
Vielen Dank für die schnelle Rückmeldung.|Thank you for the quick reply.|شكرًا على الرد السريع.
Ich melde mich, sobald ich mehr weiß.|I will get back to you as soon as I know more.|سأتواصل معكم حين أعرف أكثر.
Falls Sie Fragen haben, rufen Sie mich gern an.|If you have questions, feel free to call me.|إن كانت لديكم أسئلة فاتصلوا بي.
Anbei die aktualisierte Version.|Attached is the updated version.|مرفق النسخة المحدّثة.`,
{noteAr:`المتابعة بأدب، وإبلاغ الوضع الحالي، وتسليم العمل أثناء غيابك. تبقى المتابعة الألمانية رسمية وتُلطَّف بكلمات مثل leider (للأسف) وfreundlich (بلطف).
وWie besprochen تعني «كما اتفقنا». وMeine Vertretung ist ... تحدّد من ينوب عنك.`}),
P('b1-healthit2','B1','health','Health IT at work: requirements, tests, go-live',
`The words of a hospital IT project: the system landscape, the interface to another system, the test environment, approval, production, downtime and backup.
"The Anbindung" is the connection or integration. "Der Produktivbetrieb" is live operation. "Die Freigabe" is the approval that lets a change go live.`,
`die Systemlandschaft|the system landscape|منظومة الأنظمة
die Anbindung|the connection, the integration|الربط أو التكامل
die Testumgebung|the test environment|بيئة الاختبار
die Freigabe|the approval, the release|الاعتماد
der Produktivbetrieb|live operation|التشغيل الفعلي
die Ausfallzeit|the downtime|مدة التوقف
die Datensicherung|the data backup|النسخ الاحتياطي
die Anforderung|the requirement|المتطلب
Das neue Modul wird in der Testumgebung geprüft.|The new module is tested in the test environment.|تُفحص الوحدة الجديدة في بيئة الاختبار.
Nach der Freigabe geht es in den Produktivbetrieb.|After approval it goes into live operation.|بعد الاعتماد ينتقل إلى التشغيل الفعلي.
Die Anbindung an das Labor muss geprüft werden.|The connection to the laboratory must be checked.|يجب فحص الربط بالمختبر.
Die Ausfallzeit betrug zwei Stunden.|The downtime was two hours.|بلغت مدة التوقف ساعتين.
Die Datensicherung läuft jede Nacht.|The backup runs every night.|يعمل النسخ الاحتياطي كل ليلة.
Die Anforderungen sind noch nicht vollständig.|The requirements are not yet complete.|المتطلبات ليست مكتملة بعد.
Wir müssen die Änderung dokumentieren.|We have to document the change.|علينا توثيق التغيير.
Das Ticket ist noch offen.|The ticket is still open.|التذكرة ما زالت مفتوحة.`,
{noteAr:`كلمات مشروع تقنية المعلومات في المستشفى: منظومة الأنظمة، والربط بنظام آخر، وبيئة الاختبار، والاعتماد، والتشغيل الفعلي، ومدة التوقف، والنسخ الاحتياطي.
وDie Anbindung هي الربط أو التكامل. وDer Produktivbetrieb هو التشغيل الفعلي. وDie Freigabe هي الاعتماد الذي يسمح للتغيير بالانتقال إلى التشغيل.`})
];
const B2U=[
P('b2-konjunktiv','B2','core','Konjunktiv II: would, could, if only',
`Konjunktiv II makes a request polite and a situation hypothetical. Forms: hätte, wäre, könnte, müsste, dürfte, würde + infinitive.
"Wenn ich Zeit hätte, würde ich mehr üben." (If I had time, I would practise more.) "An Ihrer Stelle würde ich ..." (If I were you, I would ...).
For politeness the short forms are normal in speech: Könnten Sie ...? Wäre es möglich ...? Ich hätte eine Frage.`,
`Wenn ich Zeit hätte, würde ich mehr lernen.|If I had time, I would study more.|لو كان لدي وقت لتعلمت أكثر.
Ich hätte gern einen Termin.|I would like an appointment.|أود موعدًا من فضلك.
Könnten Sie mir bitte helfen?|Could you help me, please?|هل يمكنك مساعدتي من فضلك؟
Wäre es möglich, den Termin zu verschieben?|Would it be possible to postpone the appointment?|هل سيكون ممكنًا تأجيل الموعد؟
Ich würde vorschlagen, dass wir das später besprechen.|I would suggest that we discuss that later.|أقترح أن نناقش ذلك لاحقًا.
An Ihrer Stelle würde ich zum Arzt gehen.|If I were you I would go to the doctor.|لو كنت مكانك لذهبت إلى الطبيب.
Es wäre besser, wenn wir früher anfangen würden.|It would be better if we started earlier.|سيكون أفضل لو بدأنا أبكر.
Ich müsste die Unterlagen noch prüfen.|I would still have to check the documents.|سيكون عليّ مراجعة المستندات.
Dürfte ich Sie etwas fragen?|Might I ask you something?|هل يُسمح لي بأن أسألك شيئًا؟
Ich hätte eine Frage.|I have a question (polite).|لدي سؤال.
Wenn das System stabil wäre, gäbe es weniger Störungen.|If the system were stable, there would be fewer faults.|لو كان النظام مستقرًا لكانت الأعطال أقل.
Wir sollten das im Team besprechen.|We should discuss that in the team.|علينا مناقشة ذلك في الفريق.
Könnten Sie das bitte wiederholen?|Could you repeat that, please?|هل يمكنك إعادة ذلك من فضلك؟
Ich würde lieber telefonieren.|I would prefer to talk on the phone.|أفضّل التحدث هاتفيًا.`,
{th:1,tbl:[['','haben','sein','können','müssen'],['ich','hätte','wäre','könnte','müsste'],['du','hättest','wärst','könntest','müsstest'],['er/sie/es','hätte','wäre','könnte','müsste'],['wir','hätten','wären','könnten','müssten'],['ihr','hättet','wärt','könntet','müsstet'],['sie/Sie','hätten','wären','könnten','müssten']],noteAr:`صيغة Konjunktiv II تجعل الطلب مؤدبًا والموقف افتراضيًا. وصيغها: hätte وwäre وkönnte وmüsste وdürfte وwürde مع المصدر.
Wenn ich Zeit hätte, würde ich mehr üben (لو كان لدي وقت لتدربت أكثر). وAn Ihrer Stelle würde ich ... (لو كنت مكانك لفعلت ...).
وللتأدب تُستخدم الصيغ القصيرة عادة في الكلام: Könnten Sie ...؟ وWäre es möglich ...؟ وIch hätte eine Frage.`}),
P('b2-opinion','B2','core','Opinion and argument',
`Putting a view across and disagreeing without heat. Frames: meiner Meinung nach, aus meiner Sicht, ich bin der Ansicht, dass; einerseits ... andererseits; zwar ... aber; es kommt darauf an.
Disagreeing politely: "Da muss ich Ihnen widersprechen" or the softer "Das sehe ich etwas anders".`,
`Meiner Meinung nach ist das sinnvoll.|In my opinion that makes sense.|في رأيي هذا منطقي.
Ich bin der Ansicht, dass wir mehr Zeit brauchen.|I am of the view that we need more time.|أرى أننا نحتاج وقتًا أكثر.
Einerseits ist es teuer, andererseits spart es Zeit.|On the one hand it is expensive, on the other it saves time.|من ناحية هو غالٍ، ومن ناحية أخرى يوفر الوقت.
Ich stimme Ihnen zu.|I agree with you.|أتفق معك.
Da muss ich Ihnen widersprechen.|There I have to disagree with you.|هنا يجب أن أعترض عليك.
Das sehe ich etwas anders.|I see that a little differently.|أرى ذلك بشكل مختلف قليلًا.
Es kommt darauf an, wie viel Zeit wir haben.|It depends on how much time we have.|يعتمد على الوقت المتاح لدينا.
Aus meiner Sicht ist das Risiko zu hoch.|From my point of view the risk is too high.|من وجهة نظري المخاطرة عالية جدًا.
Ein wichtiger Punkt ist der Datenschutz.|An important point is data protection.|نقطة مهمة هي حماية البيانات.
Deshalb schlage ich vor, dass wir einen Test machen.|Therefore I suggest that we run a test.|لذلك أقترح أن نجري اختبارًا.
Trotzdem sollten wir das prüfen.|Nevertheless we should check that.|مع ذلك يجب أن نتحقق من ذلك.
Zwar ist die Lösung schnell, aber sie ist nicht sicher.|The solution is fast, but it is not secure.|الحل سريع لكنه غير آمن.
Zusammenfassend lässt sich sagen, dass das Projekt gut läuft.|In summary it can be said that the project is going well.|خلاصة القول إن المشروع يسير جيدًا.
Ich bin mir nicht sicher, ob das stimmt.|I am not sure whether that is right.|لست متأكدًا من صحة ذلك.`,
{noteAr:`كيف تعرض رأيك وتختلف مع غيرك دون حدة. صيغ مفيدة: meiner Meinung nach وaus meiner Sicht وich bin der Ansicht, dass، وeinerseits ... andererseits، وzwar ... aber، وes kommt darauf an.
وللاعتراض بأدب: Da muss ich Ihnen widersprechen، أو الأكثر لطفًا منها Das sehe ich etwas anders.`}),
P('b2-presentation','B2','core','Reports and presentations',
`Structuring a short presentation in German and describing figures. Useful: die Folie (slide), die Grafik (chart), um ... Prozent steigen/sinken, im Vergleich zu, der Trend, der Ausblick (outlook).
Open with what you will cover, close with a summary and an invitation for questions.`,
`Ich möchte Ihnen heute das Projekt vorstellen.|I would like to present the project to you today.|أود أن أقدّم لكم المشروع اليوم.
Zuerst erkläre ich das Ziel, danach die Ergebnisse.|First I will explain the goal, then the results.|أولًا أشرح الهدف، ثم النتائج.
Die Folie zeigt die wichtigsten Zahlen.|The slide shows the key figures.|تعرض الشريحة أهم الأرقام.
Die Zahl der Störungen ist um zwanzig Prozent gesunken.|The number of faults has fallen by twenty percent.|انخفض عدد الأعطال بنسبة عشرين في المئة.
Im Vergleich zum Vorjahr hat sich die Ausfallzeit halbiert.|Compared with last year the downtime has halved.|مقارنة بالعام الماضي انخفضت مدة التوقف إلى النصف.
Wie Sie sehen, ist der Trend positiv.|As you can see, the trend is positive.|كما ترون، الاتجاه إيجابي.
Das Ergebnis ist besser als erwartet.|The result is better than expected.|النتيجة أفضل من المتوقع.
Anschließend zeige ich den Zeitplan.|After that I will show the schedule.|بعد ذلك أعرض الجدول الزمني.
Zum Schluss fasse ich die wichtigsten Punkte zusammen.|Finally I will summarise the key points.|في الختام ألخّص أهم النقاط.
Haben Sie bis hierhin Fragen?|Do you have questions so far?|هل لديكم أسئلة حتى الآن؟
Vielen Dank für Ihre Aufmerksamkeit.|Thank you for your attention.|شكرًا على انتباهكم.
Gibt es noch Anmerkungen?|Are there any comments?|هل هناك ملاحظات أخرى؟`,
{noteAr:`كيف تبني عرضًا قصيرًا بالألمانية وتصف الأرقام. كلمات مفيدة: die Folie الشريحة، وdie Grafik الرسم البياني، وum ... Prozent steigen/sinken يزيد أو ينقص بنسبة، وim Vergleich zu بالمقارنة مع، وder Trend الاتجاه، وder Ausblick التوقعات.
وابدأ بما ستتناوله، واختم بملخص ودعوة للأسئلة.`}),
P('b2-healthit','B2','health','The health-IT interview at B2',
`Answering at length in a German health-IT interview: your experience, how you gather requirements, how you handle interfaces and data protection, and how you deal with resistance from clinical departments.
Useful verbs: erheben (gather), koordinieren, priorisieren, begleiten (support a process), überzeugen (convince).`,
`Ich habe drei Jahre Erfahrung in der Anwendungsbetreuung im Krankenhaus.|I have three years of experience in application support in a hospital.|لدي ثلاث سنوات خبرة في دعم التطبيقات في مستشفى.
Ich habe Anforderungen mit den Fachabteilungen erhoben.|I gathered requirements together with the clinical departments.|جمعت المتطلبات مع الأقسام الطبية.
Ich koordiniere die Schnittstellen zwischen Labor und Krankenhausinformationssystem.|I coordinate the interfaces between the laboratory and the hospital information system.|أنسّق الواجهات بين المختبر ونظام معلومات المستشفى.
Datenschutz und Berechtigungskonzepte sind mir vertraut.|I am familiar with data protection and permission concepts.|حماية البيانات وأنظمة الصلاحيات مألوفة لي.
In meinem letzten Projekt habe ich die Testphase geleitet.|In my last project I led the testing phase.|في مشروعي الأخير قدت مرحلة الاختبار.
Ich arbeite eng mit Ärzten und Pflegekräften zusammen.|I work closely with doctors and nursing staff.|أعمل بشكل وثيق مع الأطباء وفريق التمريض.
Bei Störungen im Produktivbetrieb priorisiere ich nach Auswirkung.|During live faults I prioritise by impact.|عند الأعطال في التشغيل الفعلي أرتب الأولويات حسب التأثير.
Ich würde zuerst die Anforderungen klären und dann die Lösung planen.|I would first clarify the requirements and then plan the solution.|سأوضح المتطلبات أولًا ثم أخطط الحل.
Wie gehen Sie mit Widerstand in den Fachabteilungen um?|How do you deal with resistance in the clinical departments?|كيف تتعامل مع المقاومة في الأقسام الطبية؟
Ich höre zu, erkläre den Nutzen und biete eine Schulung an.|I listen, explain the benefit and offer training.|أستمع وأشرح الفائدة وأعرض تدريبًا.
Ich lege Wert auf saubere Dokumentation.|I value clean documentation.|أُولي أهمية للتوثيق الجيد.
Ich bin es gewohnt, unter Zeitdruck zu arbeiten.|I am used to working under pressure.|أنا معتاد على العمل تحت ضغط الوقت.`,
{noteAr:`كيف تجيب بإسهاب في مقابلة عمل ألمانية في مجال تقنية الصحة: خبرتك، وكيف تجمع المتطلبات، وكيف تتعامل مع الواجهات وحماية البيانات، وكيف تتعامل مع مقاومة الأقسام الطبية.
وأفعال مفيدة: erheben يجمع، وkoordinieren ينسّق، وpriorisieren يرتب الأولويات، وbegleiten يرافق، وüberzeugen يقنع.`}),
P('b2-formal','B2','core','Formal written German',
`The register of official letters and notices: nominal style, fixed formulas, and the passive. "Wir bitten um ..." instead of "Bitte ...", "Die Unterlagen liegen uns vor" instead of "Wir haben die Unterlagen".
These formulas are worth recognising even if you write more simply yourself: that is how German offices and insurers write to you.`,
`Bezug nehmend auf Ihr Schreiben vom dritten Mai teilen wir Ihnen Folgendes mit.|With reference to your letter of the third of May we inform you of the following.|بالرجوع إلى خطابكم بتاريخ الثالث من مايو نبلغكم بما يلي.
Hiermit bestätigen wir, dass der Termin verschoben wurde.|We hereby confirm that the appointment has been postponed.|نؤكد بموجب هذا أن الموعد قد أُجّل.
Wir bitten um eine kurze Rückmeldung.|We ask for a short reply.|نرجو ردًا قصيرًا.
Die Unterlagen liegen uns vor.|We have received the documents.|وصلتنا المستندات.
Zum besseren Verständnis finden Sie anbei eine Übersicht.|For a better understanding you will find an overview attached.|للفهم الأفضل تجدون مرفقًا نظرة عامة.
Wir weisen darauf hin, dass die Frist am Freitag endet.|We point out that the deadline ends on Friday.|نشير إلى أن الموعد النهائي ينتهي يوم الجمعة.
Ich darf Sie daran erinnern, dass die Zahlung noch offen ist.|May I remind you that the payment is still outstanding.|اسمح لي أن أذكّرك بأن الدفعة ما زالت مستحقة.
Aus organisatorischen Gründen muss der Termin verschoben werden.|For organisational reasons the appointment must be postponed.|لأسباب تنظيمية يجب تأجيل الموعد.
Für Ihr Verständnis danken wir Ihnen.|We thank you for your understanding.|نشكركم على تفهمكم.
Es ist uns nicht möglich, den Termin zu halten.|It is not possible for us to keep the appointment.|لا يمكننا الالتزام بالموعد.
Selbstverständlich stehen wir Ihnen zur Verfügung.|Of course we are at your disposal.|بالطبع نضع أنفسنا في خدمتكم.
Wir bitten um Entschuldigung für die Unannehmlichkeiten.|We apologise for the inconvenience.|نعتذر عن الإزعاج.
Die Angelegenheit wurde geprüft.|The matter has been reviewed.|تمت مراجعة الأمر.
Wir werden uns zeitnah bei Ihnen melden.|We will get back to you promptly.|سنتواصل معكم قريبًا.
Mit besten Grüßen|Best regards|مع أطيب التحيات`,
{noteAr:`أسلوب الخطابات والإشعارات الرسمية: أسلوب اسمي وصيغ ثابتة ومبني للمجهول. Wir bitten um ... بدل Bitte ...، وDie Unterlagen liegen uns vor بدل Wir haben die Unterlagen.
وهذه الصيغ تستحق أن تُعرف حتى لو كتبت بأسلوب أبسط، لأنها الطريقة التي تكتب بها المكاتب وشركات التأمين إليك.`})
];
const B2V=[
P('b1-interview2','B1','core','The interview in depth: your record',
`Telling your record, answering why this employer, naming a weakness honestly, and the practical questions a German employer asks about notice period and start date.
"Meine Kündigungsfrist beträgt einen Monat" is the standard sentence about notice. "Zum nächstmöglichen Zeitpunkt" means at the earliest possible date and appears in almost every German job advert.`,
`Ich arbeite derzeit als Softwareentwickler in Kairo.|I currently work as a software developer in Cairo.|أعمل حاليًا مطور برمجيات في القاهرة.
Ich habe meinen Abschluss in Ägypten gemacht.|I did my degree in Egypt.|حصلت على شهادتي في مصر.
Ich bringe drei Jahre Berufserfahrung mit.|I bring three years of professional experience.|لدي ثلاث سنوات خبرة مهنية.
Warum möchten Sie nach Deutschland kommen?|Why do you want to come to Germany?|لماذا تريد القدوم إلى ألمانيا؟
Ich möchte in einem gut organisierten Gesundheitssystem arbeiten.|I would like to work in a well-organised health system.|أريد العمل في نظام صحي منظم جيدًا.
Was sind Ihre Schwächen?|What are your weaknesses?|ما هي نقاط ضعفك؟
Wenn viele Aufgaben gleichzeitig kommen, verliere ich manchmal den Überblick; deshalb arbeite ich mit Listen.|When many tasks come at once I sometimes lose the overview, so I work with lists.|عندما تتزاحم المهام أفقد التركيز أحيانًا، لذلك أعمل بالقوائم.
Meine Kündigungsfrist beträgt einen Monat.|My notice period is one month.|مدة الإخطار في عقدي شهر واحد.
Ich kann zum nächstmöglichen Zeitpunkt anfangen.|I can start at the earliest possible date.|أستطيع البدء في أقرب وقت ممكن.
Wie läuft die Einarbeitung bei Ihnen?|How does induction work with you?|كيف يسير التدريب الأولي عندكم؟
Gibt es eine Probezeit?|Is there a probation period?|هل هناك فترة تجريبية؟
Welche Aufgaben hätte ich in den ersten drei Monaten?|What tasks would I have in the first three months?|ما المهام التي ستكون لي في الأشهر الثلاثة الأولى؟
Wann kann ich mit einer Rückmeldung rechnen?|When can I expect a reply?|متى أتوقع الرد؟
Ich habe noch Fragen zur Einarbeitung.|I still have questions about the induction.|لدي أسئلة عن التدريب الأولي.
Vielen Dank, dass Sie sich Zeit genommen haben.|Thank you for taking the time.|شكرًا لأنك خصصت وقتًا.`,
{noteAr:`كيف تحكي سيرتك وتجيب عن «لماذا هذه الشركة» وتذكر نقطة ضعف بصدق، وعن الأسئلة العملية التي يسألها صاحب العمل الألماني عن مدة الإخطار وموعد البدء.
وMeine Kündigungsfrist beträgt einen Monat هي الجملة المعتادة عن مدة الإخطار. وZum nächstmöglichen Zeitpunkt تعني «في أقرب وقت ممكن» وتظهر في كل إعلان وظيفة ألماني تقريبًا.`}),
P('b1-email2','B1','core','The work email, in depth: applying and confirming',
`The emails of a job application: applying, attaching documents, confirming an interview, asking for the contract documents, and accepting the position with a start date.
Useful: sich bewerben um (apply for), die Bewerbungsunterlagen (application documents), der Lebenslauf (CV), das Anschreiben (cover letter), die Zusage (acceptance).`,
`Ich bewerbe mich um die Stelle als Softwareentwickler.|I am applying for the position as software developer.|أتقدم لوظيفة مطور برمجيات.
Anbei finden Sie meinen Lebenslauf und meine Zeugnisse.|Attached you will find my CV and my certificates.|تجد مرفقًا سيرتي الذاتية وشهاداتي.
Ich stehe Ihnen für ein Gespräch gern zur Verfügung.|I am available for an interview.|أنا متاح للمقابلة.
Vielen Dank für die Einladung zum Vorstellungsgespräch.|Thank you for the invitation to the interview.|شكرًا على دعوتي إلى المقابلة.
Ich bestätige den Termin am Dienstag um vierzehn Uhr.|I confirm the appointment on Tuesday at two in the afternoon.|أؤكد الموعد يوم الثلاثاء في الثانية بعد الظهر.
Leider muss ich den Termin verschieben; wäre Donnerstag möglich?|Unfortunately I have to postpone the appointment; would Thursday be possible?|للأسف يجب أن أؤجل الموعد؛ هل يوم الخميس ممكن؟
Könnten Sie mir die Unterlagen für den Vertrag zusenden?|Could you send me the documents for the contract?|هل يمكنكم إرسال مستندات العقد إليّ؟
Ich habe die Unterlagen erhalten und geprüft.|I have received and checked the documents.|تلقيت المستندات وراجعتها.
Ich freue mich, die Stelle anzunehmen.|I am glad to accept the position.|يسعدني قبول الوظيفة.
Ich kann am ersten November anfangen.|I can start on the first of November.|أستطيع البدء في الأول من نوفمبر.
Bitte teilen Sie mir mit, ob das so passt.|Please let me know whether that works for you.|أخبروني من فضلكم إن كان ذلك مناسبًا.
Ich habe noch eine Frage zur Probezeit.|I have another question about the probation period.|لدي سؤال آخر عن الفترة التجريبية.`,
{noteAr:`رسائل التقديم على وظيفة: التقديم وإرفاق المستندات وتأكيد المقابلة وطلب مستندات العقد وقبول الوظيفة مع تاريخ البدء.
وكلمات مفيدة: sich bewerben um يتقدم إلى، وdie Bewerbungsunterlagen مستندات التقديم، وder Lebenslauf السيرة الذاتية، وdas Anschreiben خطاب التقديم، وdie Zusage القبول.`}),
P('b2-interview3','B2','core','The interview at B2: salary, visa and relocation',
`The questions a German employer really asks a candidate from abroad: salary expectation, notice period, residence status, recognition of the degree, and relocation. Answer with the number and the frame, then leave room to negotiate.
Key terms: das Bruttogehalt (gross salary), die Aufenthaltserlaubnis (residence permit), die Blaue Karte EU (EU Blue Card), die Anerkennung (recognition of a foreign qualification), die Ausländerbehörde (foreigners office).`,
`Meine Gehaltsvorstellung liegt bei etwa fünfundfünfzigtausend Euro brutto im Jahr.|My salary expectation is around fifty-five thousand euros gross a year.|توقعي للراتب نحو خمسة وخمسين ألف يورو إجماليًا في السنة.
Ich bin offen für ein Gespräch über das Gesamtpaket.|I am open to a conversation about the overall package.|أنا منفتح على حديث عن الحزمة الكاملة.
Für die Einreise benötige ich eine Aufenthaltserlaubnis.|For entry I need a residence permit.|للدخول أحتاج إلى تصريح إقامة.
Ich habe die Anerkennung meines Abschlusses beantragt.|I have applied for recognition of my degree.|تقدمت بطلب معادلة شهادتي.
Die Blaue Karte EU kommt für mich in Frage.|The EU Blue Card is an option for me.|البطاقة الزرقاء الأوروبية خيار مناسب لي.
Ich kann die Zeugnisse und den Lebenslauf vorlegen.|I can present the certificates and the CV.|أستطيع تقديم الشهادات والسيرة الذاتية.
Welche Unterlagen benötigen Sie für den Vertrag?|Which documents do you need for the contract?|ما المستندات التي تحتاجونها للعقد؟
Ich bin bereit, für die Stelle umzuziehen.|I am willing to relocate for the position.|أنا مستعد للانتقال من أجل الوظيفة.
Wie unterstützt das Unternehmen bei der Wohnungssuche?|How does the company support the flat search?|كيف تدعم الشركة البحث عن سكن؟
Ich möchte den Vertrag vor der Unterschrift prüfen lassen.|I would like the contract reviewed before signing.|أريد مراجعة العقد قبل التوقيع.
Ich habe eine Lücke von sechs Monaten, in der ich Deutsch gelernt habe.|I have a six-month gap in which I learned German.|لدي فجوة ستة أشهر تعلمت فيها الألمانية.
In meiner letzten Rolle habe ich ein Projekt mit zwanzig Beteiligten geleitet.|In my last role I led a project with twenty participants.|في وظيفتي الأخيرة قدت مشروعًا بمشاركة عشرين شخصًا.
Ich würde mich über eine Zusage sehr freuen.|I would be very glad about an acceptance.|سأكون سعيدًا جدًا بالقبول.`,
{noteAr:`الأسئلة التي يسألها صاحب العمل الألماني فعلًا لمرشح من خارج ألمانيا: توقع الراتب، ومدة الإخطار، ووضع الإقامة، ومعادلة الشهادة، والانتقال. أجب بالرقم وبالإطار، واترك مجالًا للتفاوض.
وكلمات أساسية: das Bruttogehalt الراتب الإجمالي، وdie Aufenthaltserlaubnis تصريح الإقامة، وdie Blaue Karte EU البطاقة الزرقاء الأوروبية، وdie Anerkennung معادلة الشهادة، وdie Ausländerbehörde مكتب شؤون الأجانب.`}),
P('b2-email3','B2','core','The work email at B2: formal register',
`Correspondence with a German employer after the interview: confirming, asking for the contract, explaining a start date, requesting a confirmation for the registration office, and negotiating a detail without sounding difficult.
Useful: der Vertragsentwurf (draft contract), die Bestätigung des Arbeitsverhältnisses (confirmation of employment), die Anmeldung (registration), die Rücksprache (consultation).`,
`Sehr geehrte Frau Weber, vielen Dank für Ihre Nachricht und die Einladung.|Dear Ms Weber, thank you for your message and the invitation.|عزيزتي السيدة فيبر، شكرًا على رسالتكم والدعوة.
Bezug nehmend auf unser Gespräch bestätige ich meine Bereitschaft, die Stelle anzutreten.|With reference to our conversation I confirm my willingness to take up the position.|بالرجوع إلى حديثنا أؤكد استعدادي لتولي الوظيفة.
Ich wäre Ihnen dankbar, wenn Sie mir den Vertragsentwurf zusenden könnten.|I would be grateful if you could send me the draft contract.|سأكون ممتنًا لو أرسلتم لي مسودة العقد.
Für die Anmeldung benötige ich eine Bestätigung des Arbeitsverhältnisses.|For the registration I need a confirmation of employment.|للتسجيل أحتاج إلى تأكيد علاقة العمل.
Ich habe die Wohnung gefunden und melde mich nächste Woche an.|I have found the flat and will register next week.|وجدت الشقة وسأسجل الأسبوع القادم.
Ich möchte meine Gehaltsvorstellung noch einmal begründen.|I would like to explain my salary expectation once more.|أود أن أوضح توقع الراتب مرة أخرى.
Nach Rücksprache mit meiner Familie kann ich am ersten Dezember beginnen.|After consulting my family I can start on the first of December.|بعد التشاور مع عائلتي أستطيع البدء في الأول من ديسمبر.
Für die Unterstützung bei der Anerkennung bin ich Ihnen sehr dankbar.|I am very grateful for the support with the recognition.|أنا ممتن جدًا لدعمكم في المعادلة.
Sollten noch Unterlagen fehlen, sagen Sie mir bitte Bescheid.|Should any documents be missing, please let me know.|إن كانت هناك مستندات ناقصة فأخبروني من فضلكم.
Ich freue mich auf die Zusammenarbeit.|I look forward to working together.|أتطلع إلى العمل معكم.
Ich melde mich, sobald ich den Vertrag unterschrieben habe.|I will get in touch as soon as I have signed the contract.|سأتواصل معكم فور توقيع العقد.
Freundliche Grüße|Kind regards|تحياتي`,
{noteAr:`المراسلة مع صاحب عمل ألماني بعد المقابلة: التأكيد، وطلب العقد، وتوضيح تاريخ البدء، وطلب تأكيد لمكتب التسجيل، والتفاوض في تفصيل دون أن تبدو صعبًا.
وكلمات مفيدة: der Vertragsentwurf مسودة العقد، وdie Bestätigung des Arbeitsverhältnisses تأكيد علاقة العمل، وdie Anmeldung التسجيل، وdie Rücksprache التشاور.`})
];
const B1X=[
P('b1-bureaucracy','B1','core','Moving to Germany: the practical paperwork',
`The paperwork of actually moving: registering your address, the residence permit, the work permit, the tax ID, health insurance, the bank account and the tenancy agreement.
Useful: sich anmelden (register your address), die Anmeldebestätigung (registration confirmation), die Ausländerbehörde (foreigners office), die Bearbeitung (processing).`,
`die Anmeldung|the registration of your address|تسجيل العنوان
Ich muss mich innerhalb von zwei Wochen anmelden.|I have to register within two weeks.|عليّ أن أسجّل خلال أسبوعين.
die Anmeldebestätigung|the registration confirmation|تأكيد التسجيل
der Aufenthaltstitel|the residence permit|تصريح الإقامة
Ich habe einen Termin bei der Ausländerbehörde.|I have an appointment at the foreigners office.|لدي موعد في مكتب شؤون الأجانب.
die Arbeitserlaubnis|the work permit|تصريح العمل
Für diese Stelle brauche ich eine Arbeitserlaubnis.|For this position I need a work permit.|لهذه الوظيفة أحتاج إلى تصريح عمل.
die Steuer-ID|the tax identification number|الرقم الضريبي
Die Steuer-ID bekomme ich per Post.|I will receive the tax ID by post.|سيصلني الرقم الضريبي بالبريد.
die Krankenversicherung|the health insurance|التأمين الصحي
Ich bin gesetzlich krankenversichert.|I am in the statutory health insurance.|أنا مؤمَّن صحيًا في التأمين الحكومي.
das Bankkonto|the bank account|الحساب البنكي
Ich möchte ein Bankkonto eröffnen.|I would like to open a bank account.|أريد فتح حساب بنكي.
der Mietvertrag|the tenancy agreement|عقد الإيجار
Ich habe den Mietvertrag unterschrieben.|I have signed the tenancy agreement.|وقّعت عقد الإيجار.
Bitte bringen Sie Ihren Pass und die Anmeldebestätigung mit.|Please bring your passport and the registration confirmation.|أحضر جواز سفرك وتأكيد التسجيل من فضلك.
Wie lange dauert die Bearbeitung?|How long does processing take?|كم تستغرق المعالجة؟
Ich brauche eine Bescheinigung für meinen Arbeitgeber.|I need a certificate for my employer.|أحتاج إلى شهادة لصاحب العمل.`,
{noteAr:`أوراق الانتقال الفعلي إلى ألمانيا: تسجيل العنوان، وتصريح الإقامة، وتصريح العمل، والرقم الضريبي، والتأمين الصحي، والحساب البنكي، وعقد الإيجار.
وأفعال مفيدة: sich anmelden يسجّل عنوانه، وdie Anmeldebestätigung تأكيد التسجيل، وdie Ausländerbehörde مكتب شؤون الأجانب، وdie Bearbeitung المعالجة.`}),
P('b1-housing','B1','core','Flat, bank and internet contracts',
`Renting and setting up home: the flat search, rent, deposit, utility costs, and the electricity, internet and mobile contracts you sign in the first weeks.
Useful: die Miete (rent), die Warmmiete (rent including utilities), die Kaution (deposit), die Nebenkosten (utility costs), kündigen (to cancel), die Laufzeit (the contract term).`,
`die Wohnungssuche|the flat search|البحث عن سكن
die Miete|the rent|الإيجار
die Warmmiete|the rent including utilities|الإيجار شامل المرافق
die Kaution|the deposit|التأمين (وديعة الإيجار)
die Nebenkosten|the utility costs|تكاليف المرافق
Die Wohnung hat zwei Zimmer und eine Küche.|The flat has two rooms and a kitchen.|الشقة فيها غرفتان ومطبخ.
Die Kaution beträgt drei Monatsmieten.|The deposit is three months' rent.|التأمين يعادل ثلاثة أشهر إيجار.
Ist die Wohnung möbliert?|Is the flat furnished?|هل الشقة مفروشة؟
Ich suche eine Wohnung in der Nähe der Klinik.|I am looking for a flat near the hospital.|أبحث عن شقة قريبة من المستشفى.
der Stromvertrag|the electricity contract|عقد الكهرباء
der Internetanschluss|the internet connection|خط الإنترنت
Ich möchte einen Internetanschluss bestellen.|I would like to order an internet connection.|أريد طلب خط إنترنت.
der Handyvertrag|the mobile phone contract|عقد الهاتف المحمول
Mein Vertrag hat eine Laufzeit von zwei Jahren.|My contract has a term of two years.|عقدي مدته سنتان.
Ich möchte meinen Vertrag kündigen.|I would like to cancel my contract.|أريد إلغاء عقدي.
Kann ich die Rechnung per E-Mail bekommen?|Can I get the bill by email?|هل يمكنني الحصول على الفاتورة بالبريد الإلكتروني؟`,
{noteAr:`الإيجار وتأسيس البيت: البحث عن شقة، والإيجار، والتأمين، وتكاليف المرافق، وعقود الكهرباء والإنترنت والهاتف التي توقّعها في الأسابيع الأولى.
وكلمات مفيدة: die Miete الإيجار، وdie Warmmiete الإيجار شامل المرافق، وdie Kaution التأمين، وdie Nebenkosten تكاليف المرافق، وkündigen يلغي، وdie Laufzeit مدة العقد.`})
];
const REST=[]
const ALL=[...S0U,...FU,...A1U,...A1V,...A1W,...A2U,...A2H,...A2B,...A2C,...B1U,...B1V,...B1W,...B2U,...B2V,...B1X,...REST];
const UNITS=ALL.filter(u=>u.items.every(i=>i[3]));const PENDING=ALL.filter(u=>!u.items.every(i=>i[3]));
const LEVELS=[
{id:'S0',name:'Stage 0',sub:'First words and everyday basics: greet, order a coffee, numbers, time'},
{id:'F',name:'Foundations',sub:'Sounds, letters, numbers, greetings, sentence order, articles'},
{id:'A1',name:'A1',sub:'Beginner: first conversations'},
{id:'A2',name:'A2',sub:'Elementary: everyday life, past tense, work'},
{id:'B1',name:'B1',sub:'Intermediate: opinions, interviews, subordinate clauses'},
{id:'B2',name:'B2',sub:'Upper intermediate: formal, abstract, professional'}];
const P=(id,lvl,trk,t,note,text,o={})=>Object.assign({id,lvl,trk,t,note,items:text.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const x=l.split('|').map(s=>s.trim());return[x[0],x[1],x[3]||'',x[2]||'',x[4]||'']})},o);
const S0U=[
P('s0-greet','S0','core','First words: greetings and names',
`Day one: you can greet someone and say who you are before you learn any grammar. German has two ways to say "you": du (friends, family, children) and Sie (strangers, work, shops, doctors). Sie is always written with a capital S. When unsure, use Sie.
Learn each phrase as one block. Do not translate it word by word yet.`,
`Hallo!|Hello!|مرحبًا!
Guten Morgen!|Good morning!|صباح الخير!|Used until about 10 or 11 in the morning.|تُستخدم حتى العاشرة أو الحادية عشرة صباحًا تقريبًا.
Guten Tag!|Good day! (hello)|نهارك سعيد! (تحية نهارية)|The standard polite hello during the day.|التحية المهذبة المعتادة أثناء النهار.
Guten Abend!|Good evening!|مساء الخير!
Gute Nacht!|Good night!|تصبح على خير!|Only said when someone is going to bed.|تُقال فقط عندما يذهب أحد للنوم.
Wie geht es dir?|How are you? (informal)|كيف حالك؟ (لصديق)
Wie geht es Ihnen?|How are you? (formal)|كيف حالك؟ (بصيغة رسمية)|Ihnen is the formal "you". It starts with a capital letter.|Ihnen هي صيغة المجرور (Dativ) من ضمير المخاطب الرسمي Sie.
Mir geht es gut.|I am fine.|أنا بخير.
Es geht mir gut, danke.|I am fine, thank you.|أنا بخير، شكرًا.
Und dir?|And you? (informal)|وأنت؟
Und Ihnen?|And you? (formal)|وحضرتك؟
Nicht so gut.|Not so good.|لستُ بخير تمامًا.
Wie heißt du?|What is your name? (informal)|ما اسمك؟ (لصديق)
Wie heißen Sie?|What is your name? (formal)|ما اسمك؟ (بصيغة رسمية)
Ich heiße Ahmed.|My name is Ahmed.|اسمي أحمد.
Freut mich!|Nice to meet you!|تشرفت بمعرفتك!
Willkommen!|Welcome!|أهلًا وسهلًا!
Ja.|Yes.|نعم.
Nein.|No.|لا.
Tschüss!|Bye!|مع السلامة!|Informal goodbye.|وداع غير رسمي.
Auf Wiedersehen!|Goodbye!|إلى اللقاء!|The polite goodbye.|وداع مهذب.
Bis später!|See you later!|أراك لاحقًا!
Bis morgen!|See you tomorrow!|أراك غدًا!`,
{noteAr:`في اليوم الأول تستطيع أن تحيّي أحدًا وتعرّف بنفسك قبل أي قواعد. في الألمانية طريقتان لقول «أنت»: du للأصدقاء والعائلة والأطفال، وSie للغرباء والعمل والمحلات والأطباء. تُكتب Sie دائمًا بحرف S كبير. إذا شككت فاستخدم Sie.
احفظ كل عبارة ككتلة واحدة ولا تترجمها كلمة بكلمة الآن.`}),
P('s0-polite','S0','core','Polite phrases for shops and offices',
`These phrases open doors in a shop, an office or a hospital. Say Bitte and Danke often. Germans notice.
Entschuldigung gets someone's attention and also means "sorry" for a small thing. Es tut mir leid is a real apology.`,
`Danke!|Thank you!|شكرًا!
Danke schön!|Thank you very much!|شكرًا جزيلًا!
Vielen Dank!|Many thanks!|ألف شكر!
Bitte!|You are welcome! / Please|عفوًا! / من فضلك|Bitte means both "please" and "you are welcome".|كلمة Bitte تعني «من فضلك» و«عفوًا» معًا.
Bitte schön.|Here you are.|تفضّل.
Gern geschehen.|My pleasure.|على الرحب والسعة.
Kein Problem.|No problem.|لا مشكلة.
Entschuldigung!|Excuse me! / Sorry!|عفوًا! / آسف!
Es tut mir leid.|I am sorry.|أنا آسف.
Wie bitte?|Pardon? What did you say?|عفوًا؟ ماذا قلت؟
Noch einmal, bitte.|Once more, please.|مرة أخرى من فضلك.
Langsamer, bitte.|Slower, please.|أبطأ قليلًا من فضلك.
Einen Moment, bitte.|One moment, please.|لحظة من فضلك.
Ich verstehe.|I understand.|أنا أفهم.
Ich verstehe nicht.|I do not understand.|أنا لا أفهم.
Sprechen Sie Englisch?|Do you speak English?|هل تتكلم الإنجليزية؟
Ich spreche ein bisschen Deutsch.|I speak a little German.|أتحدث الألمانية قليلًا.
Können Sie mir helfen?|Can you help me?|هل يمكنك مساعدتي؟
Wo ist die Toilette?|Where is the toilet?|أين الحمّام؟
Was kostet das?|How much is that?|بكم هذا؟
Ich möchte bezahlen.|I would like to pay.|أريد أن أدفع.
Guten Appetit!|Enjoy your meal!|بالهناء والشفاء!
Gesundheit!|Bless you! (after a sneeze)|يرحمك الله! (عند العطس)
Viel Glück!|Good luck!|حظًا موفقًا!
Alles Gute!|All the best!|أطيب التمنيات!
Schönen Tag noch!|Have a nice day!|يومًا سعيدًا!`,
{noteAr:`هذه العبارات تفتح لك الأبواب في المحل والمكتب والمستشفى. قل Bitte وDanke كثيرًا، فالألمان ينتبهون لذلك.
Entschuldigung تلفت انتباه شخص وتعني «عفوًا» في الأمور الصغيرة. أما Es tut mir leid فهي اعتذار حقيقي.`}),
P('s0-day','S0','core','Times of day and today, tomorrow, yesterday',
`Every noun in German has an article: der, die or das. Learn the article together with the word. Here: der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend, but die Nacht.
heute, morgen and gestern are small words that never change. Careful: morgen alone means "tomorrow", while der Morgen means "the morning".`,
`der Morgen|the morning|الصباح|der = masculine.|der للمذكر.
der Vormittag|the late morning (about 9 to 12)|ما قبل الظهر
der Mittag|midday, noon|الظهيرة
der Nachmittag|the afternoon|بعد الظهر
der Abend|the evening|المساء
die Nacht|the night|الليل|die = feminine.|die للمؤنث.
der Tag|the day|اليوم (النهار)
heute|today|اليوم
morgen|tomorrow|غدًا
gestern|yesterday|أمس
Heute habe ich Zeit.|Today I have time.|اليوم لدي وقت.|The verb stays in second place, so "habe" comes right after "Heute".|الفعل يبقى في المكان الثاني، لذلك تأتي habe بعد Heute مباشرة.
Morgen habe ich Zeit.|Tomorrow I have time.|غدًا لدي وقت.
Gestern war ich zu Hause.|Yesterday I was at home.|أمس كنت في البيت.
Am Abend esse ich Brot.|In the evening I eat bread.|في المساء آكل خبزًا.
In der Nacht schlafe ich.|At night I sleep.|في الليل أنام.`,
{noteAr:`لكل اسم في الألمانية أداة تعريف: der أو die أو das. احفظ الأداة مع الكلمة. هنا: der Morgen وder Vormittag وder Mittag وder Nachmittag وder Abend، لكن die Nacht.
heute وmorgen وgestern كلمات صغيرة لا تتغير. انتبه: morgen وحدها تعني «غدًا»، أما der Morgen فتعني «الصباح».`}),
P('s0-eat','S0','core','Eating and drinking: order a coffee',
`With Ich möchte ("I would like") you can order anything. After it, the thing you want comes at the end: Ich möchte Kaffee.
Ich habe Hunger means "I have hunger", so German says "I have" where English says "I am". The same with Durst (thirst).
gern after a verb means "like doing it": Ich trinke gern Kaffee.`,
`essen|to eat|يأكل
trinken|to drink|يشرب
das Wasser|the water|الماء
der Kaffee|the coffee|القهوة
der Tee|the tea|الشاي
das Brot|the bread|الخبز
die Milch|the milk|الحليب
der Zucker|the sugar|السكر
das Frühstück|breakfast|الفطور
das Mittagessen|lunch|الغداء
das Abendessen|dinner|العشاء
der Hunger|hunger|الجوع
der Durst|thirst|العطش
Ich möchte Kaffee.|I would like coffee.|أريد قهوة.
Ich möchte Wasser, bitte.|I would like water, please.|أريد ماءً من فضلك.
Ein Kaffee, bitte.|A coffee, please.|قهوة من فضلك.
Ein Wasser, bitte.|A water, please.|ماء من فضلك.
Mit Milch, bitte.|With milk, please.|مع حليب من فضلك.
Ohne Zucker, bitte.|Without sugar, please.|بدون سكر من فضلك.
Ich habe Hunger.|I am hungry.|أنا جائع.|Literally "I have hunger".|حرفيًا: «لديّ جوع».
Ich habe Durst.|I am thirsty.|أنا عطشان.
Hast du Hunger?|Are you hungry?|هل أنت جائع؟
Ich trinke Wasser.|I drink water.|أنا أشرب ماءً.
Ich esse Brot.|I eat bread.|أنا آكل خبزًا.
Ich trinke gern Kaffee.|I like drinking coffee.|أحب شرب القهوة.
Ich esse gern Brot.|I like eating bread.|أحب أكل الخبز.
Möchten Sie Kaffee?|Would you like coffee? (formal)|هل تريد قهوة؟ (رسمي)
Möchtest du Tee?|Would you like tea? (informal)|هل تريد شايًا؟ (لصديق)
Das Frühstück ist um acht Uhr.|Breakfast is at eight o'clock.|الفطور في الثامنة.
Lecker!|Tasty!|لذيذ!`,
{noteAr:`بعبارة Ich möchte («أريد» بأدب) تستطيع أن تطلب أي شيء. بعدها يأتي ما تريده في آخر الجملة: Ich möchte Kaffee.
Ich habe Hunger تعني حرفيًا «لديّ جوع»، فالألمانية تقول «لدي» حيث نقول «أنا جائع». وكذلك Durst (العطش).
كلمة gern بعد الفعل تعني «أحب أن أفعل ذلك»: Ich trinke gern Kaffee.`}),
P('s0-num','S0','core','Numbers 1 to 20, and the tens',
`Learn 1 to 12 by heart. From 13 to 19 the pattern is: the unit + zehn (drei + zehn = dreizehn). Exceptions: sechzehn (not sechszehn) and siebzehn (not siebenzehn).
The tens end in -zig: zwanzig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig. Exceptions: dreißig ends in -ßig. ß is a sharp "ss".`,
`eins|one (1)|واحد (1)
zwei|two (2)|اثنان (2)
drei|three (3)|ثلاثة (3)
vier|four (4)|أربعة (4)
fünf|five (5)|خمسة (5)
sechs|six (6)|ستة (6)
sieben|seven (7)|سبعة (7)
acht|eight (8)|ثمانية (8)
neun|nine (9)|تسعة (9)
zehn|ten (10)|عشرة (10)
elf|eleven (11)|أحد عشر (11)
zwölf|twelve (12)|اثنا عشر (12)
dreizehn|thirteen (13)|ثلاثة عشر (13)
vierzehn|fourteen (14)|أربعة عشر (14)
fünfzehn|fifteen (15)|خمسة عشر (15)
sechzehn|sixteen (16)|ستة عشر (16)|Not "sechszehn": the s drops out.|ليست sechszehn: يسقط حرف s.
siebzehn|seventeen (17)|سبعة عشر (17)|Not "siebenzehn": the "en" drops out.|ليست siebenzehn: يسقط المقطع en.
achtzehn|eighteen (18)|ثمانية عشر (18)
neunzehn|nineteen (19)|تسعة عشر (19)
zwanzig|twenty (20)|عشرون (20)
dreißig|thirty (30)|ثلاثون (30)|Written with ß, not "dreizig".|تُكتب بحرف ß وليس dreizig.
vierzig|forty (40)|أربعون (40)
fünfzig|fifty (50)|خمسون (50)
sechzig|sixty (60)|ستون (60)
siebzig|seventy (70)|سبعون (70)
achtzig|eighty (80)|ثمانون (80)
neunzig|ninety (90)|تسعون (90)
hundert|one hundred (100)|مئة (100)
Ich bin dreißig Jahre alt.|I am thirty years old.|عمري ثلاثون سنة.
Das kostet zehn Euro.|That costs ten euros.|هذا يكلّف عشرة يورو.|In shops you will hear "Was kostet das?" more than the verb kosten.|في الكلام العادي نقول «بكام؟» أكثر من «كم يكلّف؟».
Das kostet fünf Euro.|That costs five euros.|هذا يكلّف خمسة يورو.
Ich habe zwei Kinder.|I have two children.|لدي طفلان.`,
{noteAr:`احفظ الأرقام من 1 إلى 12 عن ظهر قلب. من 13 إلى 19 القاعدة: الوحدة + zehn (drei + zehn تعني dreizehn). استثناءان: sechzehn (وليس sechszehn) وsiebzehn (وليس siebenzehn).
العشرات تنتهي بـ -zig: zwanzig وvierzig وfünfzig وsechzig وsiebzig وachtzig وneunzig. والاستثناء dreißig تنتهي بـ -ßig، وحرف ß ينطق «س» حادة.`}),
P('s0-time','S0','core','Telling the time',
`Wie viel Uhr ist es? or Wie spät ist es? asks the time. Answer with Es ist ... Uhr.
Careful with halb: halb drei means half past two (2:30), because it is "half way to three". Viertel nach = quarter past. Viertel vor = quarter to. nach = past, vor = to.`,
`Wie viel Uhr ist es?|What time is it?|كم الساعة الآن؟
Wie spät ist es?|What time is it? (how late is it?)|كم الساعة؟ (صيغة أخرى)
Es ist ein Uhr.|It is one o'clock.|الساعة الواحدة.|One o'clock is "ein Uhr", not "eins Uhr".|الواحدة تُقال ein Uhr وليس eins Uhr.
Es ist zwei Uhr.|It is two o'clock.|الساعة الثانية.
Es ist drei Uhr.|It is three o'clock.|الساعة الثالثة.
Es ist acht Uhr.|It is eight o'clock.|الساعة الثامنة.
Es ist zwölf Uhr.|It is twelve o'clock.|الساعة الثانية عشرة.
Es ist Viertel nach drei.|It is a quarter past three (3:15).|الساعة الثالثة والربع.
Es ist Viertel vor vier.|It is a quarter to four (3:45).|الساعة الرابعة إلا ربع.
Es ist fünf nach zwei.|It is five past two (2:05).|الساعة الثانية وخمس دقائق.
Es ist zehn vor sechs.|It is ten to six (5:50).|الساعة السادسة إلا عشر دقائق.
Es ist zwanzig nach acht.|It is twenty past eight (8:20).|الساعة الثامنة وعشرون دقيقة.
Es ist fünf vor zwölf.|It is five to twelve (11:55).|الثانية عشرة إلا خمس دقائق.
Es ist Mittag.|It is noon.|إنه وقت الظهر.
Es ist früh.|It is early.|الوقت مبكر.
Es ist spät.|It is late.|الوقت متأخر.
Um wie viel Uhr?|At what time?|في أي ساعة؟
Um acht Uhr.|At eight o'clock.|في الساعة الثامنة.
Der Termin ist um zehn Uhr.|The appointment is at ten o'clock.|الموعد في العاشرة.
Der Zug kommt um halb neun.|The train comes at half past eight.|القطار يصل في الثامنة والنصف.`,
{noteAr:`للسؤال عن الوقت: Wie viel Uhr ist es? أو Wie spät ist es؟ والجواب: Es ist ... Uhr.
انتبه إلى halb: halb drei تعني الثانية والنصف (2:30) لأنها «نصف الطريق إلى الثالثة». Viertel nach تعني والربع، وViertel vor تعني إلا ربع. nach تعني بعد، وvor تعني قبل.`}),
P('s0-uhr','S0','core','Uhrzeit: the clock, in full',
`Two systems. Official (trains, shops, doctors, TV): 24 hours, said as numbers: 14:30 = vierzehn Uhr dreißig, 18:45 = achtzehn Uhr fünfundvierzig. Everyday speech: 12 hours, with halb, Viertel, nach, vor: Es ist halb drei.
um = at an exact time (um neun Uhr). gegen = around (gegen acht). kurz nach / kurz vor = shortly after / shortly before. von ... bis ... = from ... to ...
THE TRAP: halb drei is 2:30, NOT 3:30. German counts the half hour toward the NEXT hour: "half to three". So halb acht = 7:30, halb eins = 12:30.
Five minutes around the half: fünf vor halb vier = 3:25 (five before half-four). fünf nach halb vier = 3:35 (five after half-four).`,
`Es ist vierzehn Uhr dreißig.|It is 14:30 (official).|الساعة 14:30 بالنظام الرسمي.|Official time is just the numbers: 14 Uhr 30.|الوقت الرسمي أرقام فقط، فنقول 14 ثم 30.
Der Zug fährt um achtzehn Uhr fünfundvierzig.|The train leaves at 18:45.|القطار يغادر في 18:45.
Es ist drei Uhr nachmittags.|It is three in the afternoon.|الساعة الثالثة بعد الظهر.|In everyday speech the 12-hour clock needs nachmittags, abends, morgens.|في الكلام اليومي نستخدم نظام 12 ساعة مع nachmittags وabends وmorgens.
Um zwölf Uhr mittags.|At twelve noon.|في الثانية عشرة ظهرًا.
Es ist drei Uhr nachts.|It is three at night.|الساعة الثالثة ليلًا.
Es ist Viertel nach zehn.|It is a quarter past ten (10:15).|الساعة العاشرة والربع.
Es ist Viertel vor acht.|It is a quarter to eight (7:45).|الساعة الثامنة إلا ربع.
Es ist kurz nach drei.|It is shortly after three.|الساعة الثالثة وبضع دقائق.
Es ist kurz vor vier.|It is shortly before four.|الساعة الرابعة إلا قليلًا.
Ich komme gegen acht Uhr.|I come at around eight o'clock.|آتي في حوالي الثامنة.|gegen means "around", not exact.|gegen تعني «حوالي» وليست وقتًا دقيقًا.
Es ist halb eins.|It is 12:30 (half past twelve), not 1:30.|الساعة 12:30 (الثانية عشرة والنصف)، وليست 1:30.|halb eins = half an hour BEFORE eins.|halb eins = قبل eins بنصف ساعة.
Es ist halb zwei.|It is 1:30 (half past one), not 2:30.|الساعة 1:30 (الواحدة والنصف)، وليست 2:30.|halb zwei = half an hour BEFORE zwei.|halb zwei = قبل zwei بنصف ساعة.
Es ist halb drei.|It is 2:30 (half past two), not 3:30.|الساعة 2:30 (الثانية والنصف)، وليست 3:30.|halb drei = half an hour BEFORE drei.|halb drei = قبل drei بنصف ساعة.
Es ist halb vier.|It is 3:30 (half past three), not 4:30.|الساعة 3:30 (الثالثة والنصف)، وليست 4:30.|halb vier = half an hour BEFORE vier.|halb vier = قبل vier بنصف ساعة.
Es ist halb fünf.|It is 4:30 (half past four), not 5:30.|الساعة 4:30 (الرابعة والنصف)، وليست 5:30.|halb fünf = half an hour BEFORE fünf.|halb fünf = قبل fünf بنصف ساعة.
Es ist halb sechs.|It is 5:30 (half past five), not 6:30.|الساعة 5:30 (الخامسة والنصف)، وليست 6:30.|halb sechs = half an hour BEFORE sechs.|halb sechs = قبل sechs بنصف ساعة.
Es ist halb sieben.|It is 6:30 (half past six), not 7:30.|الساعة 6:30 (السادسة والنصف)، وليست 7:30.|halb sieben = half an hour BEFORE sieben.|halb sieben = قبل sieben بنصف ساعة.
Es ist halb acht.|It is 7:30 (half past seven), not 8:30.|الساعة 7:30 (السابعة والنصف)، وليست 8:30.|halb acht = half an hour BEFORE acht.|halb acht = قبل acht بنصف ساعة.
Es ist halb neun.|It is 8:30 (half past eight), not 9:30.|الساعة 8:30 (الثامنة والنصف)، وليست 9:30.|halb neun = half an hour BEFORE neun.|halb neun = قبل neun بنصف ساعة.
Es ist halb zehn.|It is 9:30 (half past nine), not 10:30.|الساعة 9:30 (التاسعة والنصف)، وليست 10:30.|halb zehn = half an hour BEFORE zehn.|halb zehn = قبل zehn بنصف ساعة.
Es ist halb elf.|It is 10:30 (half past ten), not 11:30.|الساعة 10:30 (العاشرة والنصف)، وليست 11:30.|halb elf = half an hour BEFORE elf.|halb elf = قبل elf بنصف ساعة.
Es ist halb zwölf.|It is 11:30 (half past eleven), not 12:30.|الساعة 11:30 (الحادية عشرة والنصف)، وليست 12:30.|halb zwölf = half an hour BEFORE zwölf.|halb zwölf = قبل zwölf بنصف ساعة.
Es ist fünf vor halb vier.|It is 3:25 (five before half-four).|الساعة 3:25 (قبل 3:30 بخمس دقائق).|fünf vor halb vier: count back five minutes from 3:30.|fünf vor halb vier: ارجع خمس دقائق إلى الوراء من 3:30.
Es ist fünf nach halb vier.|It is 3:35 (five after half-four).|الساعة 3:35 (بعد 3:30 بخمس دقائق).
Es ist zehn vor halb acht.|It is 7:20 (ten before half-eight).|الساعة 7:20.
Es ist zehn nach halb acht.|It is 7:40 (ten after half-eight).|الساعة 7:40.
Ich komme um halb acht.|I am coming at half past seven (7:30).|آتي في السابعة والنصف.
Wann ist der Termin?|When is the appointment?|متى الموعد؟
Der Termin ist um neun Uhr.|The appointment is at nine o'clock.|الموعد في التاسعة.
Haben Sie heute um fünfzehn Uhr Zeit?|Do you have time today at 15:00?|هل لديك وقت اليوم في الساعة 15:00؟
Wann öffnet die Praxis?|When does the practice open?|متى تفتح العيادة؟
Die Praxis öffnet um acht Uhr.|The practice opens at eight o'clock.|العيادة تفتح في الثامنة.
Die Praxis schließt um achtzehn Uhr.|The practice closes at 18:00.|العيادة تغلق في 18:00.
Von acht bis zwölf Uhr.|From eight to twelve o'clock.|من الثامنة إلى الثانية عشرة.
Wir sind von acht bis zwölf Uhr geöffnet.|We are open from eight to twelve.|نحن مفتوحون من الثامنة حتى الثانية عشرة.
Der Unterricht beginnt um halb zehn.|The class begins at half past nine (9:30).|الدرس يبدأ في التاسعة والنصف.
Bis wann sind Sie da?|Until when are you here?|حتى متى ستكون هنا؟
Bis fünf Uhr.|Until five o'clock.|حتى الخامسة.`,
{tbl:[['German','Time','الوقت'],['halb drei','2:30','2:30 وليس 3:30'],['Viertel nach drei','3:15','3:15'],['Viertel vor vier','3:45','3:45'],['fünf vor halb vier','3:25','3:25'],['fünf nach halb vier','3:35','3:35']],th:1,noteAr:`نظامان للوقت. الرسمي (القطارات والمحلات والأطباء) يستخدم 24 ساعة بالأرقام، مثل 14:30 وتُقال vierzehn Uhr dreißig. والكلام اليومي يستخدم 12 ساعة مع halb وViertel وnach وvor.
um تعني في وقت دقيق (um neun Uhr). gegen تعني حوالي. kurz nach / kurz vor تعني بعد بقليل / قبل بقليل. von ... bis ... تعني من ... إلى ...
الفخ الأكبر لمن يتكلم العربية: halb drei تعني 2:30 وليس 3:30! في العربية نقول «الثالثة إلا نصفًا» أو «الثانية والنصف»، لكن الألماني يفكر هكذا: «نصف ساعة في اتجاه الثالثة». أي أن halb تشير دائمًا إلى الساعة التالية: halb acht تعني 7:30، وhalb eins تعني 12:30. تذكّر: halb + رقم تعني ذلك الرقم ناقص نصف ساعة.
حول النصف: fünf vor halb vier تعني 3:25 (قبل 3:30 بخمس دقائق)، وfünf nach halb vier تعني 3:35 (بعد 3:30 بخمس دقائق).`})
];const FU=[
P('f1','F','core','Alphabet, part 1',
`German uses the same 26 Latin letters you know, plus ä, ö, ü and ß. Spelling is regular: once you know the sounds, you can read any word aloud. Almost every letter is pronounced.
German is written left to right, like English.`,
`A wie Apfel|A as in Apfel (apple)|حرف A كما في Apfel (تفاحة)
B wie Buch|B as in Buch (book)|حرف B كما في Buch (كتاب)
D wie Dach|D as in Dach (roof)|حرف D كما في Dach (سقف)
E wie Essen|E as in Essen (food)|حرف E كما في Essen (طعام)|E is short and clear, like the e in "bed". Never say it like "ee".|حرف E قصير وواضح مثل e في كلمة bed، ولا يُنطق «ي» ممدودة.
F wie Fisch|F as in Fisch (fish)|حرف F كما في Fisch (سمكة)
G wie Garten|G as in Garten (garden)|حرف G كما في Garten (حديقة)|G is always hard, as in "go".|حرف G صلب دائماً مثل «ج» المصرية في «جاتو».
H wie Haus|H as in Haus (house)|حرف H كما في Haus (بيت)|H at the start of a word is breathed out, like Arabic هـ.|حرف H في أول الكلمة يُنطق بنفَس خفيف مثل «هـ» العربية.
K wie Katze|K as in Katze (cat)|حرف K كما في Katze (قطة)
L wie Lampe|L as in Lampe (lamp)|حرف L كما في Lampe (مصباح)
M wie Milch|M as in Milch (milk)|حرف M كما في Milch (حليب)
N wie Nase|N as in Nase (nose)|حرف N كما في Nase (أنف)
O wie Ofen|O as in Ofen (oven)|حرف O كما في Ofen (فرن)`,
{noteAr:`تستخدم الألمانية الحروف اللاتينية الـ26 نفسها، إضافة إلى ä وö وü وß. الإملاء منتظم: إذا عرفت الأصوات تستطيع قراءة أي كلمة بصوت عالٍ. كل حرف تقريباً يُنطق.
تُكتب الألمانية من اليسار إلى اليمين.`}),
P('f2','F','core','Alphabet, part 2 and spelling your name',
`In German, letters are spelled out when you give your name on the phone or at a reception. Practise spelling your own name.`,
`P wie Pause|P as in Pause (break)|حرف P كما في Pause (استراحة)|Arabic has no "p". Put your lips together and release a small puff of air.|لا يوجد حرف p في العربية. ضمّ شفتيك ثم أطلق نفَساً صغيراً.
R wie Rose|R as in Rose (rose)|حرف R كما في Rose (وردة)|The German r is made at the back of the throat, softer than Arabic ر.|الراء الألمانية تُنطق من الحلق، وهي أخف من «ر» العربية.
S wie Sonne|S as in Sonne (sun)|حرف S كما في Sonne (شمس)|S before a vowel sounds like English "z".|حرف S قبل حرف العلة يُنطق مثل «ز».
T wie Tisch|T as in Tisch (table)|حرف T كما في Tisch (طاولة)
U wie Uhr|U as in Uhr (clock)|حرف U كما في Uhr (ساعة)
W wie Wasser|W as in Wasser (water)|حرف W كما في Wasser (ماء)|W sounds like English "v".|حرف W يُنطق مثل «v» الإنجليزية، أي «ڤ».
Z wie Zug|Z as in Zug (train)|حرف Z كما في Zug (قطار)|Z sounds like "ts".|حرف Z يُنطق «تس».
Mein Name ist Ahmed: A, H, M, E, D.|My name is Ahmed: A, H, M, E, D.|اسمي أحمد: A, H, M, E, D.
Wie schreibt man das?|How do you spell that?|كيف تُكتب هذه الكلمة؟
Können Sie das bitte buchstabieren?|Can you spell that, please?|هل يمكنك تهجئة ذلك من فضلك؟`,
{noteAr:`في الألمانية يُهجّى الاسم حرفاً حرفاً عند الاتصال الهاتفي أو في الاستقبال. تدرّب على تهجئة اسمك أنت.`}),
P('f2b','F','core','Alphabet, part 3: the last letters',
`Seven more letters. Some look the same as in English but sound different: J sounds like English "y", V usually sounds like "f", W sounds like English "v".`,
`C wie Café|C as in Café|حرف C كما في Café (مقهى)|C is rare in German. In Café it sounds like k.|حرف C نادر في الألمانية. في كلمة Café يُنطق مثل k.
I wie Insel|I as in Insel (island)|حرف I كما في Insel (جزيرة)
J wie Jacke|J as in Jacke (jacket)|حرف J كما في Jacke (جاكيت)|J sounds like the English "y" in "yes".|حرف J يُنطق مثل «ي» في الكلمة الإنجليزية yes.
Q wie Quelle|Q as in Quelle (spring, source)|حرف Q كما في Quelle (نبع، مصدر)|Q is always followed by u. Together "qu" sounds like "kv".|بعد حرف Q يأتي دائمًا u، ومعًا تُنطقان تقريبًا «كف».
V wie Vogel|V as in Vogel (bird)|حرف V كما في Vogel (طائر)|V usually sounds like f.|حرف V يُنطق غالبًا مثل f.
X wie Xylophon|X as in Xylophon|حرف X كما في Xylophon (زيلوفون)|X sounds like "ks".|حرف X يُنطق «كس».
Y wie Yoga|Y as in Yoga|حرف Y كما في Yoga (يوغا)|Y is rare. Its German name is "Ypsilon".|حرف Y نادر. واسمه بالألمانية Ypsilon.`,
{noteAr:`سبعة حروف أخرى. بعضها يشبه الإنجليزية في الشكل لكنه يختلف في النطق: J يُنطق مثل «ي» الإنجليزية، وV يُنطق غالبًا مثل f، وW يُنطق مثل v الإنجليزية.`}),
P('f3','F','core','New sounds: ä ö ü ß',
`Three vowels with two dots, and ß. Ä is close to Arabic and English "e". Ö and ü do not exist in Arabic or English: shape your lips for one vowel and say another.`,
`Der Käse ist lecker.|The cheese is tasty.|الجبن لذيذ.|ä: like the e in "bed", mouth a little open.|ä: مثل e في bed، مع فتح الفم قليلاً.
Das ist schön.|That is beautiful.|هذا جميل.|ö: say "eh" but round your lips as for "oh".|ö: قل «إ» (e) مع تدوير الشفتين كما عند «o».
Die Tür ist grün.|The door is green.|الباب أخضر.|ü: say "ee" but round your lips as for "oo".|ü: قل «ي» مع تدوير الشفتين كما عند «و».
Die Straße ist groß.|The street is big.|الشارع كبير.|ß: a sharp "ss". The vowel before it is long.|ß: صوت «سس» حاد، وحرف العلة قبله طويل.
Ich möchte ein Brötchen.|I would like a bread roll.|أريد خبزًا صغيرًا (عيش فينو).|ö twice here: o with rounded lips.|حرف ö في الكلمتين: انطق e مع تدوير الشفتين.
Das Büro ist über der Apotheke.|The office is above the pharmacy.|المكتب فوق الصيدلية.|ü in Büro and über.|حرف ü في Büro وفي über.
Die Mädchen sind müde.|The girls are tired.|البنات متعبات.|ä in Mädchen, ü in müde.|ä في Mädchen وü في müde.`,
{noteAr:`ثلاثة أحرف علة بنقطتين، وحرف ß. حرف ä قريب من الإمالة في العربية. أما ö وü فلا وجود لهما في العربية ولا في الإنجليزية: شكّل شفتيك لحرف علة وانطق حرفاً آخر.`}),
P('f4','F','core','Letter combinations',
`Some letters change sound in combination. These are the ones that cause most trouble for Arabic and English speakers.`,
`Ich suche das Buch.|I am looking for the book.|أبحث عن الكتاب.|ch: after i, e, ä, ö, ü it is soft (ich). After a, o, u, au it is hard from the throat (Buch), close to Arabic خ.|ch: بعد i وe وä وö وü يكون خفيفاً (ich). وبعد a وo وu يكون خشناً من الحلق (Buch) قريباً من «خ».
Die Schule ist schön.|The school is nice.|المدرسة جميلة.|sch: like English "sh".|sch: تُنطق مثل «ش».
Ich spreche Deutsch und stehe auf.|I speak German and get up.|أتكلم الألمانية وأنهض.|sp and st at the start of a word: "shp" and "sht". tsch in Deutsch: like "ch" in "chip".|sp وst في أول الكلمة: «شب» و«شت». وtsch في Deutsch: «تش».
Die Zeitung liegt hier.|The newspaper is here.|الجريدة هنا.|ei sounds like English "eye". ie sounds like "ee".|ei تُنطق «آي»، وie تُنطق ياء ممدودة.
Meine neuen Freunde kommen heute.|My new friends are coming today.|أصدقائي الجدد سيأتون اليوم.|eu sounds like "oy". ei like "eye".|eu تُنطق «أوي». وei تُنطق «آي».
Zwei Wochen sind viel Zeit.|Two weeks are a lot of time.|أسبوعان وقت طويل.|z = ts, w = v, v in "viel" = f.|z = «تس»، وw = «ڤ»، وv في viel = «ف».
Das ist richtig und ehrlich.|That is correct and honest.|هذا صحيح وصادق.|-ig at the end is said "ich". The r after a vowel is soft.|النهاية -ig تُنطق «ich». والراء بعد حرف العلة خفيفة.
Der Apfel ist frisch.|The apple is fresh.|التفاحة طازجة.|pf: p and f together in one breath. Arabic has no p, so practise it slowly.|pf: «p» و«f» معاً بنفَس واحد. لا يوجد p في العربية، فتدرّب ببطء.
Die Qualität ist gut.|The quality is good.|الجودة جيدة.|qu sounds like "kv".|qu تُنطق «كڤ».
Jeden Tag lerne ich ein bisschen.|Every day I learn a little.|كل يوم أتعلم قليلاً.|j sounds like English "y".|j تُنطق «ي».`,
{noteAr:`بعض الحروف يتغيّر صوتها عند اجتماعها. هذه أكثر التراكيب إرباكاً لمتحدثي العربية والإنجليزية: ch وsch وsp وst وei وie وeu وz وw وv وj وpf وqu.`}),
P('f4b','F','core','Final devoicing and the German r',
`At the end of a syllable, b, d and g are pronounced like p, t and k. This is called die Auslautverhärtung (final devoicing). You write Tag with g, but you say "tak". The r at the end of a word is soft, almost like a short "a".`,
`Der Tag ist lang.|The day is long.|اليوم طويل.|Tag sounds like "tahk": the final g is said like k.|Tag تُنطق «تاك»: حرف g في آخر الكلمة يُنطق مثل k.
Der Hund ist klein.|The dog is small.|الكلب صغير.|Hund sounds like "hunt".|Hund تُنطق «هونت»: حرف d في الآخر يُنطق t.
Das Land ist schön.|The country is beautiful.|البلد جميل.|Land sounds like "lant".|Land تُنطق «لانت».
Die Wand ist gelb.|The wall is yellow.|الجدار أصفر.|gelb ends like "gelp".|gelb تنتهي بصوت p.
Das Kind ist krank.|The child is ill.|الطفل مريض.|Kind sounds like "kint".|Kind تُنطق «كينت».
Der Berg ist hoch.|The mountain is high.|الجبل عالٍ.|Berg ends like "berk". hoch has the hard ch.|Berg تنتهي بصوت k. وhoch فيها ch الخشنة.
Der Bus ist da.|The bus is here.|الحافلة هنا.|r in "der" is soft and short, like "dea".|r في der خفيفة وقصيرة جداً.
Wir sind hier, und er ist dort.|We are here, and he is there.|نحن هنا وهو هناك.|Practise the soft r in wir, hier, er.|تدرّب على الراء الخفيفة في wir وhier وer.`,
{noteAr:`في آخر المقطع تُنطق b وd وg مثل p وt وk. تُسمى هذه الظاهرة die Auslautverhärtung (القسوة النهائية). تكتب Tag بحرف g لكنك تقول «تاك». والراء في آخر الكلمة خفيفة جداً، تكاد تكون فتحة قصيرة.`}),
P('f5','F','core','Numbers above 20, and zero',
`Stage 0 taught 1 to 20 and the tens. Above 20 the units come first, then "und", then the tens: 21 is einundzwanzig, "one-and-twenty". It is one long word. Same order as in Arabic.
Big numbers: hundert (100), tausend (1000). You will need numbers for prices, dates, years and phone numbers.`,
`null|zero (0)|صفر (0)
einundzwanzig|twenty-one (21)|واحد وعشرون (21)|Units first: ein + und + zwanzig.|الآحاد أولًا: ein + und + zwanzig.
zweiundzwanzig|twenty-two (22)|اثنان وعشرون (22)
dreiundzwanzig|twenty-three (23)|ثلاثة وعشرون (23)
fünfundzwanzig|twenty-five (25)|خمسة وعشرون (25)
neunundzwanzig|twenty-nine (29)|تسعة وعشرون (29)
vierunddreißig|thirty-four (34)|أربعة وثلاثون (34)|Keep the ß from dreißig.|يبقى حرف ß من dreißig.
fünfundvierzig|forty-five (45)|خمسة وأربعون (45)
sechsundfünfzig|fifty-six (56)|ستة وخمسون (56)
siebenundsechzig|sixty-seven (67)|سبعة وستون (67)
achtundsiebzig|seventy-eight (78)|ثمانية وسبعون (78)
neunundachtzig|eighty-nine (89)|تسعة وثمانون (89)
neunundneunzig|ninety-nine (99)|تسعة وتسعون (99)
zweihundert|two hundred (200)|مئتان (200)
tausend|one thousand (1000)|ألف (1000)
Das kostet fünfundzwanzig Euro.|That costs twenty-five euros.|هذا يكلّف خمسة وعشرين يورو.
Ich bin vierunddreißig Jahre alt.|I am thirty-four years old.|عمري أربعة وثلاثون عامًا.
Die Station hat achtundvierzig Betten.|The ward has forty-eight beds.|القسم فيه ثمانية وأربعون سريرًا.`,
{noteAr:`في الألمانية يأتي الأحاد أولًا ثم «und» ثم العشرات، تمامًا كما في العربية: واحد وعشرون = einundzwanzig. وتُكتب كلمة واحدة طويلة. تعلّمت في المرحلة صفر الأعداد من 1 إلى 20 والعشرات. وهنا: الصفر (null) وما فوق العشرين، وhundert (مئة) وtausend (ألف).`}),
P('f7','F','core','Basic sentence order',
`The conjugated verb is always in second position in a statement. A yes/no question starts with the verb. With a modal verb (können, müssen, möchten) the second verb goes to the end as an infinitive.`,
`Ich lerne Deutsch.|I am learning German.|أتعلم الألمانية.|Subject, verb, rest. Verb in position 2.|الفاعل ثم الفعل ثم الباقي. الفعل في الموضع الثاني.
Heute lerne ich Deutsch.|Today I am learning German.|اليوم أتعلم الألمانية.|Something else first? The verb still stays in position 2, so the subject moves behind it.|إذا بدأت بشيء آخر يبقى الفعل في الموضع الثاني، ويأتي الفاعل بعده.
Lernst du Deutsch?|Are you learning German?|هل تتعلم الألمانية؟|Yes/no question: verb first.|سؤال بنعم/لا: الفعل أولاً.
Was lernst du?|What are you learning?|ماذا تتعلم؟|Question word first, then the verb.|أداة الاستفهام أولاً ثم الفعل.
Ich kann Deutsch lernen.|I can learn German.|أستطيع تعلم الألمانية.|Modal verb in position 2, infinitive at the end.|الفعل الناقص في الموضع الثاني، والمصدر في آخر الجملة.
Ich möchte jeden Tag Deutsch sprechen.|I would like to speak German every day.|أريد أن أتكلم الألمانية كل يوم.|Same pattern, longer sentence: the infinitive waits at the end.|النمط نفسه في جملة أطول: المصدر ينتظر في النهاية.`,
{noteAr:`الفعل المصرَّف دائماً في الموضع الثاني في الجملة الخبرية. السؤال بنعم/لا يبدأ بالفعل. ومع الأفعال الناقصة (können وmüssen وmöchten) يذهب الفعل الثاني إلى آخر الجملة بصيغة المصدر (der Infinitiv).`}),
P('f8','F','core','Articles and cases, simply',
`Every noun has a gender: der (masculine), die (feminine), das (neuter), and die for all plurals. Learn each noun with its article, der Artikel. Case, der Kasus, is the job of the noun in the sentence. Nominativ: who does it. Akkusativ: what is acted on, and only masculine changes (der becomes den). Dativ: to whom (der becomes dem, die becomes der, das becomes dem).`,
`Das ist der Arzt.|That is the doctor (male).|هذا هو الطبيب.|Nominativ, masculine: der.|حالة الفاعل (Nominativ)، مذكر: der.
Das ist die Ärztin.|That is the doctor (female).|هذه هي الطبيبة.|Feminine: die.|مؤنث: die.
Das ist das Krankenhaus.|That is the hospital.|هذا هو المستشفى.|Neuter: das.|محايد: das.
Das sind die Patienten.|Those are the patients.|هؤلاء هم المرضى.|Plural: always die.|الجمع: دائماً die.
Ich sehe den Arzt.|I see the doctor.|أرى الطبيب.|Akkusativ: masculine der becomes den.|حالة المفعول به (Akkusativ): المذكر der يصبح den.
Ich sehe die Ärztin.|I see the doctor (female).|أرى الطبيبة.|Akkusativ: feminine does not change.|في Akkusativ لا يتغير المؤنث.
Ich gebe dem Arzt das Rezept.|I give the doctor the prescription.|أعطي الطبيب الوصفة الطبية.|Dativ: the person receiving, der becomes dem.|حالة Dativ (المتلقّي): der يصبح dem.
Ich helfe der Patientin.|I help the patient (female).|أساعد المريضة.|Dativ feminine: die becomes der. "helfen" always takes Dativ.|المؤنث في Dativ: die تصبح der. والفعل helfen يأتي دائماً مع Dativ.`,
{noteAr:`لكل اسم جنس: der (مذكر) وdie (مؤنث) وdas (محايد)، وdie لكل الجمع. تعلّم كل اسم مع أداته (der Artikel، أداة التعريف). الحالة الإعرابية (der Kasus) هي وظيفة الاسم في الجملة. Nominativ: الفاعل. Akkusativ: المفعول به، ويتغير فيه المذكر فقط (der إلى den). Dativ: المتلقّي (der إلى dem، وdie إلى der، وdas إلى dem).`})
];
const A1U=[
P('a1-sein','A1','core','sein: to be, and the pronouns',
`"sein" (to be) is the most important verb and it is irregular. German always needs the verb, even where Arabic leaves it out: Arabic says "أنا طبيب", German says "Ich bin Arzt".
The personal pronouns, die Personalpronomen: ich (I), du (you, informal), er (he), sie (she), es (it), wir (we), ihr (you, plural informal), sie (they), Sie (you, formal, always capital S).`,
`Ich bin Ahmed.|I am Ahmed.|أنا أحمد.
Du bist müde.|You are tired.|أنت متعب.
Er ist Arzt.|He is a doctor.|هو طبيب.|No article before a job: Er ist Arzt, not "ein Arzt".|لا تُستخدم أداة قبل المهنة: Er ist Arzt.
Sie ist Ärztin.|She is a doctor.|هي طبيبة.
Es ist kalt.|It is cold.|الجو بارد.
Wir sind Kollegen.|We are colleagues.|نحن زملاء.
Ihr seid pünktlich.|You (plural) are on time.|أنتم في الموعد.
Sie sind Studenten.|They are students.|هم طلاب.
Sind Sie Herr Müller?|Are you Mr Müller?|هل أنت السيد مولر؟
Bin ich hier richtig?|Am I in the right place?|هل أنا في المكان الصحيح؟
Wie alt bist du?|How old are you?|كم عمرك؟
Ich bin nicht müde.|I am not tired.|أنا لست متعباً.
Das Wetter ist heute schön.|The weather is nice today.|الطقس جميل اليوم.`,
{th:1,tbl:[['Pronoun','sein','Arabic'],['ich','bin','أنا'],['du','bist','أنتَ / أنتِ (غير رسمي)'],['er / sie / es','ist','هو / هي / هو أو هي لغير العاقل'],['wir','sind','نحن'],['ihr','seid','أنتم (غير رسمي)'],['sie / Sie','sind','هم / حضرتك (رسمي)']],
noteAr:`الفعل sein (يكون) أهم فعل في الألمانية وهو شاذ. الألمانية تحتاج الفعل دائماً حتى حين تحذفه العربية: نقول في العربية «أنا طبيب» وفي الألمانية Ich bin Arzt.
الضمائر الشخصية تسمى die Personalpronomen، وهي مبيّنة في الجدول أدناه. انتبه: Sie بحرف S كبير تعني «حضرتك» (رسمي)، أما sie بحرف صغير فتعني «هي» أو «هم».`}),
P('a1-haben','A1','core','haben: to have',
`"haben" (to have) is also irregular. Many German expressions use "haben" where English uses "to be": Ich habe Hunger means "I am hungry" (literally "I have hunger"). Arabic does the same with "عندي".`,
`Ich habe einen Termin.|I have an appointment.|لدي موعد.|Termin is masculine: einen Termin.|Termin مذكر، لذلك einen Termin.
Du hast Durst.|You are thirsty.|أنت عطشان.
Er hat einen Bruder.|He has a brother.|عنده أخ.|einen: masculine after haben is Akkusativ (more on this soon).|einen: المذكر بعد haben يكون في حالة Akkusativ (سنشرحها قريباً).
Sie hat eine Schwester.|She has a sister.|عندها أخت.
Wir haben ein Auto.|We have a car.|عندنا سيارة.
Habt ihr Zeit?|Do you (plural) have time?|هل عندكم وقت؟
Sie haben Glück.|They are lucky.|هم محظوظون.
Haben Sie Kinder?|Do you have children?|هل عندك أطفال؟ (رسمي)
Ich habe keine Kinder.|I have no children.|ليس عندي أطفال.|kein / keine says "no, not any" before a noun.|kein وkeine تعنيان «لا يوجد» قبل الاسم.
Hast du Fieber?|Do you have a fever?|هل عندك حمّى؟
Ich habe heute Unterricht.|I have class today.|عندي درس اليوم.
Ich habe Hunger, aber ich habe kein Geld.|I am hungry, but I have no money.|أنا جائع لكن ليس عندي مال.`,
{th:1,tbl:[['Pronoun','haben','Arabic'],['ich','habe','عندي'],['du','hast','عندك'],['er / sie / es','hat','عنده / عندها'],['wir','haben','عندنا'],['ihr','habt','عندكم'],['sie / Sie','haben','عندهم / عندك (رسمي)']],
noteAr:`الفعل haben (يملك / عنده) شاذ أيضاً. كثير من التعابير الألمانية تستخدم haben حيث نستخدم «يكون» في العربية: Ich habe Hunger تعني «أنا جائع» (حرفياً: عندي جوع). والعربية تفعل الشيء نفسه بكلمة «عندي».`}),
P('a1-regular','A1','core','Regular verbs in the present',
`Take the infinitive (der Infinitiv), for example lernen. Remove -en to get the stem (der Stamm): lern-. Add the ending for each person.
If the stem ends in -t or -d, add an extra e before -st and -t: du arbeitest, er arbeitet.
"gern" after a verb means you like doing it: Sie kocht gern.`,
`Ich wohne in Ismailia.|I live in Ismailia.|أسكن في الإسماعيلية.
Du lernst Deutsch.|You are learning German.|أنت تتعلم الألمانية.
Er arbeitet im Krankenhaus.|He works in the hospital.|هو يعمل في المستشفى.|The stem arbeit- ends in t, so: er arbeitet, with an extra e.|جذر arbeit- ينتهي بـ t، لذلك نضيف e: er arbeitet.
Sie kocht gern.|She likes cooking.|هي تحب الطبخ.
Wir spielen Fußball.|We are playing football.|نحن نلعب كرة القدم.
Ihr macht eine Pause.|You (plural) are taking a break.|أنتم تأخذون استراحة.
Sie wohnen in Berlin.|They live in Berlin.|هم يسكنون في برلين.
Du arbeitest viel.|You work a lot.|أنت تعمل كثيراً.
Ich lerne jeden Tag.|I study every day.|أتعلم كل يوم.
Was machst du?|What are you doing?|ماذا تفعل؟
Wo wohnen Sie?|Where do you live?|أين تسكن؟ (رسمي)
Ich höre Musik.|I am listening to music.|أستمع إلى الموسيقى.
Er kauft Brot.|He buys bread.|هو يشتري خبزاً.
Sie trinkt Tee.|She drinks tea.|هي تشرب الشاي.
Wir lernen zusammen.|We study together.|نتعلم معاً.`,
{th:1,tbl:[['Pronoun','Ending','lernen'],['ich','-e','ich lerne'],['du','-st','du lernst'],['er / sie / es','-t','er lernt'],['wir','-en','wir lernen'],['ihr','-t','ihr lernt'],['sie / Sie','-en','sie lernen']],
noteAr:`خذ المصدر (der Infinitiv) مثل lernen. احذف -en لتحصل على الجذر (der Stamm): lern-. ثم أضف النهاية المناسبة لكل ضمير.
إذا انتهى الجذر بحرف t أو d فأضف e قبل -st و-t: du arbeitest، er arbeitet.
كلمة gern بعد الفعل تعني أنك تحب هذا الفعل: Sie kocht gern.`}),
P('a1-irregular','A1','core','Verbs that change their vowel',
`Some very common verbs change their stem vowel, but only for du and er/sie/es. The other persons are regular. Learn the changed form with the verb.
e becomes i or ie: sprechen, du sprichst, er spricht. essen, du isst, er isst. lesen, du liest. sehen, du siehst. nehmen, du nimmst. geben, du gibst.
a becomes ä: fahren, du fährst, er fährt. schlafen, du schläfst.
"wissen" (to know a fact) is its own irregular verb: ich weiß, du weißt, er weiß.`,
`Er spricht gut Englisch.|He speaks English well.|هو يتكلم الإنجليزية جيداً.
Du sprichst schnell.|You speak fast.|أنت تتكلم بسرعة.
Ich esse einen Apfel.|I am eating an apple.|آكل تفاحة.
Sie isst kein Fleisch.|She does not eat meat.|هي لا تأكل اللحم.
Er fährt nach Berlin.|He is travelling to Berlin.|هو يسافر إلى برلين.|fahren: to go by vehicle. The a becomes ä for er.|fahren: الذهاب بوسيلة نقل. والحرف a يصبح ä مع er.
Du fährst mit dem Bus.|You go by bus.|أنت تذهب بالحافلة.
Sie liest ein Buch.|She is reading a book.|هي تقرأ كتاباً.
Du siehst müde aus.|You look tired.|تبدو متعباً.|aussehen: to look (like). It is a separable verb: du siehst ... aus.|aussehen: يبدو. وهو فعل منفصل: du siehst ... aus.
Er schläft lange.|He sleeps for a long time.|هو ينام طويلاً.
Nimmst du den Bus?|Are you taking the bus?|هل تركب الحافلة؟
Sie gibt mir das Rezept.|She gives me the prescription.|هي تعطيني الوصفة الطبية.
Ich weiß es nicht.|I do not know.|لا أعرف.
Weißt du, wo die Apotheke ist?|Do you know where the pharmacy is?|هل تعرف أين الصيدلية؟`,
{th:1,tbl:[['','sprechen','fahren','essen'],['ich','spreche','fahre','esse'],['du','sprichst','fährst','isst'],['er / sie / es','spricht','fährt','isst'],['wir','sprechen','fahren','essen'],['ihr','sprecht','fahrt','esst'],['sie / Sie','sprechen','fahren','essen']],
noteAr:`بعض الأفعال الشائعة جداً تغيّر حرف العلة في الجذر، لكن فقط مع du ومع er/sie/es. أما بقية الضمائر فتبقى منتظمة. تعلّم الصيغة المتغيرة مع الفعل.
حرف e يصبح i أو ie: sprechen (du sprichst)، lesen (du liest)، sehen (du siehst)، nehmen (du nimmst)، geben (du gibst).
حرف a يصبح ä: fahren (du fährst)، schlafen (du schläfst).
الفعل wissen (يعرف معلومة) شاذ: ich weiß، du weißt، er weiß.`}),
P('a1-gender1','A1','core','Nouns at home: learn them with der, die, das',
`Always learn a noun together with its article. There is no safe way to guess the gender from the meaning, so learn "der Tisch", not "Tisch". All nouns are written with a capital letter. These are the first things in a home.`,
`der Tisch|the table|الطاولة
der Stuhl|the chair|الكرسي
das Bett|the bed|السرير
das Fenster|the window|النافذة
die Tür|the door|الباب
die Lampe|the lamp|المصباح
das Zimmer|the room|الغرفة
die Küche|the kitchen|المطبخ
das Bad|the bathroom|الحمّام
der Schlüssel|the key|المفتاح
das Haus|the house|البيت
der Computer|the computer|الحاسوب
das Handy|the mobile phone|الهاتف المحمول
die Tasche|the bag|الحقيبة`,
{noteAr:`تعلّم الاسم دائماً مع أداته. لا توجد طريقة مضمونة لتخمين الجنس من المعنى، لذلك احفظ «der Tisch» وليس «Tisch» فقط. وكل الأسماء تُكتب بحرف كبير. هذه أول الأشياء في البيت.`}),
P('a1-gender2','A1','core','Gender from word endings',
`Some endings give away the gender.
-ung, -heit, -keit, -schaft, -ion: always die. (die Wohnung, die Gesundheit, die Freundschaft, die Information)
-er for people: usually der (der Lehrer).
-chen and -lein: always das (das Mädchen).
-ment: das (das Medikament).
Days, months and seasons: always der (der Montag, der Sommer).`,
`die Wohnung|the flat|الشقة|-ung is always die.|النهاية -ung دائماً die.
die Gesundheit|health|الصحة|-heit is always die.|النهاية -heit دائماً die.
die Möglichkeit|the possibility|الإمكانية|-keit is always die.|النهاية -keit دائماً die.
die Information|the information|المعلومة|-ion is always die.|النهاية -ion دائماً die.
die Freundschaft|friendship|الصداقة|-schaft is always die.|النهاية -schaft دائماً die.
der Lehrer|the teacher (male)|المعلم|-er for a male person: der.|النهاية -er لشخص مذكر: der.
das Mädchen|the girl|الفتاة|-chen is always das, even for a girl.|النهاية -chen دائماً das حتى للفتاة.
der Montag|Monday|يوم الاثنين|Days are always der.|أيام الأسبوع دائماً der.
der Sommer|summer|الصيف|Seasons are always der.|الفصول دائماً der.
das Medikament|the medicine|الدواء|-ment is das.|النهاية -ment هي das.`,
{noteAr:`بعض النهايات تكشف الجنس.
-ung و-heit و-keit و-schaft و-ion: دائماً die.
-er لشخص مذكر: غالباً der.
-chen و-lein: دائماً das.
-ment: غالباً das.
أيام الأسبوع والأشهر والفصول: دائماً der.`}),
P('a1-plural','A1','core','The plural: die Mehrzahl',
`The plural article is always die. The noun itself changes in one of five ways: add -e (Tag, Tage), add -er (Kind, Kinder), add -n or -en (Frau, Frauen), add -s (Auto, Autos), or no ending. Many also add an umlaut: Apfel, Äpfel. There is no reliable rule, so learn the plural together with the noun, as dictionaries show it.`,
`der Tag, die Tage|the day, the days|اليوم، الأيام
das Buch, die Bücher|the book, the books|الكتاب، الكتب|Umlaut and -er: u becomes ü.|حرف u يصبح ü مع النهاية -er.
die Frau, die Frauen|the woman, the women|المرأة، النساء
das Auto, die Autos|the car, the cars|السيارة، السيارات|Foreign words often take -s.|الكلمات الأجنبية تأخذ غالباً النهاية -s.
der Lehrer, die Lehrer|the teacher, the teachers|المعلم، المعلمون|Words ending in -er often stay the same.|الكلمات المنتهية بـ -er لا تتغير غالباً.
der Apfel, die Äpfel|the apple, the apples|التفاحة، التفاح
die Stadt, die Städte|the city, the cities|المدينة، المدن
der Mann, die Männer|the man, the men|الرجل، الرجال
das Zimmer, die Zimmer|the room, the rooms|الغرفة، الغرف
die Tasche, die Taschen|the bag, the bags|الحقيبة، الحقائب
das Hotel, die Hotels|the hotel, the hotels|الفندق، الفنادق
der Arzt, die Ärzte|the doctor, the doctors|الطبيب، الأطباء
das Medikament, die Medikamente|the medicine, the medicines|الدواء، الأدوية
die Wohnung, die Wohnungen|the flat, the flats|الشقة، الشقق|-ung always makes -ungen.|النهاية -ung تصبح دائماً -ungen.
der Freund, die Freunde|the friend, the friends|الصديق، الأصدقاء
die Mutter, die Mütter|the mother, the mothers|الأم، الأمهات
der Bruder, die Brüder|the brother, the brothers|الأخ، الإخوة
das Foto, die Fotos|the photo, the photos|الصورة، الصور
der Patient, die Patienten|the patient, the patients|المريض، المرضى
die Hand, die Hände|the hand, the hands|اليد، الأيدي`,
{noteAr:`أداة الجمع هي دائماً die. أما الاسم نفسه فيتغيّر بإحدى خمس طرق: إضافة -e (Tag, Tage) أو -er (Kind, Kinder) أو -n/-en (Frau, Frauen) أو -s (Auto, Autos) أو بلا نهاية. وكثير منها يضيف نقطتي umlaut: Apfel, Äpfel. لا توجد قاعدة موثوقة، لذلك تعلّم الجمع مع الاسم كما يظهر في القاموس.`})
];
const A1V=[
P('a1-questions','A1','core','Questions and the W-words',
`Yes/no question: the verb comes first. "Sprichst du Deutsch?" W-question: W-word first, then the verb in second place. "Wo wohnst du?"
The W-words (die W-Fragen): wer (who), was (what), wo (where), woher (where from), wohin (where to), wann (when), wie (how), warum (why), wie viel (how much), wie viele (how many).`,
`Wer ist das?|Who is that?|من هذا؟
Was ist das?|What is that?|ما هذا؟
Wo wohnst du?|Where do you live?|أين تسكن؟
Woher kommst du?|Where do you come from?|من أين أنت؟|woher asks about origin.|woher تسأل عن الأصل أو البلد.
Ich komme aus Ägypten.|I come from Egypt.|أنا من مصر.
Wohin gehst du?|Where are you going?|إلى أين تذهب؟|wohin asks about direction.|wohin تسأل عن الاتجاه.
Ich gehe nach Hause.|I am going home.|أنا ذاهب إلى البيت.
Wann kommst du?|When are you coming?|متى تأتي؟
Wie viel kostet das Brot?|How much does the bread cost?|كم يكلّف الخبز؟
Wie viele Kinder haben Sie?|How many children do you have?|كم طفلًا لديك؟
Warum lernst du Deutsch?|Why are you learning German?|لماذا تتعلم الألمانية؟
Wie alt ist er?|How old is he?|كم عمره؟
Wie heißt das auf Deutsch?|What is that called in German?|ماذا يُسمّى هذا بالألمانية؟
Was machst du heute?|What are you doing today?|ماذا تفعل اليوم؟
Wo ist der Bahnhof?|Where is the station?|أين محطة القطار؟
Wo ist die Apotheke?|Where is the pharmacy?|أين الصيدلية؟
Wo arbeitest du?|Where do you work?|أين تعمل؟
Kommst du aus Ägypten?|Do you come from Egypt?|هل أنت من مصر؟|A yes/no question: the verb is first.|سؤال بنعم أو لا: يأتي الفعل أولًا.
Sprichst du Deutsch?|Do you speak German?|هل تتكلم الألمانية؟
Ja, ein bisschen.|Yes, a little.|نعم، قليلًا.
Hast du Zeit?|Do you have time?|هل لديك وقت؟
Ist das dein Buch?|Is that your book?|هل هذا كتابك؟
Was möchten Sie?|What would you like?|ماذا تريد؟
Wie komme ich zum Bahnhof?|How do I get to the station?|كيف أصل إلى محطة القطار؟`,
{noteAr:`سؤال نعم/لا: يأتي الفعل أولًا. Sprichst du Deutsch؟ وسؤال بأداة استفهام: تأتي أداة الاستفهام أولًا ثم الفعل في المكان الثاني. Wo wohnst du؟
أدوات الاستفهام (die W-Fragen): wer من، was ماذا، wo أين، woher من أين، wohin إلى أين، wann متى، wie كيف، warum لماذا، wie viel كم (للكمية)، wie viele كم (للعدد).`}),
P('a1-negation','A1','core','Saying no: nicht and kein',
`Two words for "not". kein negates a noun that has "ein" or no article: ein Auto becomes kein Auto. nicht negates everything else: verbs, adjectives, names, and nouns with der/die/das or mein/dein.
kein has the same endings as ein: keinen (masculine accusative), keine (feminine and plural), kein (neuter).`,
`Ich habe keine Zeit.|I have no time.|ليس لدي وقت.
Ich habe kein Auto.|I do not have a car.|ليس لدي سيارة.|Auto is neuter, so kein.|Auto محايد، لذلك kein.
Er hat keinen Bruder.|He has no brother.|ليس له أخ.|Bruder is masculine, accusative: keinen.|Bruder مذكر ومفعول به: keinen.
Sie hat keine Katze.|She has no cat.|ليس لديها قطة.
Das ist kein Problem.|That is not a problem.|هذه ليست مشكلة.
Das ist keine Apotheke.|That is not a pharmacy.|هذه ليست صيدلية.
Ich trinke keinen Kaffee.|I do not drink coffee.|أنا لا أشرب القهوة.
Ich esse kein Brot.|I do not eat bread.|أنا لا آكل الخبز.
Ich mag keinen Fisch.|I do not like fish.|لا أحب السمك.
Ich spreche kein Deutsch.|I do not speak German.|لا أتكلم الألمانية.
Das ist kein Kaffee, das ist Tee.|That is not coffee, that is tea.|هذا ليس قهوة، هذا شاي.
Ich bin nicht krank.|I am not ill.|أنا لست مريضًا.|nicht comes after sein and before an adjective.|nicht تأتي بعد sein وقبل الصفة.
Er ist nicht hier.|He is not here.|هو ليس هنا.
Das ist nicht gut.|That is not good.|هذا ليس جيدًا.
Wir arbeiten heute nicht.|We do not work today.|لا نعمل اليوم.|With a verb, nicht usually goes to the end.|مع الفعل تأتي nicht غالبًا في آخر الجملة.
Ich komme nicht.|I am not coming.|لن آتي.
Ich verstehe das nicht.|I do not understand that.|لا أفهم هذا.
Das ist nicht mein Buch.|That is not my book.|هذا ليس كتابي.|With mein, use nicht, not kein.|مع mein نستخدم nicht وليس kein.
Ich kenne den Arzt nicht.|I do not know the doctor.|لا أعرف الطبيب.
Das Essen ist nicht teuer.|The food is not expensive.|الطعام ليس غاليًا.
Nein, ich habe keinen Hunger.|No, I am not hungry.|لا، لست جائعًا.
Nicht heute.|Not today.|ليس اليوم.
Noch nicht.|Not yet.|ليس بعد.`,
{noteAr:`كلمتان للنفي. kein تنفي الاسم الذي معه ein أو بلا أداة: ein Auto تصبح kein Auto. أما nicht فتنفي كل شيء آخر: الأفعال والصفات والأسماء ومعها der/die/das أو mein/dein.
kein تأخذ نهايات ein نفسها: keinen للمذكر المفعول به، وkeine للمؤنث والجمع، وkein للمحايد.`}),
P('a1-modals','A1','core','Modal verbs: können, müssen, wollen',
`A modal verb takes the second place and the main verb goes to the end as an infinitive: "Ich muss heute arbeiten."
The modals change in the singular: ich kann, du kannst, er kann. In the plural they look like the infinitive: wir können, sie können.
können = can, müssen = must, wollen = want, dürfen = may, sollen = should, möchten = would like.`,
`Ich kann schwimmen.|I can swim.|أستطيع السباحة.
Kannst du mir helfen?|Can you help me?|هل تستطيع مساعدتي؟|The main verb "helfen" goes to the end.|الفعل الأساسي helfen يذهب إلى آخر الجملة.
Ich kann nicht kommen.|I cannot come.|لا أستطيع أن آتي.
Er kann gut kochen.|He can cook well.|يستطيع أن يطبخ جيدًا.
Wir können morgen kommen.|We can come tomorrow.|نستطيع أن نأتي غدًا.
Ich muss arbeiten.|I have to work.|يجب أن أعمل.
Du musst viel lernen.|You have to study a lot.|عليك أن تتعلم كثيرًا.
Sie muss zum Arzt gehen.|She has to go to the doctor.|عليها أن تذهب إلى الطبيب.
Wir müssen jetzt gehen.|We have to go now.|علينا أن نذهب الآن.
Ich muss heute nicht arbeiten.|I do not have to work today.|لا يلزم أن أعمل اليوم.|müssen + nicht means "do not need to".|müssen مع nicht تعني «ليس مضطرًا».
Ich will Deutsch lernen.|I want to learn German.|أريد أن أتعلم الألمانية.
Er will nach Deutschland ziehen.|He wants to move to Germany.|يريد أن ينتقل إلى ألمانيا.
Ich möchte einen Termin machen.|I would like to make an appointment.|أريد أن أحجز موعدًا.
Möchten Sie einen Termin machen?|Would you like to make an appointment?|هل تريد أن تحجز موعدًا؟
Darf ich hier sitzen?|May I sit here?|هل يُسمح لي بالجلوس هنا؟
Darf ich Sie etwas fragen?|May I ask you something?|هل يمكنني أن أسألك شيئًا؟
Hier darf man nicht rauchen.|You may not smoke here.|يُمنع التدخين هنا.
Du darfst jetzt gehen.|You may go now.|يمكنك أن تذهب الآن.
Du sollst mehr Wasser trinken.|You should drink more water.|عليك أن تشرب ماءً أكثر.
Der Patient soll viel schlafen.|The patient should sleep a lot.|على المريض أن ينام كثيرًا.
Ihr müsst pünktlich sein.|You (plural) must be on time.|عليكم أن تكونوا في الموعد.
Sie können hier warten.|You can wait here.|يمكنكم الانتظار هنا.
Kannst du langsamer sprechen?|Can you speak more slowly?|هل تستطيع أن تتكلم ببطء أكثر؟
Ich kann das nicht lesen.|I cannot read that.|لا أستطيع قراءة هذا.`,
{th:1,tbl:[['','können','müssen','wollen','dürfen','sollen'],['ich','kann','muss','will','darf','soll'],['du','kannst','musst','willst','darfst','sollst'],['er/sie/es','kann','muss','will','darf','soll'],['wir','können','müssen','wollen','dürfen','sollen'],['ihr','könnt','müsst','wollt','dürft','sollt'],['sie/Sie','können','müssen','wollen','dürfen','sollen']],noteAr:`الفعل المساعد (das Modalverb) يأخذ المكان الثاني، والفعل الأساسي يذهب إلى آخر الجملة بصيغة المصدر: Ich muss heute arbeiten.
تتغير هذه الأفعال في المفرد: ich kann، du kannst، er kann. وفي الجمع تشبه المصدر: wir können، sie können.
können تعني يستطيع، müssen يجب، wollen يريد، dürfen يُسمح له، sollen عليه أن، möchten يودّ.`}),
P('a1-separable','A1','core','Separable verbs: aufstehen, anrufen, einkaufen',
`Many German verbs have a prefix that splits off: aufstehen (to get up). In a normal sentence the verb stays in second place and the prefix goes to the very end: "Ich stehe um sieben Uhr auf."
With a modal verb the verb stays whole at the end: "Ich muss früh aufstehen."`,
`aufstehen|to get up|يستيقظ / ينهض
Ich stehe um sieben Uhr auf.|I get up at seven o'clock.|أستيقظ في السابعة.|The prefix "auf" goes to the end.|البادئة auf تذهب إلى آخر الجملة.
Ich muss früh aufstehen.|I have to get up early.|يجب أن أستيقظ باكرًا.|After a modal, the verb stays whole.|بعد الفعل المساعد يبقى الفعل كاملًا.
anrufen|to call (by phone)|يتصل هاتفيًا
Ich rufe dich an.|I will call you.|سأتصل بك.
Rufst du mich an?|Will you call me?|هل ستتصل بي؟
einkaufen|to shop|يتسوّق
Wir kaufen im Supermarkt ein.|We shop at the supermarket.|نتسوّق من السوبرماركت.
Ich will heute einkaufen.|I want to go shopping today.|أريد أن أتسوّق اليوم.
ankommen|to arrive|يصل
Der Zug kommt um acht Uhr an.|The train arrives at eight o'clock.|القطار يصل في الثامنة.
abfahren|to depart|يغادر (مركبة)
Der Bus fährt um zehn Uhr ab.|The bus leaves at ten o'clock.|الحافلة تغادر في العاشرة.
anfangen|to begin|يبدأ
Der Kurs fängt um neun Uhr an.|The course begins at nine o'clock.|الدورة تبدأ في التاسعة.
aufhören|to stop, to finish|يتوقف / ينتهي
Der Unterricht hört um zwölf Uhr auf.|The class ends at twelve o'clock.|الدرس ينتهي في الثانية عشرة.
mitkommen|to come along|يأتي مع الآخرين
Kommst du mit?|Are you coming along?|هل ستأتي معنا؟
Er kann heute nicht mitkommen.|He cannot come along today.|لا يستطيع أن يأتي معنا اليوم.
fernsehen|to watch TV|يشاهد التلفاز
Er sieht abends fern.|He watches TV in the evening.|هو يشاهد التلفاز في المساء.
zurückkommen|to come back|يعود
Ich komme um fünf Uhr zurück.|I come back at five o'clock.|أعود في الخامسة.
aufmachen|to open|يفتح
Machst du das Fenster auf?|Are you opening the window?|هل ستفتح النافذة؟
zumachen|to close|يغلق
Ich mache die Tür zu.|I close the door.|أغلق الباب.
aussteigen|to get off|ينزل (من مركبة)
Wir steigen am Bahnhof aus.|We get off at the station.|ننزل في المحطة.`,
{noteAr:`كثير من الأفعال الألمانية لها بادئة تنفصل: aufstehen تعني ينهض. في الجملة العادية يبقى الفعل في المكان الثاني وتذهب البادئة إلى آخر الجملة تمامًا: Ich stehe um sieben Uhr auf.
مع الفعل المساعد يبقى الفعل كاملًا في الآخر: Ich muss früh aufstehen.`}),
P('a1-imperative','A1','core','Giving instructions: the imperative',
`Three forms. du: the verb stem, no ending: "Komm!" Sie: the verb, then Sie: "Kommen Sie!" ihr: the ihr form: "Kommt!"
Irregular verbs with e to i change for du: sprechen, "Sprich!"; lesen, "Lies!"; nehmen, "Nimm!". Separable verbs send the prefix to the end: "Hör zu!"
sein is special: "Sei pünktlich!", "Seien Sie pünktlich!"`,
`Komm!|Come! (to one friend)|تعال!
Kommen Sie!|Come! (formal)|تفضّل بالقدوم! (رسمي)
Warte bitte.|Wait, please. (to one friend)|انتظر من فضلك.
Warten Sie bitte.|Wait, please. (formal)|انتظر من فضلك. (رسمي)
Sprich langsam!|Speak slowly! (to one friend)|تكلّم ببطء!|sprechen changes e to i: sprich.|الفعل sprechen يغيّر e إلى i: sprich.
Lies den Text!|Read the text! (to one friend)|اقرأ النص!|lesen becomes lies.|الفعل lesen يصبح lies.
Nimm das Buch!|Take the book! (to one friend)|خذ الكتاب!
Hör zu!|Listen! (to one friend)|اسمع!|zuhören is separable: the prefix goes to the end.|الفعل zuhören منفصل: تذهب البادئة إلى الآخر.
Seid leise!|Be quiet! (to several friends)|اهدؤوا! (لعدة أصدقاء)
Sei pünktlich!|Be on time! (to one friend)|كن في الموعد!
Seien Sie bitte pünktlich.|Please be on time. (formal)|من فضلك كن في الموعد. (رسمي)
Machen Sie bitte den Mund auf.|Please open your mouth.|افتح فمك من فضلك.
Atmen Sie tief ein.|Breathe in deeply.|خذ نفسًا عميقًا.
Bleiben Sie im Bett.|Stay in bed.|ابقَ في السرير.
Trink viel Wasser!|Drink a lot of water!|اشرب ماءً كثيرًا!
Rufen Sie mich an.|Call me.|اتصل بي.
Schreiben Sie Ihren Namen.|Write your name.|اكتب اسمك.
Gehen Sie geradeaus.|Go straight ahead.|امشِ إلى الأمام مباشرة.
Biegen Sie links ab.|Turn left.|انعطف يسارًا.
Biegen Sie rechts ab.|Turn right.|انعطف يمينًا.
Fahr vorsichtig!|Drive carefully! (to one friend)|قُد بحذر!
Nehmen Sie Platz, bitte.|Please take a seat.|تفضّل بالجلوس.`,
{noteAr:`للأمر ثلاث صيغ. للمفرد المخاطب du: جذر الفعل بلا نهاية، Komm! وللرسمي Sie: الفعل ثم Sie، Kommen Sie! ولجمع المخاطبين ihr: صيغة ihr، Kommt!
الأفعال التي تغيّر e إلى i تفعل ذلك مع du: sprechen → Sprich! وlesen → Lies! وnehmen → Nimm! والأفعال المنفصلة تُرسل البادئة إلى الآخر: Hör zu!
sein فعل خاص: Sei pünktlich! وSeien Sie pünktlich!`}),
P('a1-calendar','A1','core','Days, months and dates',
`The days: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. All are masculine: der Montag. "On Monday" is "am Montag".
The months are masculine too: der Januar. "In May" is "im Mai".
Ordinal numbers ("the first"): 1 to 19 add -te (der vierte), 20 and up add -ste (der zwanzigste). Irregular: erste, dritte, siebte, achte. "On the fifth of May" is "am fünften Mai".`,
`Heute ist Montag.|Today is Monday.|اليوم هو الاثنين.
Heute ist Dienstag.|Today is Tuesday.|اليوم هو الثلاثاء.
Heute ist Mittwoch.|Today is Wednesday.|اليوم هو الأربعاء.
Heute ist Donnerstag.|Today is Thursday.|اليوم هو الخميس.
Heute ist Freitag.|Today is Friday.|اليوم هو الجمعة.
Heute ist Samstag.|Today is Saturday.|اليوم هو السبت.
Heute ist Sonntag.|Today is Sunday.|اليوم هو الأحد.
Am Montag habe ich einen Termin.|On Monday I have an appointment.|يوم الاثنين لدي موعد.|"am" with a day of the week.|am مع أيام الأسبوع.
Am Wochenende habe ich frei.|At the weekend I am off.|في عطلة نهاية الأسبوع أكون في إجازة.
Welcher Tag ist heute?|What day is it today?|ما هو اليوم؟
der Januar|January|يناير
der Februar|February|فبراير
der März|March|مارس
der April|April|أبريل
der Mai|May|مايو
der Juni|June|يونيو
der Juli|July|يوليو
der August|August|أغسطس
der September|September|سبتمبر
der Oktober|October|أكتوبر
der November|November|نوفمبر
der Dezember|December|ديسمبر
Mein Geburtstag ist im September.|My birthday is in September.|عيد ميلادي في سبتمبر.|"im" with months.|im مع الشهور.
Heute ist der erste Mai.|Today is the first of May.|اليوم هو الأول من مايو.|Irregular: erste.|شاذة: erste.
Heute ist der dritte Mai.|Today is the third of May.|اليوم هو الثالث من مايو.|Irregular: dritte.|شاذة: dritte.
Heute ist der siebte Juni.|Today is the seventh of June.|اليوم هو السابع من يونيو.
Morgen ist der zwanzigste Dezember.|Tomorrow is the twentieth of December.|غدًا هو العشرون من ديسمبر.|From 20 on: -ste.|من العشرين فما فوق: -ste.
Der Termin ist am fünften Mai.|The appointment is on the fifth of May.|الموعد في الخامس من مايو.|"am" + ordinal + -n.|am + العدد الترتيبي + n.
Wann hast du Geburtstag?|When is your birthday?|متى عيد ميلادك؟
Welches Datum ist heute?|What is the date today?|ما هو تاريخ اليوم؟`,
{noteAr:`أيام الأسبوع: Montag الاثنين، Dienstag الثلاثاء، Mittwoch الأربعاء، Donnerstag الخميس، Freitag الجمعة، Samstag السبت، Sonntag الأحد. كلها مذكرة: der Montag. و«يوم الاثنين» تُقال am Montag.
الشهور مذكرة أيضًا: der Januar. و«في مايو» تُقال im Mai.
الأعداد الترتيبية («الأول، الثاني»): من 1 إلى 19 نضيف -te (der vierte)، ومن 20 فما فوق نضيف -ste (der zwanzigste). والشاذة: erste وdritte وsiebte وachte. و«في الخامس من مايو» تُقال am fünften Mai.`}),
P('a1-shop','A1','core','Shopping',
`Useful phrases for the market and the supermarket. "Ich nehme das" means "I will take that". For prices say the number, then Euro: "zwölf Euro fünfzig".`,
`Ich möchte ein Kilo Äpfel.|I would like a kilo of apples.|أريد كيلو تفاح.
Haben Sie Brot?|Do you have bread?|هل لديكم خبز؟
Wo finde ich die Milch?|Where do I find the milk?|أين أجد الحليب؟
Das ist zu teuer.|That is too expensive.|هذا غالٍ جدًا.
Das ist billig.|That is cheap.|هذا رخيص.
Ich nehme das.|I will take that.|سآخذ هذا.
Kann ich mit Karte zahlen?|Can I pay by card?|هل يمكنني الدفع بالبطاقة؟
Zahlen Sie bar oder mit Karte?|Do you pay in cash or by card?|هل تدفع نقدًا أم بالبطاقة؟
Bar, bitte.|Cash, please.|نقدًا من فضلك.
Das macht fünf Euro.|That comes to five euros.|المجموع خمسة يورو.
Das macht zusammen zwölf Euro fünfzig.|That comes to twelve euros fifty altogether.|المجموع اثنا عشر يورو وخمسون سنتًا.
Möchten Sie noch etwas?|Would you like anything else?|هل تريد شيئًا آخر؟
Nein, danke, das ist alles.|No, thank you, that is all.|لا، شكرًا، هذا كل شيء.
Wo ist die Kasse?|Where is the checkout?|أين الصندوق؟
Wann schließt der Supermarkt?|When does the supermarket close?|متى يغلق السوبرماركت؟
Ich suche eine Jacke.|I am looking for a jacket.|أبحث عن جاكيت.`,
{noteAr:`عبارات مفيدة للسوق والسوبرماركت. Ich nehme das تعني «سآخذ هذا». للأسعار قل الرقم ثم Euro: zwölf Euro fünfzig.`}),
P('a1-doctor','A1','health','At the doctor: symptoms and pain',
`To say where it hurts: "Mein Hals tut weh" (my throat hurts) or "Ich habe Kopfschmerzen" (I have a headache). The doctor asks "Wo tut es weh?" and "Seit wann?"
Mir ist schlecht means "I feel sick (nauseous)".`,
`Ich bin krank.|I am ill.|أنا مريض.
Ich habe Kopfschmerzen.|I have a headache.|عندي صداع.
Ich habe Bauchschmerzen.|I have a stomachache.|عندي ألم في البطن.
Mein Hals tut weh.|My throat hurts.|حلقي يؤلمني.|"weh tun" means to hurt.|weh tun تعني يؤلم.
Mir tut der Rücken weh.|My back hurts.|ظهري يؤلمني.
Ich habe Husten.|I have a cough.|عندي سعال.
Ich habe Schnupfen.|I have a cold (runny nose).|عندي زكام.
Ich habe Fieber.|I have a fever.|عندي حرارة.
Mir ist schlecht.|I feel sick.|أشعر بالغثيان.
Ich habe Schmerzen.|I am in pain.|أشعر بألم.
Wo tut es weh?|Where does it hurt?|أين الألم؟
Hier tut es weh.|It hurts here.|الألم هنا.
Seit wann haben Sie die Schmerzen?|Since when have you had the pain?|منذ متى لديك هذا الألم؟
Seit zwei Tagen.|For two days.|منذ يومين.
Ich brauche ein Rezept.|I need a prescription.|أحتاج إلى وصفة طبية.
Nehmen Sie die Tabletten zweimal am Tag.|Take the tablets twice a day.|خذ الأقراص مرتين في اليوم.
Ich bin allergisch gegen Penicillin.|I am allergic to penicillin.|عندي حساسية من البنسلين.
Die Apotheke ist neben der Praxis.|The pharmacy is next to the practice.|الصيدلية بجانب العيادة.
Der Arzt untersucht den Patienten.|The doctor examines the patient.|الطبيب يفحص المريض.
Die Krankenschwester misst den Blutdruck.|The nurse measures the blood pressure.|الممرضة تقيس ضغط الدم.`,
{noteAr:`لتقول أين الألم: Mein Hals tut weh (حلقي يؤلمني) أو Ich habe Kopfschmerzen (عندي صداع). ويسأل الطبيب: Wo tut es weh؟ وSeit wann؟
Mir ist schlecht تعني «أشعر بالغثيان».`}),
P('a1-directions','A1','core','Directions and public transport',
`To ask the way: "Wo ist ...?" or "Wie komme ich zum ...?" To answer: links (left), rechts (right), geradeaus (straight ahead).
"zum" is zu + dem: zum Bahnhof, zum Krankenhaus.`,
`Entschuldigung, wo ist die Haltestelle?|Excuse me, where is the bus stop?|عفوًا، أين موقف الحافلة؟
Wie komme ich zum Krankenhaus?|How do I get to the hospital?|كيف أصل إلى المستشفى؟
Die Apotheke ist rechts.|The pharmacy is on the right.|الصيدلية على اليمين.
Das Krankenhaus ist links.|The hospital is on the left.|المستشفى على اليسار.
Es ist nicht weit.|It is not far.|ليس بعيدًا.
Es ist ganz in der Nähe.|It is very close by.|إنه قريب جدًا من هنا.
Ich fahre mit dem Bus.|I go by bus.|أذهب بالحافلة.
Ich fahre mit der U-Bahn.|I go by underground.|أذهب بالمترو.
Der Zug fährt von Gleis drei ab.|The train leaves from platform three.|القطار يغادر من الرصيف الثالث.
Eine Fahrkarte nach Berlin, bitte.|A ticket to Berlin, please.|تذكرة إلى برلين من فضلك.
Der nächste Bus kommt in zehn Minuten.|The next bus comes in ten minutes.|الحافلة التالية تأتي بعد عشر دقائق.`,
{noteAr:`للسؤال عن الطريق: Wo ist ...؟ أو Wie komme ich zum ...؟ وللجواب: links يسار، rechts يمين، geradeaus إلى الأمام.
zum هي zu + dem: zum Bahnhof، zum Krankenhaus.`})
];
const A1W=[
P('a1-case','A1','core','Nominative and accusative: der becomes den',
`The subject of the sentence is in the nominative. The thing that receives the action (the direct object) is in the accusative. Only the masculine changes: der becomes den, ein becomes einen. Die, das, eine, ein stay the same.
"Der Mann kauft einen Tisch": the man is the subject (der), the table is the object (einen).`,
`Der Hund ist groß.|The dog is big.|الكلب كبير.|Subject: nominative, so "der".|الفاعل في حالة الرفع، لذلك der.
Ich sehe den Hund.|I see the dog.|أرى الكلب.|Object: accusative, so "den".|المفعول به في حالة النصب، لذلك den.
Ich sehe die Frau.|I see the woman.|أرى المرأة.|Feminine does not change.|المؤنث لا يتغيّر.
Ich sehe das Kind.|I see the child.|أرى الطفل.|Neuter does not change.|المحايد لا يتغيّر.
Ich kaufe einen Tisch.|I buy a table.|أشتري طاولة.|der Tisch becomes einen Tisch.|der Tisch تصبح einen Tisch.
Ich kaufe eine Lampe.|I buy a lamp.|أشتري مصباحًا.
Ich kaufe ein Buch.|I buy a book.|أشتري كتابًا.
Der Mann kauft einen Apfel.|The man buys an apple.|الرجل يشتري تفاحة.|Der Mann is the subject, einen Apfel the object.|Der Mann هو الفاعل وeinen Apfel هو المفعول به.
Die Frau liest den Brief.|The woman reads the letter.|المرأة تقرأ الرسالة.
Ich brauche einen Stift.|I need a pen.|أحتاج إلى قلم.
Er hat einen Hund.|He has a dog.|عنده كلب.
Ich trinke den Tee.|I drink the tea.|أشرب الشاي.
Kennst du den Arzt?|Do you know the doctor?|هل تعرف الطبيب؟
Ich suche den Schlüssel.|I am looking for the key.|أبحث عن المفتاح.
Der Schlüssel ist hier.|The key is here.|المفتاح هنا.
Ich lese eine Zeitung.|I read a newspaper.|أقرأ جريدة.
Er isst einen Fisch.|He eats a fish.|هو يأكل سمكة.
Ich nehme den Bus.|I take the bus.|أركب الحافلة.
Wir besuchen einen Freund.|We visit a friend.|نزور صديقًا.
Hast du einen Stift?|Do you have a pen?|هل عندك قلم؟
Er kauft ein Handy.|He buys a mobile phone.|هو يشتري هاتفًا.
Sie hat eine Wohnung in Berlin.|She has a flat in Berlin.|عندها شقة في برلين.`,
{th:1,tbl:[['','nominative','accusative'],['masculine','der / ein','den / einen'],['feminine','die / eine','die / eine'],['neuter','das / ein','das / ein'],['plural','die','die']],noteAr:`فاعل الجملة في حالة الرفع (Nominativ). والشيء الذي يقع عليه الفعل (المفعول به) في حالة النصب (Akkusativ). المذكر وحده يتغيّر: der يصبح den، وein يصبح einen. أما die وdas وeine وein فتبقى كما هي.
Der Mann kauft einen Tisch: الرجل هو الفاعل (der)، والطاولة هي المفعول به (einen).`}),
P('a1-possessive','A1','core','Possessives: mein, dein, sein, ihr',
`mein (my), dein (your), sein (his), ihr (her), unser (our), euer (your, plural), ihr (their), Ihr (your, formal). They take the same endings as ein: meine for feminine and plural, meinen for masculine accusative.
The word depends on the owner: "sein Vater" (his father), "ihre Mutter" (her mother).`,
`Das ist mein Bruder.|That is my brother.|هذا أخي.
Das ist meine Schwester.|That is my sister.|هذه أختي.|Feminine: meine.|المؤنث: meine.
Das ist mein Kind.|That is my child.|هذا طفلي.
Das sind meine Eltern.|These are my parents.|هؤلاء والداي.|Plural: meine.|الجمع: meine.
Wie heißt dein Bruder?|What is your brother called?|ما اسم أخيك؟
Wo wohnt deine Familie?|Where does your family live?|أين تسكن عائلتك؟
Sein Vater ist Arzt.|His father is a doctor.|أبوه طبيب.|sein = his.|sein تعني «له» للمذكر.
Ihre Mutter ist Lehrerin.|Her mother is a teacher.|أمها معلمة.|ihr = her.|ihr تعني «لها» للمؤنث.
Unser Haus ist klein.|Our house is small.|بيتنا صغير.
Euer Auto ist schön.|Your car is nice. (to several people)|سيارتكم جميلة.
Ist das Ihr Auto?|Is that your car? (formal)|هل هذه سيارتك؟ (رسمي)
Ich liebe meine Familie.|I love my family.|أحب عائلتي.
Ich besuche meinen Bruder.|I visit my brother.|أزور أخي.|Masculine accusative: meinen.|المذكر في النصب: meinen.
Er besucht seinen Vater.|He visits his father.|هو يزور أباه.
Sie besucht ihre Mutter.|She visits her mother.|هي تزور أمها.
Wir besuchen unsere Eltern.|We visit our parents.|نزور والدينا.
Hast du deinen Schlüssel?|Do you have your key?|هل معك مفتاحك؟
Das ist mein Handy.|That is my phone.|هذا هاتفي.
Meine Tasche ist hier.|My bag is here.|حقيبتي هنا.`,
{noteAr:`الضمائر الملكية: mein (لي)، dein (لك)، sein (له)، ihr (لها)، unser (لنا)، euer (لكم)، ihr (لهم)، Ihr (لحضرتك). وتأخذ نهايات ein نفسها: meine للمؤنث والجمع، وmeinen للمذكر في النصب.
الكلمة تتبع المالك: sein Vater (أبوه)، ihre Mutter (أمها).`}),
P('a1-family','A1','core','Family',
`Learn each family word with its article. die Eltern (parents) and die Geschwister (siblings) exist only in the plural.`,
`die Familie|the family|العائلة
der Vater|the father|الأب
der Sohn|the son|الابن
die Tochter|the daughter|الابنة
die Eltern|the parents|الوالدان|Only plural.|تُستخدم في الجمع فقط.
die Geschwister|the siblings|الإخوة والأخوات|Only plural.|تُستخدم في الجمع فقط.
der Großvater|the grandfather|الجد
die Großmutter|the grandmother|الجدة
der Onkel|the uncle|العم أو الخال
die Tante|the aunt|العمة أو الخالة
Ich habe zwei Geschwister.|I have two siblings.|عندي أخوان (أخ وأخت، أو أختان).
Wie viele Geschwister hast du?|How many siblings do you have?|كم أخًا وأختًا عندك؟
Mein Vater ist Ingenieur.|My father is an engineer.|أبي مهندس.
Meine Mutter arbeitet als Lehrerin.|My mother works as a teacher.|أمي تعمل معلمة.
Ich bin verheiratet.|I am married.|أنا متزوج.
Ich bin ledig.|I am single.|أنا أعزب.
Das ist meine Frau.|That is my wife.|هذه زوجتي.
Das ist mein Mann.|That is my husband.|هذا زوجي.
Meine Familie wohnt in Ägypten.|My family lives in Egypt.|عائلتي تسكن في مصر.`,
{noteAr:`تعلّم كل كلمة مع أداة تعريفها. die Eltern (الوالدان) وdie Geschwister (الإخوة) لا تُستخدمان إلا في الجمع.`}),
P('a1-daily','A1','core','A normal day',
`Putting it together: time words, separable verbs and the verb in second place. "Um sieben Uhr stehe ich auf" and "Ich stehe um sieben Uhr auf" are both correct: the verb stays in second place.`,
`Ich frühstücke um halb acht.|I have breakfast at half past seven.|أتناول الفطور في السابعة والنصف.
Ich dusche am Morgen.|I shower in the morning.|أستحم في الصباح.
Ich fahre um acht Uhr zur Arbeit.|I go to work at eight o'clock.|أذهب إلى العمل في الثامنة.
Ich arbeite von neun bis siebzehn Uhr.|I work from nine to five (17:00).|أعمل من التاسعة حتى الخامسة مساءً.
Um zwölf Uhr esse ich zu Mittag.|At twelve o'clock I have lunch.|في الثانية عشرة أتناول الغداء.|The verb "esse" stays in second place.|الفعل esse يبقى في المكان الثاني.
Nach der Arbeit gehe ich einkaufen.|After work I go shopping.|بعد العمل أذهب للتسوق.
Ich koche das Abendessen.|I cook dinner.|أطبخ العشاء.
Am Abend sehe ich fern.|In the evening I watch TV.|في المساء أشاهد التلفاز.
Ich gehe um elf Uhr ins Bett.|I go to bed at eleven o'clock.|أذهب إلى السرير في الحادية عشرة.
Ich lerne zwei Stunden Deutsch.|I study German for two hours.|أتعلم الألمانية ساعتين.
Am Wochenende schlafe ich lange.|At the weekend I sleep late.|في عطلة نهاية الأسبوع أنام طويلًا.
Wir gehen zusammen spazieren.|We go for a walk together.|نذهب معًا في نزهة.
Ich putze die Wohnung.|I clean the flat.|أنظّف الشقة.
Ich mache Sport.|I do sport.|أمارس الرياضة.`,
{noteAr:`نجمع الآن ما تعلمناه: كلمات الوقت والأفعال المنفصلة والفعل في المكان الثاني. الجملتان Um sieben Uhr stehe ich auf وIch stehe um sieben Uhr auf صحيحتان: الفعل يبقى في المكان الثاني.`}),
P('a1-weather','A1','core','Weather',
`German uses "es" for the weather: Es regnet (it rains), Es schneit (it snows). "Die Sonne scheint" means the sun shines.`,
`Wie ist das Wetter?|What is the weather like?|كيف الطقس؟
Es regnet.|It is raining.|السماء تمطر.
Es schneit.|It is snowing.|الثلج يتساقط.
Die Sonne scheint.|The sun is shining.|الشمس مشرقة.
Heute scheint die Sonne.|Today the sun is shining.|اليوم الشمس مشرقة.
Morgen regnet es.|Tomorrow it will rain.|غدًا ستمطر.|German often uses the present for the near future.|تستخدم الألمانية المضارع غالبًا للمستقبل القريب.
Es ist heiß.|It is hot.|الجو حار.
Es ist warm.|It is warm.|الجو دافئ.
Es ist windig.|It is windy.|الجو عاصف.
Es ist bewölkt.|It is cloudy.|الجو غائم.
Wie warm ist es?|How warm is it?|كم درجة الحرارة؟
Es sind zehn Grad.|It is ten degrees.|الحرارة عشر درجات.
Im Winter schneit es in Deutschland.|In winter it snows in Germany.|في الشتاء يتساقط الثلج في ألمانيا.
In Ägypten ist es im Sommer sehr heiß.|In Egypt it is very hot in summer.|في مصر يكون الجو حارًا جدًا في الصيف.`,
{noteAr:`تستخدم الألمانية es مع الطقس: Es regnet (تمطر)، Es schneit (يتساقط الثلج). و Die Sonne scheint تعني «الشمس مشرقة».`}),
P('a1-phone','A1','core','On the phone',
`On the phone people say their name first: "Hier ist Ahmed." Ask "Mit wem spreche ich?" to find out who is calling. Use Sie with strangers.`,
`Hallo, hier ist Ahmed.|Hello, this is Ahmed.|مرحبًا، معك أحمد.
Mit wem spreche ich?|Who am I speaking to?|مع من أتكلم؟
Kann ich bitte Frau Schmidt sprechen?|May I speak to Mrs Schmidt, please?|هل يمكنني التحدث إلى السيدة شميت من فضلك؟
Frau Schmidt ist leider nicht da.|Mrs Schmidt is unfortunately not here.|السيدة شميت ليست هنا للأسف.
Rufen Sie später noch einmal an.|Call again later.|اتصل مرة أخرى لاحقًا.
Ich rufe Sie später zurück.|I will call you back later.|سأعاود الاتصال بك لاحقًا.
Wie ist Ihre Telefonnummer?|What is your phone number?|ما هو رقم هاتفك؟
Ich möchte einen Termin vereinbaren.|I would like to arrange an appointment.|أريد أن أحجز موعدًا.
Haben Sie am Dienstag Zeit?|Do you have time on Tuesday?|هل لديك وقت يوم الثلاثاء؟
Die Leitung ist besetzt.|The line is busy.|الخط مشغول.
Ich verstehe Sie schlecht.|I cannot understand you well.|لا أفهمك جيدًا.
Können Sie das bitte wiederholen?|Can you repeat that, please?|هل يمكنك أن تعيد ذلك من فضلك؟`,
{noteAr:`في الهاتف يقول الناس اسمهم أولًا: Hier ist Ahmed. وللسؤال عن المتصل: Mit wem spreche ich؟ استخدم Sie مع الغرباء.`}),
P('a1-prepositions','A1','core','Small words: in, mit, zu, aus, bei, für',
`Prepositions decide the case. mit, zu, aus, bei, von, nach always take the dative: "mit dem Bus", "zu der Apotheke" (zur). für, ohne take the accusative: "für den Arzt".
in, auf, an, vor, unter, neben take the dative for "where?" and the accusative for "where to?": "Ich bin im Büro" (where) but "Ich gehe ins Büro" (where to).
The dative changes the article: der and das become dem, die becomes der, and in the plural add -n.`,
`Ich wohne in der Stadt.|I live in the city.|أسكن في المدينة.
Er ist im Büro.|He is in the office.|هو في المكتب.|im = in dem. Where? dative.|im هي in dem. سؤال «أين؟» يأخذ الجر.
Wir sind im Krankenhaus.|We are in the hospital.|نحن في المستشفى.
Ich gehe ins Büro.|I go to the office.|أذهب إلى المكتب.|ins = in das. Where to? accusative.|ins هي in das. سؤال «إلى أين؟» يأخذ النصب.
Ich gehe ins Krankenhaus.|I go to the hospital.|أذهب إلى المستشفى.
Ich fahre mit dem Zug.|I travel by train.|أسافر بالقطار.|mit + dative: dem.|mit مع حالة الجر: dem.
Ich gehe mit meiner Schwester.|I go with my sister.|أذهب مع أختي.
Ich gehe zum Arzt.|I go to the doctor.|أذهب إلى الطبيب.|zum = zu dem.|zum هي zu dem.
Ich gehe zur Apotheke.|I go to the pharmacy.|أذهب إلى الصيدلية.|zur = zu der.|zur هي zu der.
Ich komme aus der Schweiz.|I come from Switzerland.|أنا من سويسرا.
Das Geschenk ist von meinem Bruder.|The present is from my brother.|الهدية من أخي.
Ich wohne bei meinen Eltern.|I live with my parents.|أسكن عند والديّ.
Das ist für dich.|That is for you.|هذا لك.
Ich trinke Kaffee ohne Zucker.|I drink coffee without sugar.|أشرب القهوة بدون سكر.
Ich warte auf den Bus.|I wait for the bus.|أنتظر الحافلة.
Das Buch liegt auf dem Tisch.|The book is on the table.|الكتاب على الطاولة.
Die Tasche steht unter dem Tisch.|The bag is under the table.|الحقيبة تحت الطاولة.
Das Bild hängt an der Wand.|The picture hangs on the wall.|الصورة معلّقة على الجدار.
Das Auto steht vor dem Haus.|The car is in front of the house.|السيارة أمام البيت.`,
{noteAr:`حرف الجر يحدد الحالة الإعرابية. mit وzu وaus وbei وvon وnach تأخذ دائمًا حالة الجر (Dativ): mit dem Bus، zur Apotheke. وfür وohne تأخذان النصب (Akkusativ): für den Arzt.
in وauf وan وvor وunter وneben تأخذ الجر للسؤال «أين؟» والنصب للسؤال «إلى أين؟»: Ich bin im Büro (أين) لكن Ich gehe ins Büro (إلى أين).
الجر يغيّر الأداة: der وdas تصبحان dem، وdie تصبح der، وفي الجمع نضيف -n.`}),
P('a1-body','A1','health','The body',
`Body words with their articles. To say something hurts: "Mein Kopf tut weh" (singular) and "Meine Augen tun weh" (plural, so "tun").`,
`der Kopf|the head|الرأس
der Hals|the neck, the throat|الرقبة أو الحلق
der Arm|the arm|الذراع
das Bein|the leg|الساق
der Fuß|the foot|القدم
der Bauch|the stomach, the belly|البطن
der Rücken|the back|الظهر
das Herz|the heart|القلب
das Auge|the eye|العين
das Ohr|the ear|الأذن
die Nase|the nose|الأنف
der Mund|the mouth|الفم
der Zahn|the tooth|السن
der Finger|the finger|الإصبع
das Knie|the knee|الركبة
die Schulter|the shoulder|الكتف
Mein Kopf tut weh.|My head hurts.|رأسي يؤلمني.
Meine Augen tun weh.|My eyes hurt.|عيناي تؤلمانني.|Plural: "tun", not "tut".|الجمع: tun وليس tut.
Mein Bein tut weh.|My leg hurts.|ساقي تؤلمني.
Mir tut der Fuß weh.|My foot hurts.|قدمي تؤلمني.
Ich habe Zahnschmerzen.|I have a toothache.|عندي ألم في الأسنان.
Mein Herz schlägt schnell.|My heart is beating fast.|قلبي يخفق بسرعة.`,
{noteAr:`كلمات الجسم مع أدوات تعريفها. لتقول إن شيئًا يؤلمك: Mein Kopf tut weh (مفرد) وMeine Augen tun weh (جمع، لذلك tun).`}),
P('a1-clinic','A1','health','At the clinic or hospital',
`First visit to a practice or hospital: registration, forms, the waiting room, the insurance card. Use Sie with staff.`,
`Wo ist die Anmeldung?|Where is the registration desk?|أين مكتب التسجيل؟
Bitte füllen Sie das Formular aus.|Please fill in the form.|املأ الاستمارة من فضلك.|ausfüllen is separable.|ausfüllen فعل منفصل.
Haben Sie eine Versicherung?|Do you have insurance?|هل لديك تأمين؟
Hier ist meine Gesundheitskarte.|Here is my health insurance card.|هذه بطاقتي الصحية.
Bitte warten Sie im Wartezimmer.|Please wait in the waiting room.|انتظر في غرفة الانتظار من فضلك.
Das Wartezimmer ist dort.|The waiting room is over there.|غرفة الانتظار هناك.
Die Ärztin kommt gleich.|The doctor (female) will come right away.|الطبيبة ستأتي حالًا.
Ich habe einen Termin um zehn Uhr.|I have an appointment at ten o'clock.|لدي موعد في العاشرة.
Wie ist Ihr Geburtsdatum?|What is your date of birth?|ما هو تاريخ ميلادك؟
Ich bin am zehnten Mai geboren.|I was born on the tenth of May.|وُلدت في العاشر من مايو.
Der Patient liegt auf Station drei.|The patient is on ward three.|المريض في القسم الثالث.
Die Krankenschwester bringt die Medikamente.|The nurse brings the medicines.|الممرضة تحضر الأدوية.`,
{noteAr:`أول زيارة لعيادة أو مستشفى: التسجيل والاستمارات وغرفة الانتظار وبطاقة التأمين. استخدم Sie مع الموظفين.`})
];
const A2U=[
P('a2-perfect','A2','core','The perfect tense: talking about the past',
`Most past events use the perfect tense: haben or sein in second place, and the participle at the end. "Ich habe gearbeitet."
Regular participles: ge + stem + t (arbeiten, gearbeitet). Strong verbs: ge + changed stem + en (lesen, gelesen).
No ge- with verbs on be-, ver-, er- (besucht, verstanden) or on -ieren (studiert).
sein, not haben, with movement and change: gegangen, gefahren, gekommen, geblieben, geworden, aufgestanden.
Separable verbs put ge- inside: aufgestanden, angerufen, angekommen.`,
`Ich habe heute viel gearbeitet.|I worked a lot today.|عملت كثيرًا اليوم.|Regular: ge + arbeit + et.|فعل منتظم: ge + arbeit + et.
Hast du das Buch gelesen?|Have you read the book?|هل قرأت الكتاب؟|Strong verb: lesen, gelesen.|فعل قوي: lesen ثم gelesen.
Wir haben in Berlin gewohnt.|We lived in Berlin.|سكنّا في برلين.
Er ist nach Hause gegangen.|He went home.|ذهب إلى البيت.|Movement: sein, not haben.|حركة: نستخدم sein لا haben.
Ich bin mit dem Zug gefahren.|I travelled by train.|سافرت بالقطار.
Sie ist gestern gekommen.|She came yesterday.|جاءت أمس.
Wir sind zu Hause geblieben.|We stayed at home.|بقينا في البيت.|bleiben takes sein.|الفعل bleiben يأخذ sein.
Ich habe einen Termin gemacht.|I made an appointment.|حجزت موعدًا.
Der Arzt hat mich untersucht.|The doctor examined me.|فحصني الطبيب.|untersuchen has no ge-.|الفعل untersuchen بلا ge-.
Ich habe die Tabletten genommen.|I took the tablets.|أخذت الأقراص.
Hast du schon gegessen?|Have you eaten yet?|هل أكلت بعد؟
Ich habe noch nicht gegessen.|I have not eaten yet.|لم آكل بعد.
Sie hat mir geholfen.|She helped me.|ساعدتني.
Er hat das nicht verstanden.|He did not understand that.|لم يفهم ذلك.|verstehen has no ge-.|الفعل verstehen بلا ge-.
Ich habe Medizin studiert.|I studied medicine.|درست الطب.|Verbs on -ieren take no ge-.|الأفعال المنتهية بـ -ieren بلا ge-.
Das hat gut funktioniert.|That worked well.|هذا نجح جيدًا.
Ich bin früh aufgestanden.|I got up early.|استيقظت باكرًا.|Separable: ge- goes inside.|الفعل المنفصل: ge- في الوسط.
Er hat mich angerufen.|He called me.|اتصل بي.
Wann bist du angekommen?|When did you arrive?|متى وصلت؟
Die Schmerzen sind besser geworden.|The pain has got better.|تحسّن الألم.|werden, geworden, with sein.|werden ثم geworden مع sein.
Ich habe nichts gegessen.|I ate nothing.|لم آكل شيئًا.`,
{th:1,tbl:[['','haben','sein'],['most verbs','gearbeitet, gelesen, gemacht',''],['movement and change','','gegangen, gefahren, gekommen'],['stay, become','','geblieben, geworden']],noteAr:`معظم أحداث الماضي تُقال بالزمن التام (Perfekt): haben أو sein في المكان الثاني، واسم المفعول (Partizip) في آخر الجملة. Ich habe gearbeitet.
الأفعال المنتظمة: ge + الجذر + t (arbeiten ثم gearbeitet). والأفعال القوية: ge + الجذر المتغير + en (lesen ثم gelesen).
ولا نضيف ge- مع الأفعال المبدوءة بـ be- أو ver- أو er- (besucht، verstanden) ولا مع المنتهية بـ -ieren (studiert).
ونستخدم sein لا haben مع الحركة والتغيّر: gegangen، gefahren، gekommen، geblieben، geworden، aufgestanden.
والأفعال المنفصلة تضع ge- في وسطها: aufgestanden، angerufen، angekommen.`}),
P('a2-dative','A2','core','The dative case',
`The dative is the case of the indirect object: the person something is given to, helped, or belongs to. "Ich helfe dem Mann."
Articles in the dative: der and das become dem, die becomes der, and the plural adds -n: den Kindern.
Some verbs always take the dative: helfen, danken, gefallen, gehören, passen, schmecken, antworten, folgen.
The dative pronouns: mir, dir, ihm, ihr, uns, euch, ihnen.`,
`Ich helfe dem Mann.|I help the man.|أساعد الرجل.|helfen always takes the dative.|الفعل helfen يأخذ الجر دائمًا.
Wir danken Ihnen für die Hilfe.|We thank you for the help.|نشكركم على المساعدة.
Ich danke dir.|I thank you.|أشكرك.
Das Buch gehört dem Lehrer.|The book belongs to the teacher.|الكتاب للمعلم.
Der Termin passt mir gut.|The appointment suits me well.|الموعد يناسبني.
Die Suppe schmeckt dem Kind.|The soup tastes good to the child.|الحساء يعجب الطفل.
Ich antworte der Ärztin.|I answer the doctor (female).|أجيب الطبيبة.
Ich gebe dem Patienten die Tabletten.|I give the patient the tablets.|أعطي المريض الأقراص.
Ich gebe der Patientin das Rezept.|I give the patient (female) the prescription.|أعطي المريضة الوصفة.
Er zeigt mir den Weg.|He shows me the way.|يريني الطريق.
Das gefällt mir sehr.|I like that very much.|هذا يعجبني كثيرًا.
Ich wünsche dir gute Besserung.|I wish you a speedy recovery.|أتمنى لك الشفاء العاجل.
Es geht mir gut.|I am well.|أنا بخير.
Das tut mir leid.|I am sorry.|أنا آسف.
Er hilft seinem Vater.|He helps his father.|يساعد أباه.|Possessive in the dative: seinem.|الملكية في الجر: seinem.
Mit dem Auto fahre ich zur Arbeit.|I drive to work by car.|أذهب إلى العمل بالسيارة.
Nach dem Essen gehe ich spazieren.|After the meal I go for a walk.|بعد الأكل أذهب في نزهة.
Seit einem Jahr lerne ich Deutsch.|I have been learning German for a year.|أتعلم الألمانية منذ سنة.
Von wem ist das Geschenk?|Who is the present from?|مِمَّن الهدية؟
Ich spreche mit ihm.|I speak with him.|أتحدث معه.`,
{th:1,tbl:[['','masculine','feminine','neuter','plural'],['nominative','der','die','das','die'],['accusative','den','die','das','die'],['dative','dem','der','dem','den + n']],noteAr:`الجر (Dativ) حالة المفعول به غير المباشر: الشخص الذي يُعطى له شيء أو يُساعد أو يُنتمي إليه شيء. Ich helfe dem Mann.
أدوات الجر: der وdas تصبحان dem، وdie تصبح der، والجمع يضيف n: den Kindern.
وهناك أفعال تأخذ الجر دائمًا: helfen وdanken وgefallen وgehören وpassen وschmecken وantworten وfolgen.
وضمائر الجر: mir وdir وihm وihr وuns وeuch وihnen.`}),
P('a2-twoway','A2','core','Where or where to: the nine prepositions',
`These nine prepositions take the dative for a place (wo?) and the accusative for a direction (wohin?).
"Ich bin im Büro" (where, dative). "Ich gehe ins Büro" (where to, accusative).
in + dem = im, in + das = ins, an + dem = am, an + das = ans.`,
`Ich bin im Büro.|I am in the office.|أنا في المكتب.|Place: dative, im = in dem.|مكان: جر، وim هي in dem.
Ich gehe in die Apotheke.|I go into the pharmacy.|أدخل إلى الصيدلية.|Direction: accusative, so in die.|اتجاه: نصب، لذلك in die.
Die Tabletten liegen auf dem Tisch.|The tablets are on the table.|الأقراص على الطاولة.|Place: dative, auf dem.|مكان: جر، auf dem.
Ich lege das Buch auf den Tisch.|I put the book on the table.|أضع الكتاب على الطاولة.|Direction: accusative.|اتجاه: نصب.
Die Katze sitzt unter dem Stuhl.|The cat is sitting under the chair.|القطة جالسة تحت الكرسي.
Die Katze läuft unter den Stuhl.|The cat runs under the chair.|القطة تجري إلى تحت الكرسي.
Der Schrank steht an der Wand.|The cupboard stands against the wall.|الخزانة عند الجدار.
Ich hänge das Bild an die Wand.|I hang the picture on the wall.|أعلّق الصورة على الجدار.
Der Bus steht vor der Praxis.|The bus is in front of the practice.|الحافلة أمام العيادة.
Ich stelle das Auto vor das Haus.|I put the car in front of the house.|أضع السيارة أمام البيت.
Der Garten ist hinter dem Haus.|The garden is behind the house.|الحديقة خلف البيت.
Das Krankenhaus ist neben dem Park.|The hospital is next to the park.|المستشفى بجانب المنتزه.
Ich gehe in die Schule.|I go to school.|أذهب إلى المدرسة.|Feminine: die stays die.|المؤنث: die تبقى die.
Wir sind in der Stadt.|We are in the city.|نحن في المدينة.
Er arbeitet in einem Krankenhaus.|He works in a hospital.|يعمل في مستشفى.
Wir treffen uns am Bahnhof.|We meet at the station.|نتقابل في محطة القطار.|am = an dem.|am هي an dem.
Wir warten auf den Arzt.|We are waiting for the doctor.|ننتظر الطبيب.|auf + accusative with warten.|auf مع النصب بعد warten.
Ich freue mich auf das Wochenende.|I look forward to the weekend.|أتطلع إلى عطلة نهاية الأسبوع.
Ich denke an dich.|I think of you.|أفكر فيك.
Sie wohnt in einer kleinen Wohnung.|She lives in a small flat.|تسكن في شقة صغيرة.`,
{noteAr:`حروف الجر التسعة هذه تأخذ الجر للمكان (wo؟) والنصب للاتجاه (wohin؟).
Ich bin im Büro (أين، جر). وIch gehe ins Büro (إلى أين، نصب).
وin + dem = im، وin + das = ins، وan + dem = am، وan + das = ans.`}),
P('a2-compare','A2','core','Comparing: faster, better, best',
`Comparative: add -er to the adjective, then "als" for the comparison. "schneller als ich" (faster than me). Many short adjectives add an umlaut: alt, älter; groß, größer.
Superlative: "am" + adjective + -sten: "am schnellsten". With "der/die/das" it is "-ste": "der beste Arzt".
Irregular: gut, besser, am besten; gern, lieber, am liebsten; viel, mehr, am meisten; hoch, höher, am höchsten.`,
`Der Zug ist schneller als der Bus.|The train is faster than the bus.|القطار أسرع من الحافلة.
Mein Bruder ist älter als ich.|My brother is older than me.|أخي أكبر مني.
Berlin ist größer als Bonn.|Berlin is bigger than Bonn.|برلين أكبر من بون.
Ich bin genauso müde wie du.|I am as tired as you.|أنا متعب مثلك تمامًا.|"so ... wie" for equal.|so ... wie للمساواة.
Das Wetter ist heute besser als gestern.|The weather is better today than yesterday.|الطقس اليوم أفضل من أمس.
Dieses Medikament ist besser.|This medicine is better.|هذا الدواء أفضل.
Der Arzt sagt, ich soll mehr schlafen.|The doctor says I should sleep more.|يقول الطبيب إن عليّ أن أنام أكثر.
Ich trinke lieber Tee.|I prefer to drink tea.|أفضّل شرب الشاي.
Am liebsten trinke ich Wasser.|Most of all I like drinking water.|أكثر ما أحب أن أشرب الماء.
Der schnellste Zug fährt um acht.|The fastest train leaves at eight.|أسرع قطار يغادر في الثامنة.
Das ist die beste Lösung.|That is the best solution.|هذا أفضل حل.
Er ist der jüngste Patient hier.|He is the youngest patient here.|هو أصغر مريض هنا.
Ich gehe am liebsten zu Fuß.|I prefer to walk.|أفضل المشي.
Das Zimmer ist kleiner als das andere.|The room is smaller than the other one.|الغرفة أصغر من الأخرى.
Welches ist billiger?|Which one is cheaper?|أيهما أرخص؟
Je mehr ich lerne, desto besser verstehe ich.|The more I learn, the better I understand.|كلما تعلمت أكثر فهمت أفضل.|"je ... desto" grows together.|je ... desto تعني «كلما».`,
{noteAr:`المقارنة: نضيف -er إلى الصفة ثم als للمقارنة: schneller als ich (أسرع مني). وكثير من الصفات القصيرة تضيف umlaut: alt ثم älter، وgroß ثم größer.
والتفضيل: am + الصفة + sten، مثل am schnellsten. ومع der/die/das تكون -ste: der beste Arzt.
والشاذة: gut ثم besser ثم am besten، وgern ثم lieber ثم am liebsten، وviel ثم mehr ثم am meisten، وhoch ثم höher ثم am höchsten.`}),
P('a2-subordinate','A2','core','Joining sentences: weil, dass, wenn, obwohl',
`With weil (because), dass (that), wenn (if, when) and obwohl (although), the conjugated verb moves to the very end of the clause. "Ich lerne Deutsch, weil ich in Deutschland arbeiten will."
With "denn" the word order stays normal: "Ich bleibe zu Hause, denn ich bin krank."
If the clause comes first, the main clause starts with the verb: "Weil ich krank bin, bleibe ich zu Hause."`,
`Ich lerne Deutsch, weil ich in Deutschland arbeiten will.|I am learning German because I want to work in Germany.|أتعلم الألمانية لأنني أريد العمل في ألمانيا.|"will" goes to the end.|الفعل will في الآخر.
Ich bleibe zu Hause, weil ich krank bin.|I am staying at home because I am ill.|أبقى في البيت لأنني مريض.
Er kann nicht kommen, weil er arbeiten muss.|He cannot come because he has to work.|لا يستطيع المجيء لأنه يجب أن يعمل.
Ich glaube, dass er Recht hat.|I think that he is right.|أعتقد أنه على حق.|dass sends "hat" to the end.|dass تُرسل hat إلى الآخر.
Sie sagt, dass sie morgen kommt.|She says that she is coming tomorrow.|تقول إنها ستأتي غدًا.
Ich weiß, dass das schwer ist.|I know that this is difficult.|أعرف أن هذا صعب.
Wenn ich Zeit habe, gehe ich schwimmen.|When I have time, I go swimming.|عندما يكون لدي وقت أذهب للسباحة.|Clause first: the main verb follows.|الجملة الثانوية أولًا: يأتي الفعل بعدها.
Wenn es morgen regnet, bleibe ich zu Hause.|If it rains tomorrow, I will stay at home.|إذا أمطرت غدًا سأبقى في البيت.
Ich rufe dich an, wenn ich angekommen bin.|I will call you when I have arrived.|سأتصل بك عندما أصل.
Obwohl ich müde bin, lerne ich weiter.|Although I am tired, I keep studying.|رغم أنني متعب، أستمر في التعلم.
Er geht zur Arbeit, obwohl er Fieber hat.|He goes to work although he has a fever.|يذهب إلى العمل رغم أن عنده حرارة.
Ich bleibe zu Hause, denn ich bin krank.|I am staying at home, because I am ill.|أبقى في البيت، لأنني مريض.|After "denn" the word order is normal.|بعد denn يبقى ترتيب الكلمات عاديًا.
Ich komme nicht, weil ich keine Zeit habe.|I am not coming because I have no time.|لن آتي لأنه ليس لدي وقت.
Sie arbeitet im Krankenhaus, weil sie Ärztin ist.|She works in the hospital because she is a doctor.|تعمل في المستشفى لأنها طبيبة.
Ich hoffe, dass du bald gesund wirst.|I hope that you get well soon.|أرجو أن تتعافى قريبًا.`,
{noteAr:`مع weil (لأن) وdass (أن) وwenn (إذا أو عندما) وobwohl (رغم أن) ينتقل الفعل المصرّف إلى آخر الجملة الثانوية. Ich lerne Deutsch, weil ich in Deutschland arbeiten will.
ومع denn يبقى ترتيب الكلمات عاديًا: Ich bleibe zu Hause, denn ich bin krank.
وإذا جاءت الجملة الثانوية أولًا، بدأت الجملة الرئيسية بالفعل: Weil ich krank bin, bleibe ich zu Hause.`})
];
const A2H=[
P('a2-hospital-it','A2','health','Hospital IT: the systems and the records',
`The words you meet in a German hospital IT department. Most nouns are feminine when they end in -ung, -heit, -keit, -schaft, -tät, -tion, and all of these are feminine: die Aufnahme, die Entlassung, die Berechtigung, die Datenbank.
"der Zugang" means access to a system and also an IV line. "die Schnittstelle" is the interface between two systems.
Data protection (der Datenschutz) and confidentiality (die Schweigepflicht) are strong in Germany: never write patient names anywhere they do not belong.`,
`das Krankenhausinformationssystem|the hospital information system|نظام معلومات المستشفى|Often shortened to KIS.|يُختصر غالبًا إلى KIS.
die Patientenakte|the patient record|ملف المريض
Ich öffne die Patientenakte im System.|I open the patient record in the system.|أفتح ملف المريض في النظام.
die Aufnahme|the admission|القبول، دخول المريض
die Entlassung|the discharge|الخروج، تسريح المريض
der Befund|the findings, the report|نتيجة الفحص
die Station|the ward|القسم
die Zuweisung|the referral, the assignment|الإحالة
das Labor|the laboratory|المختبر
Die Blutprobe geht ins Labor.|The blood sample goes to the laboratory.|عينة الدم تذهب إلى المختبر.
der Zugang|access, also an IV line|الوصول، وأيضًا خط الوريد
Ich habe keinen Zugang zu diesem Bereich.|I have no access to this area.|ليس لدي وصول إلى هذا القسم.
das Passwort|the password|كلمة المرور
das Benutzerkonto|the user account|حساب المستخدم
die Berechtigung|the permission|الصلاحية
die Software|the software|البرنامج
die Datenbank|the database|قاعدة البيانات
die Schnittstelle|the interface between systems|الواجهة بين نظامين
der Datenschutz|data protection|حماية البيانات
die Schweigepflicht|the duty of confidentiality|واجب السرية
der Notfall|the emergency|الحالة الطارئة
Ich dokumentiere die Aufnahme im System.|I document the admission in the system.|أوثّق القبول في النظام.
Der Befund ist noch nicht da.|The report is not there yet.|النتيجة لم تصل بعد.
Bitte schicken Sie den Befund an die Station.|Please send the report to the ward.|أرسل النتيجة إلى القسم من فضلك.
Die Datenbank wird jede Nacht gesichert.|The database is backed up every night.|تُؤخذ نسخة احتياطية من قاعدة البيانات كل ليلة.`,
{noteAr:`كلمات تقابلها في قسم تقنية المعلومات في مستشفى ألماني. الأسماء التي تنتهي بـ ung أو heit أو keit أو schaft أو tät أو tion مؤنثة دائماً. ومن الأمثلة: die Aufnahme، die Entlassung، die Berechtigung، die Datenbank.
كلمة der Zugang تعني الوصول إلى نظام، وتعني أيضًا خط الوريد. أما die Schnittstelle فهي الواجهة بين نظامين.
حماية البيانات (der Datenschutz) والسرية (die Schweigepflicht) صارمتان في ألمانيا: لا تكتب أسماء المرضى في أي مكان لا يجب أن تكون فيه.`}),
P('a2-passive','A2','health','The passive: what is done, not who does it',
`The passive says what happens to something. Present passive: werden in second place, the participle at the end. "Die Akte wird geöffnet."
The person who does it can be added with "von": "Der Befund wird von der Ärztin geschrieben."
Reports and hospital procedures use the passive a lot, because the action matters more than the person.`,
`Die Patientenakte wird geöffnet.|The patient record is opened.|يُفتح ملف المريض.
Der Patient wird aufgenommen.|The patient is admitted.|يُقبل المريض.
Die Blutprobe wird ins Labor geschickt.|The blood sample is sent to the laboratory.|تُرسل عينة الدم إلى المختبر.
Die Daten werden gespeichert.|The data are stored.|تُحفظ البيانات.
Der Befund wird an die Station geschickt.|The report is sent to the ward.|تُرسل النتيجة إلى القسم.
Das Formular wird ausgefüllt.|The form is filled in.|تُملأ الاستمارة.
Die Medikamente werden dokumentiert.|The medicines are documented.|تُوثَّق الأدوية.
Der Termin wird verschoben.|The appointment is postponed.|يُؤجَّل الموعد.
Die Untersuchung wird morgen gemacht.|The examination is done tomorrow.|يُجرى الفحص غدًا.
Das Zimmer wird gereinigt.|The room is cleaned.|تُنظَّف الغرفة.
Die Patienten werden entlassen.|The patients are discharged.|يُخرَج المرضى.
Wann wird der Patient entlassen?|When is the patient discharged?|متى يُخرَج المريض؟
Die Werte werden eingetragen.|The values are entered.|تُدخَل القيم.
Das System wird aktualisiert.|The system is updated.|يُحدَّث النظام.
Der Befund wird von der Ärztin geschrieben.|The report is written by the doctor.|تُكتب النتيجة بواسطة الطبيبة.|The doer comes with "von".|الفاعل يُذكر بعد von.
Die Tabletten werden dreimal am Tag gegeben.|The tablets are given three times a day.|تُعطى الأقراص ثلاث مرات في اليوم.`,
{noteAr:`المبني للمجهول يقول ما يحدث للشيء، لا من يفعله. في المضارع: werden في المكان الثاني واسم المفعول في آخر الجملة. Die Akte wird geöffnet.
ويمكن ذكر من يفعل الفعل بـ von: Der Befund wird von der Ärztin geschrieben.
تستخدم التقارير وإجراءات المستشفى المبني للمجهول كثيرًا، لأن الحدث أهم من الشخص.`}),
P('a2-ward','A2','health','The ward day: Visite, Übergabe, Dienstplan',
`The working day on a ward. "Visite" is the doctors' round, "Übergabe" is the handover between shifts, "Dienstplan" is the roster, "Dienst" is a shift or being on duty.
Useful verbs: aufnehmen (admit), entlassen (discharge), verlegen (move to another ward), eintragen (enter into the record), dokumentieren (document).`,
`die Visite|the doctors' ward round|الجولة الطبية
die Übergabe|the handover between shifts|تسليم المناوبة
die Schicht|the shift|المناوبة
der Dienstplan|the duty roster|جدول المناوبات
Ich arbeite in der Frühschicht.|I work the early shift.|أعمل في المناوبة الصباحية.
Die Übergabe ist um sieben Uhr.|The handover is at seven o'clock.|تسليم المناوبة في السابعة.
Bei der Visite gehen die Ärzte von Zimmer zu Zimmer.|During the ward round the doctors go from room to room.|في الجولة الطبية ينتقل الأطباء من غرفة إلى غرفة.
Ich trage die Werte in die Akte ein.|I enter the values in the record.|أُدخل القيم في الملف.
Der Patient wird auf Station drei verlegt.|The patient is moved to ward three.|يُنقل المريض إلى القسم الثالث.
Wir nehmen heute zwei Patienten auf.|We are admitting two patients today.|نقبل اليوم مريضين.
Bitte dokumentieren Sie alles.|Please document everything.|وثّق كل شيء من فضلك.
Der Arzt braucht den Befund vor der Visite.|The doctor needs the report before the ward round.|يحتاج الطبيب النتيجة قبل الجولة.
Die Schwester misst Fieber und Blutdruck.|The nurse measures temperature and blood pressure.|الممرضة تقيس الحرارة وضغط الدم.
Ich habe die Übergabe für heute Abend vorbereitet.|I have prepared the handover for this evening.|أعددت تسليم المناوبة لهذا المساء.
Am Wochenende habe ich keinen Dienst.|At the weekend I am not on duty.|في عطلة نهاية الأسبوع ليس لدي مناوبة.
Der Patient klagt über Schmerzen.|The patient complains of pain.|المريض يشكو من الألم.
Die Entlassung ist für morgen geplant.|The discharge is planned for tomorrow.|الخروج مقرر غدًا.
Ich rufe die Station an.|I call the ward.|أتصل بالقسم.
Können Sie mir den Dienstplan für nächste Woche schicken?|Can you send me next week's roster?|هل يمكنك إرسال جدول المناوبات للأسبوع القادم؟`,
{noteAr:`يوم العمل في القسم. Visite هي جولة الأطباء، وÜbergabe هي تسليم المناوبة، وDienstplan جدول المناوبات، وDienst مناوبة أو خدمة.
وأفعال مفيدة: aufnehmen يقبل المريض، وentlassen يخرجه، وverlegen ينقله إلى قسم آخر، وeintragen يُدخل في السجل، وdokumentieren يوثّق.`})
];
const A2B=[
P('a2-modalpast','A2','core','The past of modal verbs',
`In the past, modals use the Präteritum even in speech: konnte, musste, wollte, durfte, sollte. There is no ge- form in normal use.
With another verb, the second verb goes to the end as an infinitive: "Ich konnte nicht kommen."
If you do use the perfect, the word order is haben + infinitive + modal infinitive: "Ich habe nicht kommen können."`,
`Ich konnte nicht kommen.|I could not come.|لم أستطع المجيء.
Ich musste gestern arbeiten.|I had to work yesterday.|اضطررت للعمل أمس.
Er wollte nach Deutschland fahren.|He wanted to go to Germany.|أراد أن يذهب إلى ألمانيا.
Wir durften nicht rauchen.|We were not allowed to smoke.|لم يكن مسموحًا لنا بالتدخين.
Sie sollte mehr schlafen.|She was supposed to sleep more.|كان يُفترض أن تنام أكثر.
Ich konnte nicht schlafen.|I could not sleep.|لم أستطع النوم.
Konntest du den Arzt erreichen?|Were you able to reach the doctor?|هل استطعت الوصول إلى الطبيب؟
Ich musste einen Termin machen.|I had to make an appointment.|اضطررت لحجز موعد.
Der Patient musste lange warten.|The patient had to wait a long time.|اضطر المريض للانتظار طويلًا.
Ich habe nicht kommen können.|I was not able to come.|لم أستطع المجيء.|Perfect: haben, then both infinitives at the end.|التام: haben ثم المصدران في الآخر.
Er hat nicht arbeiten müssen.|He did not have to work.|لم يكن مضطرًا للعمل.
Wir haben früher gehen dürfen.|We were allowed to leave early.|كان مسموحًا لنا بالمغادرة مبكرًا.
Ich wollte dich anrufen.|I wanted to call you.|أردت أن أتصل بك.
Sie konnte nicht einschlafen.|She could not fall asleep.|لم تستطع النوم.
Was musstest du machen?|What did you have to do?|ماذا كان عليك أن تفعل؟
Ich sollte zum Arzt gehen.|I was supposed to go to the doctor.|كان يُفترض أن أذهب إلى الطبيب.`,
{th:1,tbl:[['','present','past'],['können','kann','konnte'],['müssen','muss','musste'],['wollen','will','wollte'],['dürfen','darf','durfte'],['sollen','soll','sollte']],noteAr:`في الماضي تستخدم الأفعال المساعدة صيغة Präteritum حتى في الكلام: konnte وmusste وwollte وdurfte وsollte. ولا تُستخدم صيغة ge- في الكلام العادي.
ومع فعل آخر يذهب الفعل الثاني إلى آخر الجملة بصيغة المصدر: Ich konnte nicht kommen.
وإذا استخدمت الزمن التام فالترتيب: haben ثم المصدر ثم الفعل المساعد بصيغة المصدر: Ich habe nicht kommen können.`}),
P('a2-reflexive','A2','core','Reflexive verbs: sich freuen, sich beeilen',
`A reflexive verb points back to the subject: "Ich wasche mich." The reflexive pronoun is mich, dich, sich, uns, euch, sich.
Some verbs need the dative pronoun: sich etwas ansehen, sich die Hände waschen. Then it is mir, dir, sich, uns, euch, sich.
Common ones: sich freuen, sich interessieren für, sich anmelden, sich beeilen, sich fühlen, sich setzen, sich erholen, sich treffen.`,
`Ich wasche mich.|I wash myself.|أغسل نفسي.
Du musst dich beeilen.|You have to hurry.|عليك أن تسرع.
Er fühlt sich nicht gut.|He does not feel well.|لا يشعر بخير.
Wir freuen uns auf den Urlaub.|We are looking forward to the holiday.|نتطلع إلى العطلة.
Ich interessiere mich für Medizin.|I am interested in medicine.|أهتم بالطب.
Sie erholt sich zu Hause.|She is recovering at home.|تتعافى في البيت.
Setzen Sie sich bitte.|Please sit down.|تفضّل بالجلوس.
Ich muss mich anmelden.|I have to register.|عليّ أن أسجّل.
Wir treffen uns um acht.|We meet at eight.|نتقابل في الثامنة.
Ich wasche mir die Hände.|I wash my hands.|أغسل يديّ.|Dative: mir, because "die Hände" is the object.|جر: mir لأن die Hände هي المفعول.
Er zieht sich die Jacke an.|He puts on his jacket.|يرتدي جاكيته.
Ich habe mich erkältet.|I have caught a cold.|أصبت بالزكام.
Beeil dich, der Bus kommt!|Hurry, the bus is coming!|أسرع، الحافلة قادمة!
Ich freue mich sehr.|I am very glad.|أنا سعيد جدًا.
Sie interessiert sich für Technik.|She is interested in technology.|تهتم بالتقنية.
Wir müssen uns ausruhen.|We have to rest.|علينا أن نستريح.`,
{noteAr:`الفعل الانعكاسي يعود على الفاعل: Ich wasche mich. وضمير الانعكاس: mich وdich وsich وuns وeuch وsich.
وبعض الأفعال تحتاج ضمير الجر: sich etwas ansehen، وsich die Hände waschen. وحينها يكون الضمير mir وdir وsich وuns وeuch وsich.
ومن الأفعال الشائعة: sich freuen وsich interessieren für وsich anmelden وsich beeilen وsich fühlen وsich setzen وsich erholen وsich treffen.`}),
P('a2-pastsein','A2','core','war, hatte, es gab',
`sein and haben use their own past forms, war and hatte, in speech too. "Es gab" means "there was" or "there were".
These three carry most of the everyday past that is not in the perfect tense.`,
`Ich war gestern krank.|I was ill yesterday.|كنت مريضًا أمس.
Wir waren im Krankenhaus.|We were in the hospital.|كنّا في المستشفى.
Er hatte Fieber.|He had a fever.|كانت عنده حرارة.
Ich hatte keine Zeit.|I had no time.|لم يكن لدي وقت.
Es gab ein Problem.|There was a problem.|كانت هناك مشكلة.
Es gab keinen Termin.|There was no appointment.|لم يكن هناك موعد.
Wie war das Wetter?|How was the weather?|كيف كان الطقس؟
Das Essen war gut.|The food was good.|كان الطعام جيدًا.
Die Schmerzen waren stark.|The pain was severe.|كان الألم شديدًا.
Ich hatte Angst.|I was afraid.|كنت خائفًا.
Wir hatten viel Arbeit.|We had a lot of work.|كان لدينا عمل كثير.
Sie war sehr müde.|She was very tired.|كانت متعبة جدًا.
Es war sehr kalt.|It was very cold.|كان الجو باردًا جدًا.
Wann war der Termin?|When was the appointment?|متى كان الموعد؟
Wo waren Sie gestern?|Where were you yesterday?|أين كنت أمس؟
Es gab viele Patienten.|There were many patients.|كان هناك مرضى كثيرون.`,
{noteAr:`sein وhaben لهما صيغ ماضٍ خاصة تُستخدم في الكلام أيضًا: war وhatte. وEs gab تعني «كان هناك».
وهذه الثلاثة تحمل معظم الماضي اليومي الذي لا يُقال بالزمن التام.`}),
P('a2-paperwork','A2','core','Appointments, forms and official letters',
`Everyday German bureaucracy: registering, signing, certificates, the insurance card, postponing an appointment.
Useful: sich anmelden (register), unterschreiben (sign), ausfüllen (fill in), verschieben (postpone), die Unterlagen (documents).`,
`Ich möchte mich anmelden.|I would like to register.|أريد أن أسجّل.
Bitte unterschreiben Sie hier.|Please sign here.|وقّع هنا من فضلك.
Ich brauche eine Bescheinigung.|I need a certificate.|أحتاج إلى شهادة.
Haben Sie Ihren Ausweis dabei?|Do you have your ID with you?|هل معك هويتك؟
Ich bin bei der Krankenkasse versichert.|I am insured with the health insurance fund.|أنا مؤمَّن لدى صندوق التأمين الصحي.
Ich muss meine Wohnung anmelden.|I have to register my flat.|عليّ أن أسجّل سكني.
Der Termin ist am Montag um neun.|The appointment is on Monday at nine.|الموعد يوم الاثنين في التاسعة.
Kann ich den Termin verschieben?|Can I postpone the appointment?|هل يمكنني تأجيل الموعد؟
Ich brauche einen neuen Termin.|I need a new appointment.|أحتاج موعدًا جديدًا.
Bitte schicken Sie mir die Unterlagen.|Please send me the documents.|أرسل لي المستندات من فضلك.
Ich habe das Formular ausgefüllt.|I have filled in the form.|ملأت الاستمارة.
Wo muss ich unterschreiben?|Where do I have to sign?|أين يجب أن أوقّع؟
Die Praxis ist heute geschlossen.|The practice is closed today.|العيادة مغلقة اليوم.
Ich habe eine Frage zu dem Brief.|I have a question about the letter.|لدي سؤال عن الرسالة.`,
{noteAr:`البيروقراطية اليومية في ألمانيا: التسجيل والتوقيع والشهادات وبطاقة التأمين وتأجيل المواعيد.
وأفعال مفيدة: sich anmelden يسجّل، وunterschreiben يوقّع، وausfüllen يملأ، وverschieben يؤجّل، وdie Unterlagen المستندات.`})
];
const A2C=[
P('a2-work','A2','core','At work: meetings, emails and deadlines',
`Office words and the phrases you need in the first weeks at a German employer. "die Frist" is a deadline, "erledigen" means to get a task done, "die Besprechung" is a meeting (also "das Meeting" in IT).`,
`die Abteilung|the department|القسم
die IT-Abteilung|the IT department|قسم تقنية المعلومات
der Kollege|the colleague (male)|الزميل
die Kollegin|the colleague (female)|الزميلة
die Besprechung|the meeting|الاجتماع
der Bericht|the report|التقرير
die Aufgabe|the task|المهمة
die Frist|the deadline|الموعد النهائي
Ich arbeite in der IT-Abteilung.|I work in the IT department.|أعمل في قسم تقنية المعلومات.
Die Besprechung ist um zehn Uhr.|The meeting is at ten o'clock.|الاجتماع في العاشرة.
Ich schicke Ihnen die E-Mail heute.|I will send you the email today.|سأرسل لك البريد اليوم.
Kannst du mir den Bericht bis Freitag schicken?|Can you send me the report by Friday?|هل يمكنك إرسال التقرير إليّ بحلول الجمعة؟
Ich habe viel zu tun.|I have a lot to do.|لدي الكثير لأفعله.
Der Kollege ist krank.|The colleague is ill.|الزميل مريض.
Ich mache heute Homeoffice.|I am working from home today.|أعمل من المنزل اليوم.
Wir haben eine Videokonferenz.|We have a video conference.|لدينا مؤتمر بالفيديو.
Bitte antworten Sie auf meine E-Mail.|Please reply to my email.|أجب على بريدي من فضلك.
Die Frist ist am Montag.|The deadline is on Monday.|الموعد النهائي يوم الاثنين.
Ich habe die Aufgabe erledigt.|I have completed the task.|أنجزت المهمة.`,
{noteAr:`كلمات المكتب والعبارات التي تحتاجها في أول أسابيع العمل عند جهة ألمانية. die Frist هي الموعد النهائي، وerledigen تعني ينجز المهمة، وdie Besprechung هي الاجتماع (وتُقال أيضًا das Meeting في مجال التقنية).`}),
P('a2-travel','A2','core','Restaurant, hotel and travel',
`Ordering, paying, booking a room and the words you need when a train is late. "Die Rechnung, bitte" is the standard way to ask for the bill.`,
`die Speisekarte|the menu|قائمة الطعام
Ich möchte bestellen.|I would like to order.|أريد أن أطلب.
Ich nehme das Tagesgericht.|I will take the dish of the day.|سآخذ طبق اليوم.
Die Rechnung, bitte.|The bill, please.|الحساب من فضلك.
Die Rechnung stimmt nicht.|The bill is not right.|الحساب غير صحيح.
Ich bin Vegetarier.|I am a vegetarian.|أنا نباتي.
Haben Sie noch ein Zimmer frei?|Do you have a room available?|هل لديكم غرفة متاحة؟
Ein Zimmer für zwei Nächte, bitte.|A room for two nights, please.|غرفة لليلتين من فضلك.
Wann ist das Frühstück?|When is breakfast?|متى الفطور؟
Ich möchte auschecken.|I would like to check out.|أريد تسجيل الخروج.
Ich habe meinen Schlüssel verloren.|I have lost my key.|أضعت مفتاحي.
Können Sie mir ein Taxi rufen?|Can you call me a taxi?|هل يمكنك استدعاء سيارة أجرة لي؟
Der Zug hat Verspätung.|The train is delayed.|القطار متأخر.
Gibt es hier in der Nähe ein Restaurant?|Is there a restaurant nearby?|هل هناك مطعم قريب من هنا؟
Ich reise morgen ab.|I am leaving tomorrow.|سأسافر غدًا.`,
{noteAr:`الطلب والدفع وحجز غرفة والكلمات التي تحتاجها عندما يتأخر القطار. وDie Rechnung, bitte هي الطريقة المعتادة لطلب الحساب.`}),
P('a2-clinical','A2','health','Clinical reporting: Aufnahme, Befund, Arztbrief',
`The words that appear in a German clinical report, and the sentences used to write one. Reports are written in the passive and in a formal register: "Die Anamnese wird erhoben."
Useful: erheben (take, of a history), dokumentieren (document), anpassen (adjust), verlegen (transfer), eintragen (enter into the record).`,
`die Anamnese|the medical history|التاريخ المرضي
die Aufnahmeuntersuchung|the admission examination|فحص القبول
der Aufnahmebefund|the findings at admission|نتائج الفحص عند القبول
die Diagnose|the diagnosis|التشخيص
die Therapie|the treatment|العلاج
der Verlauf|the course of the illness|مسار المرض
die Vitalwerte|the vital signs|العلامات الحيوية
die Blutentnahme|the blood draw|سحب الدم
der Arztbrief|the discharge letter, the doctor's letter|تقرير الطبيب
die Verlegung|the transfer to another ward|النقل إلى قسم آخر
Die Anamnese wird bei der Aufnahme erhoben.|The medical history is taken at admission.|يُؤخذ التاريخ المرضي عند القبول.
Der Aufnahmebefund wird dokumentiert.|The findings at admission are documented.|تُوثَّق نتائج الفحص عند القبول.
Die Diagnose steht noch nicht fest.|The diagnosis is not yet confirmed.|التشخيص لم يتحدد بعد.
Die Therapie wird angepasst.|The treatment is adjusted.|يُعدَّل العلاج.
Der Verlauf ist unauffällig.|The course is unremarkable.|مسار المرض طبيعي.
Die Vitalwerte werden alle vier Stunden gemessen.|The vital signs are measured every four hours.|تُقاس العلامات الحيوية كل أربع ساعات.
Die Blutentnahme erfolgt am Morgen.|The blood sample is taken in the morning.|يُسحب الدم في الصباح.
Der Arztbrief wird am Entlassungstag geschrieben.|The discharge letter is written on the day of discharge.|يُكتب تقرير الطبيب يوم الخروج.
Die Verlegung wurde dokumentiert.|The transfer was documented.|وُثّق النقل.
Bitte tragen Sie den Befund in die Akte ein.|Please enter the findings in the record.|أدخل النتائج في الملف من فضلك.`,
{noteAr:`الكلمات التي تظهر في التقرير السريري الألماني، والجمل التي تُكتب بها التقارير. تُكتب التقارير بالمبني للمجهول وبأسلوب رسمي: Die Anamnese wird erhoben.
وأفعال مفيدة: erheben يؤخذ (للتاريخ المرضي)، وdokumentieren يوثّق، وanpassen يعدّل، وverlegen ينقل، وeintragen يُدخل في السجل.`})
];
const B1U=[
P('b1-email','B1','core','Work emails in German',
`German business email has fixed frames. Open with "Sehr geehrte Frau ..." or "Sehr geehrter Herr ...", close with "Mit freundlichen Grüßen". Use Sie throughout.
Useful frames: "Ich melde mich bei Ihnen" (I will get back to you), "Für Rückfragen stehe ich Ihnen gern zur Verfügung" (I am happy to answer questions), "Bitte geben Sie mir kurz Bescheid" (please let me know).`,
`Sehr geehrte Frau Schmidt,|Dear Ms Schmidt,|عزيزتي السيدة شميت،
Sehr geehrter Herr Müller,|Dear Mr Müller,|عزيزي السيد مولر،
Mit freundlichen Grüßen|Kind regards|مع أطيب التحيات
Vielen Dank für Ihre Nachricht.|Thank you for your message.|شكرًا على رسالتك.
Vielen Dank im Voraus.|Thank you in advance.|شكرًا مقدمًا.
Ich melde mich nächste Woche bei Ihnen.|I will get back to you next week.|سأتواصل معك الأسبوع القادم.
Könnten Sie mir bitte die Unterlagen zusenden?|Could you please send me the documents?|هل يمكنك إرسال المستندات إليّ من فضلك؟
Leider kann ich am Termin nicht teilnehmen.|Unfortunately I cannot attend the appointment.|للأسف لا أستطيع حضور الموعد.
Ich schlage einen neuen Termin vor.|I suggest a new appointment.|أقترح موعدًا جديدًا.
Bitte bestätigen Sie den Termin kurz.|Please confirm the appointment briefly.|من فضلك أكّد الموعد باختصار.
Ich habe Ihre E-Mail erhalten.|I have received your email.|تلقيت بريدك.
Anbei finden Sie den Bericht.|Attached you will find the report.|تجد التقرير مرفقًا.
Für Rückfragen stehe ich Ihnen gern zur Verfügung.|I am happy to answer any questions.|يسعدني الإجابة عن أي استفسار.
Ich entschuldige mich für die Verspätung.|I apologise for the delay.|أعتذر عن التأخير.
Wir freuen uns auf Ihre Antwort.|We look forward to your reply.|نتطلع إلى ردك.
Bitte geben Sie mir kurz Bescheid.|Please let me know briefly.|أخبرني باختصار من فضلك.
Ich bin ab Montag wieder im Büro.|I am back in the office from Monday.|سأعود إلى المكتب من الاثنين.`,
{noteAr:`البريد الإلكتروني في العمل له صيغ ثابتة. نبدأ بـ Sehr geehrte Frau ... أو Sehr geehrter Herr ... وننهي بـ Mit freundlichen Grüßen، ونستخدم Sie دائمًا.
وصيغ مفيدة: Ich melde mich bei Ihnen (سأتواصل معك)، وFür Rückfragen stehe ich Ihnen gern zur Verfügung (يسعدني الإجابة عن أي استفسار)، وBitte geben Sie mir kurz Bescheid (أخبرني باختصار).`}),
P('b1-interview','B1','core','The job interview',
`What you say about yourself in a German interview: your degree, your experience, your strengths, and the questions you ask back.
Useful: der Abschluss (degree), die Erfahrung (experience), die Stärke (strength), die Kenntnisse (knowledge), sich bewerben (to apply), das Gespräch (the interview, the conversation).`,
`Ich habe einen Abschluss in Informatik.|I have a degree in computer science.|لدي شهادة في علوم الحاسوب.
Ich arbeite seit drei Jahren als Softwareentwickler.|I have been working as a software developer for three years.|أعمل مطور برمجيات منذ ثلاث سنوات.
Meine Stärken sind Genauigkeit und Geduld.|My strengths are accuracy and patience.|من نقاط قوتي الدقة والصبر.
Ich interessiere mich für Krankenhausinformationssysteme.|I am interested in hospital information systems.|أهتم بأنظمة معلومات المستشفيات.
Warum möchten Sie bei uns arbeiten?|Why would you like to work with us?|لماذا تريد العمل عندنا؟
Ich möchte meine Kenntnisse erweitern.|I would like to broaden my knowledge.|أريد توسيع معرفتي.
Ich kann gut im Team arbeiten.|I work well in a team.|أستطيع العمل جيدًا ضمن فريق.
Ich lerne schnell neue Systeme.|I learn new systems quickly.|أتعلم الأنظمة الجديدة بسرعة.
Ich habe Erfahrung mit Datenbanken.|I have experience with databases.|لدي خبرة في قواعد البيانات.
Wann können Sie anfangen?|When can you start?|متى يمكنك البدء؟
Ich kann ab dem ersten Oktober anfangen.|I can start from the first of October.|أستطيع البدء من الأول من أكتوبر.
Ich habe noch Fragen zum Vertrag.|I still have questions about the contract.|لدي أسئلة عن العقد.
Wie sind die Arbeitszeiten?|What are the working hours?|ما هي ساعات العمل؟
Besteht die Möglichkeit, im Homeoffice zu arbeiten?|Is there the possibility of working from home?|هل هناك إمكانية للعمل من المنزل؟
Ich bin flexibel und belastbar.|I am flexible and can work under pressure.|أنا مرن وأتحمل ضغط العمل.
Vielen Dank für das Gespräch.|Thank you for the interview.|شكرًا على المقابلة.`,
{noteAr:`ما تقوله عن نفسك في مقابلة عمل ألمانية: شهادتك وخبرتك ونقاط قوتك، والأسئلة التي تسألها أنت.
وكلمات مفيدة: der Abschluss الشهادة، وdie Erfahrung الخبرة، وdie Stärke نقطة القوة، وdie Kenntnisse المعرفة، وsich bewerben يتقدم بطلب، وdas Gespräch المقابلة أو الحديث.`}),
P('b1-support','B1','health','Health IT support: Störungen and Anwender',
`The daily language of application support in a hospital: a fault is a Störung, the user is der Anwender, access is der Zugriff, and maintenance is die Wartung.
Reporting a fault: "Das System ist ausgefallen" (the system has failed), "Der Fehler tritt nur morgens auf" (the error only occurs in the morning).`,
`die Anwendungsbetreuung|application support|دعم التطبيقات
der Anwender|the user|المستخدم
die Störung|the fault, the outage|العطل
die Störungsmeldung|the incident report|بلاغ العطل
Ich bearbeite die Störungsmeldungen.|I process the incident reports.|أعالج بلاغات الأعطال.
Das System ist ausgefallen.|The system has failed.|تعطّل النظام.
Wir müssen das Problem schnell lösen.|We have to solve the problem quickly.|علينا حل المشكلة بسرعة.
Die Anwender brauchen eine Schulung.|The users need training.|المستخدمون يحتاجون إلى تدريب.
Die Daten werden jede Nacht übertragen.|The data are transferred every night.|تُنقل البيانات كل ليلة.
Der Zugriff wird protokolliert.|Access is logged.|يُسجَّل الوصول.
Bitte prüfen Sie die Berechtigungen.|Please check the permissions.|تحقق من الصلاحيات من فضلك.
Die Software wird nächste Woche aktualisiert.|The software is updated next week.|يُحدَّث البرنامج الأسبوع القادم.
Ich habe den Fehler gefunden.|I have found the error.|وجدت الخطأ.
Der Fehler tritt nur morgens auf.|The error only occurs in the morning.|الخطأ يظهر في الصباح فقط.
Die Ärzte können den Befund nicht sehen.|The doctors cannot see the report.|الأطباء لا يستطيعون رؤية النتيجة.
Ich leite die Meldung an die Technik weiter.|I forward the report to the technical team.|أحوّل البلاغ إلى الفريق التقني.
Der Server läuft wieder.|The server is running again.|الخادم يعمل مرة أخرى.
Die Wartung ist für Samstag geplant.|The maintenance is planned for Saturday.|الصيانة مقررة يوم السبت.`,
{noteAr:`لغة دعم التطبيقات اليومية في المستشفى: العطل هو Störung، والمستخدم der Anwender، والوصول der Zugriff، والصيانة die Wartung.
وللإبلاغ عن عطل: Das System ist ausgefallen (تعطّل النظام)، وDer Fehler tritt nur morgens auf (الخطأ يظهر في الصباح فقط).`})
];
const B1V=[
P('b1-passivepast','B1','core','The passive in the past',
`Past passive: wurde (from werden) in second place, participle at the end. "Das System wurde installiert."
Perfect passive: sein + participle + worden. "Das System ist installiert worden." Note "worden", not "geworden", in the passive.
Plural: wurden. "Die Daten wurden gespeichert."`,
`Das System wurde letzte Woche installiert.|The system was installed last week.|ثُبّت النظام الأسبوع الماضي.
Der Patient wurde gestern operiert.|The patient was operated on yesterday.|أُجريت للمريض عملية أمس.
Die Daten wurden gespeichert.|The data were stored.|حُفظت البيانات.
Das Problem wurde schnell gelöst.|The problem was solved quickly.|حُلّت المشكلة بسرعة.
Die Software ist aktualisiert worden.|The software has been updated.|تم تحديث البرنامج.|Perfect passive uses "worden".|التام في المبني للمجهول يستخدم worden.
Die Akte ist geschlossen worden.|The record has been closed.|تم إغلاق الملف.
Wann wurde das Krankenhaus gebaut?|When was the hospital built?|متى بُني المستشفى؟
Die Station wurde 1998 eröffnet.|The ward was opened in 1998.|افتُتح القسم في عام 1998.
Die Ergebnisse wurden dokumentiert.|The results were documented.|وُثّقت النتائج.
Der Fehler wurde behoben.|The error was fixed.|أُصلح الخطأ.
Die Anwender wurden informiert.|The users were informed.|أُبلغ المستخدمون.
Das Formular wurde nicht ausgefüllt.|The form was not filled in.|لم تُملأ الاستمارة.
Das Projekt wurde verschoben.|The project was postponed.|أُجّل المشروع.
Die Schulung ist abgesagt worden.|The training has been cancelled.|أُلغي التدريب.
Die Geräte werden jedes Jahr geprüft.|The devices are checked every year.|تُفحص الأجهزة كل عام.|Present passive for contrast.|مبني للمجهول في المضارع للمقارنة.`,
{noteAr:`المبني للمجهول في الماضي: wurde (من werden) في المكان الثاني واسم المفعول في الآخر. Das System wurde installiert.
وفي الزمن التام: sein ثم اسم المفعول ثم worden. Das System ist installiert worden. ولاحظ worden وليس geworden في المبني للمجهول.
والجمع wurden: Die Daten wurden gespeichert.`}),
P('b1-relative','B1','core','Relative clauses: der, die, das',
`A relative clause describes a noun. The relative pronoun takes the gender and number of that noun, and its case from its job in the relative clause.
The verb goes to the end: "Der Arzt, der mich untersucht hat, ist freundlich."
With a preposition the preposition comes first: "die Firma, bei der ich arbeite".`,
`Der Arzt, der mich untersucht hat, ist sehr freundlich.|The doctor who examined me is very friendly.|الطبيب الذي فحصني لطيف جدًا.
Die Kollegin, die das Projekt leitet, ist heute nicht da.|The colleague who leads the project is not here today.|الزميلة التي تقود المشروع ليست هنا اليوم.
Das System, das wir benutzen, ist alt.|The system that we use is old.|النظام الذي نستخدمه قديم.
Die Patienten, die heute kommen, warten im Wartezimmer.|The patients who are coming today are waiting in the waiting room.|المرضى الذين سيأتون اليوم ينتظرون في غرفة الانتظار.
Das ist der Kollege, mit dem ich arbeite.|That is the colleague I work with.|هذا هو الزميل الذي أعمل معه.|Preposition first, dative pronoun.|حرف الجر أولًا، والضمير في حالة الجر.
Die Firma, bei der ich arbeite, ist in Berlin.|The company I work for is in Berlin.|الشركة التي أعمل بها في برلين.
Der Bericht, den ich geschickt habe, ist fertig.|The report I sent is finished.|التقرير الذي أرسلته جاهز.|Accusative: den.|نصب: den.
Das Zimmer, in dem der Patient liegt, ist ruhig.|The room in which the patient lies is quiet.|الغرفة التي يرقد فيها المريض هادئة.
Ich kenne den Mann, der dort steht.|I know the man who is standing there.|أعرف الرجل الواقف هناك.
Das ist die Ärztin, deren Termin ich habe.|That is the doctor whose appointment I have.|هذه هي الطبيبة التي لديّ موعد عندها.|"deren" = whose, feminine.|deren تعني «التي لها».
Die Software, die wir nutzen, ist veraltet.|The software that we use is outdated.|البرنامج الذي نستخدمه قديم.
Der Patient, dem ich geholfen habe, ist gegangen.|The patient I helped has left.|المريض الذي ساعدته ذهب.|Dative: dem.|جر: dem.`,
{noteAr:`الجملة الوصلية تصف اسمًا. وضمير الوصل يأخذ جنس ذلك الاسم وعدده، وحالته الإعرابية من وظيفته في الجملة الوصلية.
والفعل يذهب إلى آخر الجملة: Der Arzt, der mich untersucht hat, ist freundlich.
ومع حرف جر يأتي حرف الجر أولًا: die Firma, bei der ich arbeite.`}),
P('b1-calls','B1','core','Complaints and work calls',
`Phrases for a work call about a problem: reporting it, asking to be connected, asking for written confirmation, and staying polite while being firm.
"Bleiben Sie bitte in der Leitung" means please hold the line. "Ich gebe das weiter" means I will pass it on.`,
`Ich rufe wegen der Störung an.|I am calling about the fault.|أتصل بخصوص العطل.
Können Sie mich bitte mit der Technik verbinden?|Could you connect me to the technical team, please?|هل يمكنك تحويلي إلى الفريق التقني من فضلك؟
Ich habe eine Beschwerde.|I have a complaint.|لدي شكوى.
Das Problem besteht seit gestern.|The problem has existed since yesterday.|المشكلة قائمة منذ أمس.
Ich habe das schon zweimal gemeldet.|I have already reported this twice.|أبلغت عن هذا مرتين بالفعل.
Wir kümmern uns darum.|We will take care of it.|سنتولى الأمر.
Ich gebe das weiter.|I will pass it on.|سأحوّل الأمر.
Können Sie mir das schriftlich bestätigen?|Can you confirm that in writing?|هل يمكنك تأكيد ذلك كتابيًا؟
Ich rufe später noch einmal an.|I will call again later.|سأتصل مرة أخرى لاحقًا.
Es tut mir leid, das war unser Fehler.|I am sorry, that was our mistake.|أعتذر، كان هذا خطأنا.
Bleiben Sie bitte in der Leitung.|Please hold the line.|ابقَ على الخط من فضلك.
Wann können Sie das erledigen?|When can you get that done?|متى يمكنك إنجاز ذلك؟
Vielen Dank für Ihre Hilfe.|Thank you for your help.|شكرًا على مساعدتك.`,
{noteAr:`عبارات لمكالمة عمل بخصوص مشكلة: الإبلاغ عنها، وطلب التحويل، وطلب تأكيد كتابي، والبقاء مؤدبًا مع الحزم.
وBleiben Sie bitte in der Leitung تعني «ابقَ على الخط». وIch gebe das weiter تعني «سأحوّل الأمر».`})
];
const B1W=[
P('b1-letters','B1','health','Clinical correspondence: the Arztbrief',
`The phrases a German discharge letter and doctor-to-doctor letter actually use. Reports are impersonal and in the passive, and they often start with the reason for admission.
"Der Patient stellte sich vor" means the patient presented. "Die Behandlung wurde gut vertragen" means the treatment was well tolerated. "Mit kollegialen Grüßen" closes a letter from one doctor to another.`,
`der Aufnahmegrund|the reason for admission|سبب القبول
die Nebendiagnosen|the secondary diagnoses|التشخيصات الثانوية
die Medikation|the medication|الأدوية
Der Patient stellte sich am dritten Mai in unserer Notaufnahme vor.|The patient presented at our emergency department on the third of May.|حضر المريض إلى قسم الطوارئ عندنا في الثالث من مايو.
Die Aufnahme erfolgte bei Verdacht auf eine Lungenentzündung.|Admission was due to suspected pneumonia.|تم القبول بسبب الاشتباه في التهاب رئوي.
Die Behandlung wurde gut vertragen.|The treatment was well tolerated.|تحمّل المريض العلاج جيدًا.
Der Patient ist beschwerdefrei.|The patient is free of symptoms.|المريض خالٍ من الأعراض.
Die Medikation wurde angepasst.|The medication was adjusted.|عُدّلت الأدوية.
Wir empfehlen eine Kontrolle in vier Wochen.|We recommend a follow-up in four weeks.|نوصي بمراجعة بعد أربعة أسابيع.
Der Patient wurde in die häusliche Umgebung entlassen.|The patient was discharged home.|خُرّج المريض إلى منزله.
Bei Beschwerden soll der Patient die Praxis kontaktieren.|If symptoms occur the patient should contact the practice.|إذا ظهرت أعراض فعلى المريض التواصل مع العيادة.
Der Befund wird nachgereicht.|The findings will follow.|ستُرسل النتيجة لاحقًا.
die Wiedervorstellung|the follow-up visit|المراجعة
Die Wiedervorstellung ist in zwei Wochen geplant.|The follow-up visit is planned in two weeks.|المراجعة مقررة بعد أسبوعين.
Mit kollegialen Grüßen|with collegial greetings (doctor to doctor)|مع تحياتي المهنية.`,
{noteAr:`العبارات التي يستخدمها تقرير الخروج الألماني والخطاب بين الأطباء فعليًا. التقارير غير شخصية وتُكتب بالمبني للمجهول، وتبدأ غالبًا بسبب القبول.
وDer Patient stellte sich vor تعني «حضر المريض». وDie Behandlung wurde gut vertragen تعني «تحمّل المريض العلاج جيدًا». وMit kollegialen Grüßen تُنهي الخطاب من طبيب إلى طبيب.`}),
P('b1-meetings','B1','core','Meetings and project language',
`Running and joining a meeting in German: the agenda, the minutes, a decision, feedback, coordination, and saying the project is late without drama.
Useful: die Tagesordnung (agenda), das Protokoll (minutes), der Beschluss (decision), die Rückmeldung (feedback), abstimmen (to coordinate), im Verzug sein (to be behind schedule).`,
`die Tagesordnung|the agenda|جدول الأعمال
das Protokoll|the minutes|محضر الاجتماع
der Beschluss|the decision|القرار
die Rückmeldung|the feedback|الرد أو الملاحظات
Ich schicke Ihnen vorab die Tagesordnung.|I will send you the agenda in advance.|سأرسل لكم جدول الأعمال مسبقًا.
Wer schreibt das Protokoll?|Who is writing the minutes?|من يكتب المحضر؟
Wir müssen das im Team abstimmen.|We have to coordinate that in the team.|علينا التنسيق في الفريق.
Ich brauche Ihre Rückmeldung bis Donnerstag.|I need your feedback by Thursday.|أحتاج ردكم بحلول الخميس.
Das Projekt liegt im Zeitplan.|The project is on schedule.|المشروع في الموعد المحدد.
Wir sind im Verzug.|We are behind schedule.|نحن متأخرون عن الجدول.
Die Ressourcen sind knapp.|Resources are tight.|الموارد محدودة.
Können wir das Thema auf die nächste Besprechung verschieben?|Can we move that topic to the next meeting?|هل يمكننا تأجيل الموضوع إلى الاجتماع القادم؟
Ich fasse die Ergebnisse zusammen.|I will summarise the results.|سألخّص النتائج.
Das Protokoll schicke ich heute Abend herum.|I will send the minutes round this evening.|سأرسل المحضر مساء اليوم.
Der nächste Schritt ist die Schulung der Anwender.|The next step is training the users.|الخطوة القادمة تدريب المستخدمين.`,
{noteAr:`إدارة الاجتماع والمشاركة فيه بالألمانية: جدول الأعمال والمحضر والقرار والملاحظات والتنسيق، وقول إن المشروع متأخر دون مبالغة.
وكلمات مفيدة: die Tagesordnung جدول الأعمال، وdas Protokoll المحضر، وder Beschluss القرار، وdie Rückmeldung الرد، وabstimmen ينسّق، وim Verzug sein متأخر عن الجدول.`}),
P('b1-followup','B1','core','Email follow-ups and handovers',
`Following up politely, giving the current status, and handing over while you are away. German follow-ups stay formal and soften with "leider" and "freundlich".
"Wie besprochen" means as discussed. "Meine Vertretung ist ..." names your stand-in.`,
`Ich komme auf Ihre E-Mail vom Montag zurück.|I am coming back to your email from Monday.|أعود إلى بريدكم من يوم الاثنين.
Leider habe ich noch keine Antwort erhalten.|Unfortunately I have not received an answer yet.|للأسف لم أتلقَّ ردًا بعد.
Ich möchte freundlich an den Termin erinnern.|I would like to remind you of the appointment politely.|أود التذكير بالموعد بلطف.
Könnten Sie mir den aktuellen Stand mitteilen?|Could you let me know the current status?|هل يمكنكم إبلاغي بالوضع الحالي؟
Ich habe die Unterlagen noch einmal geprüft.|I have checked the documents once more.|راجعت المستندات مرة أخرى.
Wie besprochen schicke ich Ihnen die Zusammenfassung.|As discussed I am sending you the summary.|كما اتفقنا أرسل لكم الملخص.
Ich bin nächste Woche nicht erreichbar.|I am not reachable next week.|لن أكون متاحًا الأسبوع القادم.
Meine Vertretung ist Frau Weber.|My stand-in is Ms Weber.|من ينوب عني هي السيدة فيبر.
Bitte leiten Sie die Anfrage an die zuständige Abteilung weiter.|Please forward the request to the responsible department.|حوّلوا الطلب إلى القسم المختص من فضلكم.
Vielen Dank für die schnelle Rückmeldung.|Thank you for the quick reply.|شكرًا على الرد السريع.
Ich melde mich, sobald ich mehr weiß.|I will get back to you as soon as I know more.|سأتواصل معكم حين أعرف أكثر.
Falls Sie Fragen haben, rufen Sie mich gern an.|If you have questions, feel free to call me.|إن كانت لديكم أسئلة فاتصلوا بي.
Anbei die aktualisierte Version.|Attached is the updated version.|مرفق النسخة المحدّثة.`,
{noteAr:`المتابعة بأدب، وإبلاغ الوضع الحالي، وتسليم العمل أثناء غيابك. تبقى المتابعة الألمانية رسمية وتُلطَّف بكلمات مثل leider (للأسف) وfreundlich (بلطف).
وWie besprochen تعني «كما اتفقنا». وMeine Vertretung ist ... تحدّد من ينوب عنك.`}),
P('b1-healthit2','B1','health','Health IT at work: requirements, tests, go-live',
`The words of a hospital IT project: the system landscape, the interface to another system, the test environment, approval, production, downtime and backup.
"The Anbindung" is the connection or integration. "Der Produktivbetrieb" is live operation. "Die Freigabe" is the approval that lets a change go live.`,
`die Systemlandschaft|the system landscape|منظومة الأنظمة
die Anbindung|the connection, the integration|الربط أو التكامل
die Testumgebung|the test environment|بيئة الاختبار
die Freigabe|the approval, the release|الاعتماد
der Produktivbetrieb|live operation|التشغيل الفعلي
die Ausfallzeit|the downtime|مدة التوقف
die Datensicherung|the data backup|النسخ الاحتياطي
die Anforderung|the requirement|المتطلب
Das neue Modul wird in der Testumgebung geprüft.|The new module is tested in the test environment.|تُفحص الوحدة الجديدة في بيئة الاختبار.
Nach der Freigabe geht es in den Produktivbetrieb.|After approval it goes into live operation.|بعد الاعتماد ينتقل إلى التشغيل الفعلي.
Die Anbindung an das Labor muss geprüft werden.|The connection to the laboratory must be checked.|يجب فحص الربط بالمختبر.
Die Ausfallzeit betrug zwei Stunden.|The downtime was two hours.|بلغت مدة التوقف ساعتين.
Die Datensicherung läuft jede Nacht.|The backup runs every night.|يعمل النسخ الاحتياطي كل ليلة.
Die Anforderungen sind noch nicht vollständig.|The requirements are not yet complete.|المتطلبات ليست مكتملة بعد.
Wir müssen die Änderung dokumentieren.|We have to document the change.|علينا توثيق التغيير.
Das Ticket ist noch offen.|The ticket is still open.|التذكرة ما زالت مفتوحة.`,
{noteAr:`كلمات مشروع تقنية المعلومات في المستشفى: منظومة الأنظمة، والربط بنظام آخر، وبيئة الاختبار، والاعتماد، والتشغيل الفعلي، ومدة التوقف، والنسخ الاحتياطي.
وDie Anbindung هي الربط أو التكامل. وDer Produktivbetrieb هو التشغيل الفعلي. وDie Freigabe هي الاعتماد الذي يسمح للتغيير بالانتقال إلى التشغيل.`})
];
const B2U=[
P('b2-konjunktiv','B2','core','Konjunktiv II: would, could, if only',
`Konjunktiv II makes a request polite and a situation hypothetical. Forms: hätte, wäre, könnte, müsste, dürfte, würde + infinitive.
"Wenn ich Zeit hätte, würde ich mehr üben." (If I had time, I would practise more.) "An Ihrer Stelle würde ich ..." (If I were you, I would ...).
For politeness the short forms are normal in speech: Könnten Sie ...? Wäre es möglich ...? Ich hätte eine Frage.`,
`Wenn ich Zeit hätte, würde ich mehr lernen.|If I had time, I would study more.|لو كان لدي وقت لتعلمت أكثر.
Ich hätte gern einen Termin.|I would like an appointment.|أريد موعدًا من فضلك.
Könnten Sie mir bitte helfen?|Could you help me, please?|هل يمكنك مساعدتي من فضلك؟
Wäre es möglich, den Termin zu verschieben?|Would it be possible to postpone the appointment?|هل سيكون ممكنًا تأجيل الموعد؟
Ich würde vorschlagen, dass wir das später besprechen.|I would suggest that we discuss that later.|أقترح أن نناقش ذلك لاحقًا.
An Ihrer Stelle würde ich zum Arzt gehen.|If I were you I would go to the doctor.|لو كنت مكانك لذهبت إلى الطبيب.
Es wäre besser, wenn wir früher anfangen würden.|It would be better if we started earlier.|سيكون أفضل لو بدأنا أبكر.
Ich müsste die Unterlagen noch prüfen.|I would still have to check the documents.|سأحتاج إلى مراجعة المستندات.
Dürfte ich Sie etwas fragen?|Might I ask you something?|هل يُسمح لي بأن أسألك شيئًا؟
Ich hätte eine Frage.|I have a question (polite).|لدي سؤال.
Wenn das System stabil wäre, gäbe es weniger Störungen.|If the system were stable, there would be fewer faults.|لو كان النظام مستقرًا لكانت الأعطال أقل.
Wir sollten das im Team besprechen.|We should discuss that in the team.|علينا مناقشة ذلك في الفريق.
Könnten Sie das bitte wiederholen?|Could you repeat that, please?|هل يمكنك إعادة ذلك من فضلك؟
Ich würde lieber telefonieren.|I would prefer to talk on the phone.|أفضّل التحدث هاتفيًا.`,
{th:1,tbl:[['','haben','sein','können','müssen'],['ich','hätte','wäre','könnte','müsste'],['du','hättest','wärst','könntest','müsstest'],['er/sie/es','hätte','wäre','könnte','müsste'],['wir','hätten','wären','könnten','müssten'],['ihr','hättet','wärt','könntet','müsstet'],['sie/Sie','hätten','wären','könnten','müssten']],noteAr:`صيغة Konjunktiv II تجعل الطلب مؤدبًا والموقف افتراضيًا. وصيغها: hätte وwäre وkönnte وmüsste وdürfte وwürde مع المصدر.
Wenn ich Zeit hätte, würde ich mehr üben (لو كان لدي وقت لتدربت أكثر). وAn Ihrer Stelle würde ich ... (لو كنت مكانك لفعلت ...).
وللتأدب تُستخدم الصيغ القصيرة عادة في الكلام: Könnten Sie ...؟ وWäre es möglich ...؟ وIch hätte eine Frage.`}),
P('b2-opinion','B2','core','Opinion and argument',
`Putting a view across and disagreeing without heat. Frames: meiner Meinung nach, aus meiner Sicht, ich bin der Ansicht, dass; einerseits ... andererseits; zwar ... aber; es kommt darauf an.
Disagreeing politely: "Da muss ich Ihnen widersprechen" or the softer "Das sehe ich etwas anders".`,
`Meiner Meinung nach ist das sinnvoll.|In my opinion that makes sense.|في رأيي هذا منطقي.
Ich bin der Ansicht, dass wir mehr Zeit brauchen.|I am of the view that we need more time.|أرى أننا نحتاج وقتًا أكثر.
Einerseits ist es teuer, andererseits spart es Zeit.|On the one hand it is expensive, on the other it saves time.|من ناحية هو غالٍ، ومن ناحية أخرى يوفر الوقت.
Ich stimme Ihnen zu.|I agree with you.|أتفق معك.
Da muss ich Ihnen widersprechen.|There I have to disagree with you.|هنا يجب أن أعترض عليك.
Das sehe ich etwas anders.|I see that a little differently.|أرى ذلك بشكل مختلف قليلًا.
Es kommt darauf an, wie viel Zeit wir haben.|It depends on how much time we have.|يعتمد على الوقت المتاح لدينا.
Aus meiner Sicht ist das Risiko zu hoch.|From my point of view the risk is too high.|من وجهة نظري المخاطرة عالية جدًا.
Ein wichtiger Punkt ist der Datenschutz.|An important point is data protection.|نقطة مهمة هي حماية البيانات.
Deshalb schlage ich vor, dass wir einen Test machen.|Therefore I suggest that we run a test.|لذلك أقترح أن نجري اختبارًا.
Trotzdem sollten wir das prüfen.|Nevertheless we should check that.|مع ذلك يجب أن نتحقق من ذلك.
Zwar ist die Lösung schnell, aber sie ist nicht sicher.|The solution is fast, but it is not secure.|الحل سريع لكنه غير آمن.
Zusammenfassend lässt sich sagen, dass das Projekt gut läuft.|In summary it can be said that the project is going well.|خلاصة القول إن المشروع يسير جيدًا.
Ich bin mir nicht sicher, ob das stimmt.|I am not sure whether that is right.|لست متأكدًا من صحة ذلك.`,
{noteAr:`كيف تعرض رأيك وتختلف مع غيرك دون حدة. صيغ مفيدة: meiner Meinung nach وaus meiner Sicht وich bin der Ansicht, dass، وeinerseits ... andererseits، وzwar ... aber، وes kommt darauf an.
وللاعتراض بأدب: Da muss ich Ihnen widersprechen، أو الأكثر لطفًا منها Das sehe ich etwas anders.`}),
P('b2-presentation','B2','core','Reports and presentations',
`Structuring a short presentation in German and describing figures. Useful: die Folie (slide), die Grafik (chart), um ... Prozent steigen/sinken, im Vergleich zu, der Trend, der Ausblick (outlook).
Open with what you will cover, close with a summary and an invitation for questions.`,
`Ich möchte Ihnen heute das Projekt vorstellen.|I would like to present the project to you today.|أود أن أقدّم لكم المشروع اليوم.
Zuerst erkläre ich das Ziel, danach die Ergebnisse.|First I will explain the goal, then the results.|أولًا أشرح الهدف، ثم النتائج.
Die Folie zeigt die wichtigsten Zahlen.|The slide shows the key figures.|تعرض الشريحة أهم الأرقام.
Die Zahl der Störungen ist um zwanzig Prozent gesunken.|The number of faults has fallen by twenty percent.|انخفض عدد الأعطال بنسبة عشرين في المئة.
Im Vergleich zum Vorjahr hat sich die Ausfallzeit halbiert.|Compared with last year the downtime has halved.|مقارنة بالعام الماضي انخفضت مدة التوقف إلى النصف.
Wie Sie sehen, ist der Trend positiv.|As you can see, the trend is positive.|كما ترون، الاتجاه إيجابي.
Das Ergebnis ist besser als erwartet.|The result is better than expected.|النتيجة أفضل من المتوقع.
Anschließend zeige ich den Zeitplan.|After that I will show the schedule.|بعد ذلك أعرض الجدول الزمني.
Zum Schluss fasse ich die wichtigsten Punkte zusammen.|Finally I will summarise the key points.|في الختام ألخّص أهم النقاط.
Haben Sie bis hierhin Fragen?|Do you have questions so far?|هل لديكم أسئلة حتى الآن؟
Vielen Dank für Ihre Aufmerksamkeit.|Thank you for your attention.|شكرًا على انتباهكم.
Gibt es noch Anmerkungen?|Are there any comments?|هل هناك ملاحظات أخرى؟`,
{noteAr:`كيف تبني عرضًا قصيرًا بالألمانية وتصف الأرقام. كلمات مفيدة: die Folie الشريحة، وdie Grafik الرسم البياني، وum ... Prozent steigen/sinken يزيد أو ينقص بنسبة، وim Vergleich zu بالمقارنة مع، وder Trend الاتجاه، وder Ausblick التوقعات.
وابدأ بما ستتناوله، واختم بملخص ودعوة للأسئلة.`}),
P('b2-healthit','B2','health','The health-IT interview at B2',
`Answering at length in a German health-IT interview: your experience, how you gather requirements, how you handle interfaces and data protection, and how you deal with resistance from clinical departments.
Useful verbs: erheben (gather), koordinieren, priorisieren, begleiten (support a process), überzeugen (convince).`,
`Ich habe drei Jahre Erfahrung in der Anwendungsbetreuung im Krankenhaus.|I have three years of experience in application support in a hospital.|لدي ثلاث سنوات خبرة في دعم التطبيقات في مستشفى.
Ich habe Anforderungen mit den Fachabteilungen erhoben.|I gathered requirements together with the clinical departments.|جمعت المتطلبات مع الأقسام الطبية.
Ich koordiniere die Schnittstellen zwischen Labor und Krankenhausinformationssystem.|I coordinate the interfaces between the laboratory and the hospital information system.|أنسّق الواجهات بين المختبر ونظام معلومات المستشفى.
Datenschutz und Berechtigungskonzepte sind mir vertraut.|I am familiar with data protection and permission concepts.|حماية البيانات وأنظمة الصلاحيات مألوفة لي.
In meinem letzten Projekt habe ich die Testphase geleitet.|In my last project I led the testing phase.|في مشروعي الأخير قدت مرحلة الاختبار.
Ich arbeite eng mit Ärzten und Pflegekräften zusammen.|I work closely with doctors and nursing staff.|أعمل بشكل وثيق مع الأطباء وفريق التمريض.
Bei Störungen im Produktivbetrieb priorisiere ich nach Auswirkung.|During live faults I prioritise by impact.|عند الأعطال في التشغيل الفعلي أرتب الأولويات حسب التأثير.
Ich würde zuerst die Anforderungen klären und dann die Lösung planen.|I would first clarify the requirements and then plan the solution.|سأوضح المتطلبات أولًا ثم أخطط الحل.
Wie gehen Sie mit Widerstand in den Fachabteilungen um?|How do you deal with resistance in the clinical departments?|كيف تتعامل مع المقاومة في الأقسام الطبية؟
Ich höre zu, erkläre den Nutzen und biete eine Schulung an.|I listen, explain the benefit and offer training.|أستمع وأشرح الفائدة وأعرض تدريبًا.
Ich lege Wert auf saubere Dokumentation.|I value clean documentation.|أُولي أهمية للتوثيق الجيد.
Ich bin es gewohnt, unter Zeitdruck zu arbeiten.|I am used to working under pressure.|أنا معتاد على العمل تحت ضغط الوقت.`,
{noteAr:`كيف تجيب بإسهاب في مقابلة عمل ألمانية في مجال تقنية الصحة: خبرتك، وكيف تجمع المتطلبات، وكيف تتعامل مع الواجهات وحماية البيانات، وكيف تتعامل مع مقاومة الأقسام الطبية.
وأفعال مفيدة: erheben يجمع، وkoordinieren ينسّق، وpriorisieren يرتب الأولويات، وbegleiten يرافق، وüberzeugen يقنع.`}),
P('b2-formal','B2','core','Formal written German',
`The register of official letters and notices: nominal style, fixed formulas, and the passive. "Wir bitten um ..." instead of "Bitte ...", "Die Unterlagen liegen uns vor" instead of "Wir haben die Unterlagen".
These formulas are worth recognising even if you write more simply yourself: that is how German offices and insurers write to you.`,
`Bezug nehmend auf Ihr Schreiben vom dritten Mai teilen wir Ihnen Folgendes mit.|With reference to your letter of the third of May we inform you of the following.|بالرجوع إلى خطابكم بتاريخ الثالث من مايو نبلغكم بما يلي.
Hiermit bestätigen wir, dass der Termin verschoben wurde.|We hereby confirm that the appointment has been postponed.|نؤكد بموجب هذا أن الموعد قد أُجّل.
Wir bitten um eine kurze Rückmeldung.|We ask for a short reply.|نرجو ردًا قصيرًا.
Die Unterlagen liegen uns vor.|We have received the documents.|وصلتنا المستندات.
Zum besseren Verständnis finden Sie anbei eine Übersicht.|For a better understanding you will find an overview attached.|للفهم الأفضل تجدون مرفقًا نظرة عامة.
Wir weisen darauf hin, dass die Frist am Freitag endet.|We point out that the deadline ends on Friday.|نشير إلى أن الموعد النهائي ينتهي يوم الجمعة.
Ich darf Sie daran erinnern, dass die Zahlung noch offen ist.|May I remind you that the payment is still outstanding.|اسمح لي أن أذكّرك بأن الدفعة ما زالت مستحقة.
Aus organisatorischen Gründen muss der Termin verschoben werden.|For organisational reasons the appointment must be postponed.|لأسباب تنظيمية يجب تأجيل الموعد.
Für Ihr Verständnis danken wir Ihnen.|We thank you for your understanding.|نشكركم على تفهمكم.
Es ist uns nicht möglich, den Termin zu halten.|It is not possible for us to keep the appointment.|لا يمكننا الالتزام بالموعد.
Selbstverständlich stehen wir Ihnen zur Verfügung.|Of course we are at your disposal.|بالطبع نضع أنفسنا في خدمتكم.
Wir bitten um Entschuldigung für die Unannehmlichkeiten.|We apologise for the inconvenience.|نعتذر عن الإزعاج.
Die Angelegenheit wurde geprüft.|The matter has been reviewed.|تمت مراجعة الأمر.
Wir werden uns zeitnah bei Ihnen melden.|We will get back to you promptly.|سنتواصل معكم قريبًا.
Mit besten Grüßen|Best regards|مع أطيب التحيات`,
{noteAr:`أسلوب الخطابات والإشعارات الرسمية: أسلوب اسمي وصيغ ثابتة ومبني للمجهول. Wir bitten um ... بدل Bitte ...، وDie Unterlagen liegen uns vor بدل Wir haben die Unterlagen.
وهذه الصيغ تستحق أن تُعرف حتى لو كتبت بأسلوب أبسط، لأنها الطريقة التي تكتب بها المكاتب وشركات التأمين إليك.`})
];
const B2V=[
P('b1-interview2','B1','core','The interview in depth: your record',
`Telling your record, answering why this employer, naming a weakness honestly, and the practical questions a German employer asks about notice period and start date.
"Meine Kündigungsfrist beträgt einen Monat" is the standard sentence about notice. "Zum nächstmöglichen Zeitpunkt" means at the earliest possible date and appears in almost every German job advert.`,
`Ich arbeite derzeit als Softwareentwickler in Kairo.|I currently work as a software developer in Cairo.|أعمل حاليًا مطور برمجيات في القاهرة.
Ich habe meinen Abschluss in Ägypten gemacht.|I did my degree in Egypt.|حصلت على شهادتي في مصر.
Ich bringe drei Jahre Berufserfahrung mit.|I bring three years of professional experience.|لدي ثلاث سنوات خبرة مهنية.
Warum möchten Sie nach Deutschland kommen?|Why do you want to come to Germany?|لماذا تريد القدوم إلى ألمانيا؟
Ich möchte in einem gut organisierten Gesundheitssystem arbeiten.|I would like to work in a well-organised health system.|أريد العمل في نظام صحي منظم جيدًا.
Was sind Ihre Schwächen?|What are your weaknesses?|ما هي نقاط ضعفك؟
Wenn viele Aufgaben gleichzeitig kommen, verliere ich manchmal den Überblick; deshalb arbeite ich mit Listen.|When many tasks come at once I sometimes lose the overview, so I work with lists.|عندما تتزاحم المهام أفقد التركيز أحيانًا، لذلك أعمل بالقوائم.
Meine Kündigungsfrist beträgt einen Monat.|My notice period is one month.|مدة الإخطار في عقدي شهر واحد.
Ich kann zum nächstmöglichen Zeitpunkt anfangen.|I can start at the earliest possible date.|أستطيع البدء في أقرب وقت ممكن.
Wie läuft die Einarbeitung bei Ihnen?|How does induction work with you?|كيف يسير التدريب الأولي عندكم؟
Gibt es eine Probezeit?|Is there a probation period?|هل هناك فترة تجريبية؟
Welche Aufgaben hätte ich in den ersten drei Monaten?|What tasks would I have in the first three months?|ما المهام التي ستكون لي في الأشهر الثلاثة الأولى؟
Wann kann ich mit einer Rückmeldung rechnen?|When can I expect a reply?|متى أتوقع الرد؟
Ich habe noch Fragen zur Einarbeitung.|I still have questions about the induction.|لدي أسئلة عن التدريب الأولي.
Vielen Dank, dass Sie sich Zeit genommen haben.|Thank you for taking the time.|شكرًا لأنك خصصت وقتًا.`,
{noteAr:`كيف تحكي سيرتك وتجيب عن «لماذا هذه الشركة» وتذكر نقطة ضعف بصدق، وعن الأسئلة العملية التي يسألها صاحب العمل الألماني عن مدة الإخطار وموعد البدء.
وMeine Kündigungsfrist beträgt einen Monat هي الجملة المعتادة عن مدة الإخطار. وZum nächstmöglichen Zeitpunkt تعني «في أقرب وقت ممكن» وتظهر في كل إعلان وظيفة ألماني تقريبًا.`}),
P('b1-email2','B1','core','The work email, in depth: applying and confirming',
`The emails of a job application: applying, attaching documents, confirming an interview, asking for the contract documents, and accepting the position with a start date.
Useful: sich bewerben um (apply for), die Bewerbungsunterlagen (application documents), der Lebenslauf (CV), das Anschreiben (cover letter), die Zusage (acceptance).`,
`Ich bewerbe mich um die Stelle als Softwareentwickler.|I am applying for the position as software developer.|أتقدم لوظيفة مطور برمجيات.
Anbei finden Sie meinen Lebenslauf und meine Zeugnisse.|Attached you will find my CV and my certificates.|تجد مرفقًا سيرتي الذاتية وشهاداتي.
Ich stehe Ihnen für ein Gespräch gern zur Verfügung.|I am available for an interview.|أنا متاح للمقابلة.
Vielen Dank für die Einladung zum Vorstellungsgespräch.|Thank you for the invitation to the interview.|شكرًا على دعوتي إلى المقابلة.
Ich bestätige den Termin am Dienstag um vierzehn Uhr.|I confirm the appointment on Tuesday at two in the afternoon.|أؤكد الموعد يوم الثلاثاء في الثانية بعد الظهر.
Leider muss ich den Termin verschieben; wäre Donnerstag möglich?|Unfortunately I have to postpone the appointment; would Thursday be possible?|للأسف يجب أن أؤجل الموعد؛ هل يوم الخميس ممكن؟
Könnten Sie mir die Unterlagen für den Vertrag zusenden?|Could you send me the documents for the contract?|هل يمكنكم إرسال مستندات العقد إليّ؟
Ich habe die Unterlagen erhalten und geprüft.|I have received and checked the documents.|تلقيت المستندات وراجعتها.
Ich freue mich, die Stelle anzunehmen.|I am glad to accept the position.|يسعدني قبول الوظيفة.
Ich kann am ersten November anfangen.|I can start on the first of November.|أستطيع البدء في الأول من نوفمبر.
Bitte teilen Sie mir mit, ob das so passt.|Please let me know whether that works for you.|أخبروني من فضلكم إن كان ذلك مناسبًا.
Ich habe noch eine Frage zur Probezeit.|I have another question about the probation period.|لدي سؤال آخر عن الفترة التجريبية.`,
{noteAr:`رسائل التقديم على وظيفة: التقديم وإرفاق المستندات وتأكيد المقابلة وطلب مستندات العقد وقبول الوظيفة مع تاريخ البدء.
وكلمات مفيدة: sich bewerben um يتقدم إلى، وdie Bewerbungsunterlagen مستندات التقديم، وder Lebenslauf السيرة الذاتية، وdas Anschreiben خطاب التقديم، وdie Zusage القبول.`}),
P('b2-interview3','B2','core','The interview at B2: salary, visa and relocation',
`The questions a German employer really asks a candidate from abroad: salary expectation, notice period, residence status, recognition of the degree, and relocation. Answer with the number and the frame, then leave room to negotiate.
Key terms: das Bruttogehalt (gross salary), die Aufenthaltserlaubnis (residence permit), die Blaue Karte EU (EU Blue Card), die Anerkennung (recognition of a foreign qualification), die Ausländerbehörde (foreigners office).`,
`Meine Gehaltsvorstellung liegt bei etwa fünfundfünfzigtausend Euro brutto im Jahr.|My salary expectation is around fifty-five thousand euros gross a year.|توقعي للراتب نحو خمسة وخمسين ألف يورو إجماليًا في السنة.
Ich bin offen für ein Gespräch über das Gesamtpaket.|I am open to a conversation about the overall package.|أنا منفتح على حديث عن الحزمة الكاملة.
Für die Einreise benötige ich eine Aufenthaltserlaubnis.|For entry I need a residence permit.|للدخول أحتاج إلى تصريح إقامة.
Ich habe die Anerkennung meines Abschlusses beantragt.|I have applied for recognition of my degree.|تقدمت بطلب معادلة شهادتي.
Die Blaue Karte EU kommt für mich in Frage.|The EU Blue Card is an option for me.|البطاقة الزرقاء الأوروبية خيار مناسب لي.
Ich kann die Zeugnisse und den Lebenslauf vorlegen.|I can present the certificates and the CV.|أستطيع تقديم الشهادات والسيرة الذاتية.
Welche Unterlagen benötigen Sie für den Vertrag?|Which documents do you need for the contract?|ما المستندات التي تحتاجونها للعقد؟
Ich bin bereit, für die Stelle umzuziehen.|I am willing to relocate for the position.|أنا مستعد للانتقال من أجل الوظيفة.
Wie unterstützt das Unternehmen bei der Wohnungssuche?|How does the company support the flat search?|كيف تدعم الشركة البحث عن سكن؟
Ich möchte den Vertrag vor der Unterschrift prüfen lassen.|I would like the contract reviewed before signing.|أريد مراجعة العقد قبل التوقيع.
Ich habe eine Lücke von sechs Monaten, in der ich Deutsch gelernt habe.|I have a six-month gap in which I learned German.|لدي فجوة ستة أشهر تعلمت فيها الألمانية.
In meiner letzten Rolle habe ich ein Projekt mit zwanzig Beteiligten geleitet.|In my last role I led a project with twenty participants.|في وظيفتي الأخيرة قدت مشروعًا بمشاركة عشرين شخصًا.
Ich würde mich über eine Zusage sehr freuen.|I would be very glad about an acceptance.|سأكون سعيدًا جدًا بالقبول.`,
{noteAr:`الأسئلة التي يسألها صاحب العمل الألماني فعلًا لمرشح من خارج ألمانيا: توقع الراتب، ومدة الإخطار، ووضع الإقامة، ومعادلة الشهادة، والانتقال. أجب بالرقم وبالإطار، واترك مجالًا للتفاوض.
وكلمات أساسية: das Bruttogehalt الراتب الإجمالي، وdie Aufenthaltserlaubnis تصريح الإقامة، وdie Blaue Karte EU البطاقة الزرقاء الأوروبية، وdie Anerkennung معادلة الشهادة، وdie Ausländerbehörde مكتب شؤون الأجانب.`}),
P('b2-email3','B2','core','The work email at B2: formal register',
`Correspondence with a German employer after the interview: confirming, asking for the contract, explaining a start date, requesting a confirmation for the registration office, and negotiating a detail without sounding difficult.
Useful: der Vertragsentwurf (draft contract), die Bestätigung des Arbeitsverhältnisses (confirmation of employment), die Anmeldung (registration), die Rücksprache (consultation).`,
`Sehr geehrte Frau Weber, vielen Dank für Ihre Nachricht und die Einladung.|Dear Ms Weber, thank you for your message and the invitation.|عزيزتي السيدة فيبر، شكرًا على رسالتكم والدعوة.
Bezug nehmend auf unser Gespräch bestätige ich meine Bereitschaft, die Stelle anzutreten.|With reference to our conversation I confirm my willingness to take up the position.|بالرجوع إلى حديثنا أؤكد استعدادي لتولي الوظيفة.
Ich wäre Ihnen dankbar, wenn Sie mir den Vertragsentwurf zusenden könnten.|I would be grateful if you could send me the draft contract.|سأكون ممتنًا لو أرسلتم لي مسودة العقد.
Für die Anmeldung benötige ich eine Bestätigung des Arbeitsverhältnisses.|For the registration I need a confirmation of employment.|للتسجيل أحتاج إلى تأكيد علاقة العمل.
Ich habe die Wohnung gefunden und melde mich nächste Woche an.|I have found the flat and will register next week.|وجدت الشقة وسأسجل الأسبوع القادم.
Ich möchte meine Gehaltsvorstellung noch einmal begründen.|I would like to explain my salary expectation once more.|أود أن أوضح توقع الراتب مرة أخرى.
Nach Rücksprache mit meiner Familie kann ich am ersten Dezember beginnen.|After consulting my family I can start on the first of December.|بعد التشاور مع عائلتي أستطيع البدء في الأول من ديسمبر.
Für die Unterstützung bei der Anerkennung bin ich Ihnen sehr dankbar.|I am very grateful for the support with the recognition.|أنا ممتن جدًا لدعمكم في المعادلة.
Sollten noch Unterlagen fehlen, sagen Sie mir bitte Bescheid.|Should any documents be missing, please let me know.|إن كانت هناك مستندات ناقصة فأخبروني من فضلكم.
Ich freue mich auf die Zusammenarbeit.|I look forward to working together.|أتطلع إلى العمل معكم.
Ich melde mich, sobald ich den Vertrag unterschrieben habe.|I will get in touch as soon as I have signed the contract.|سأتواصل معكم فور توقيع العقد.
Freundliche Grüße|Kind regards|تحياتي`,
{noteAr:`المراسلة مع صاحب عمل ألماني بعد المقابلة: التأكيد، وطلب العقد، وتوضيح تاريخ البدء، وطلب تأكيد لمكتب التسجيل، والتفاوض في تفصيل دون أن تبدو صعبًا.
وكلمات مفيدة: der Vertragsentwurf مسودة العقد، وdie Bestätigung des Arbeitsverhältnisses تأكيد علاقة العمل، وdie Anmeldung التسجيل، وdie Rücksprache التشاور.`})
];
const B1X=[
P('b1-bureaucracy','B1','core','Moving to Germany: the practical paperwork',
`The paperwork of actually moving: registering your address, the residence permit, the work permit, the tax ID, health insurance, the bank account and the tenancy agreement.
Useful: sich anmelden (register your address), die Anmeldebestätigung (registration confirmation), die Ausländerbehörde (foreigners office), die Bearbeitung (processing).`,
`die Anmeldung|the registration of your address|تسجيل العنوان
Ich muss mich innerhalb von zwei Wochen anmelden.|I have to register within two weeks.|عليّ أن أسجّل خلال أسبوعين.
die Anmeldebestätigung|the registration confirmation|تأكيد التسجيل
der Aufenthaltstitel|the residence permit|تصريح الإقامة
Ich habe einen Termin bei der Ausländerbehörde.|I have an appointment at the foreigners office.|لدي موعد في مكتب شؤون الأجانب.
die Arbeitserlaubnis|the work permit|تصريح العمل
Für diese Stelle brauche ich eine Arbeitserlaubnis.|For this position I need a work permit.|لهذه الوظيفة أحتاج إلى تصريح عمل.
die Steuer-ID|the tax identification number|الرقم الضريبي
Die Steuer-ID bekomme ich per Post.|I will receive the tax ID by post.|سيصلني الرقم الضريبي بالبريد.
die Krankenversicherung|the health insurance|التأمين الصحي
Ich bin gesetzlich krankenversichert.|I am in the statutory health insurance.|أنا مؤمَّن صحيًا في التأمين الحكومي.
das Bankkonto|the bank account|الحساب البنكي
Ich möchte ein Bankkonto eröffnen.|I would like to open a bank account.|أريد فتح حساب بنكي.
der Mietvertrag|the tenancy agreement|عقد الإيجار
Ich habe den Mietvertrag unterschrieben.|I have signed the tenancy agreement.|وقّعت عقد الإيجار.
Bitte bringen Sie Ihren Pass und die Anmeldebestätigung mit.|Please bring your passport and the registration confirmation.|أحضر جواز سفرك وتأكيد التسجيل من فضلك.
Wie lange dauert die Bearbeitung?|How long does processing take?|كم تستغرق المعالجة؟
Ich brauche eine Bescheinigung für meinen Arbeitgeber.|I need a certificate for my employer.|أحتاج إلى شهادة لصاحب العمل.`,
{noteAr:`أوراق الانتقال الفعلي إلى ألمانيا: تسجيل العنوان، وتصريح الإقامة، وتصريح العمل، والرقم الضريبي، والتأمين الصحي، والحساب البنكي، وعقد الإيجار.
وأفعال مفيدة: sich anmelden يسجّل عنوانه، وdie Anmeldebestätigung تأكيد التسجيل، وdie Ausländerbehörde مكتب شؤون الأجانب، وdie Bearbeitung المعالجة.`}),
P('b1-housing','B1','core','Flat, bank and internet contracts',
`Renting and setting up home: the flat search, rent, deposit, utility costs, and the electricity, internet and mobile contracts you sign in the first weeks.
Useful: die Miete (rent), die Warmmiete (rent including utilities), die Kaution (deposit), die Nebenkosten (utility costs), kündigen (to cancel), die Laufzeit (the contract term).`,
`die Wohnungssuche|the flat search|البحث عن سكن
die Miete|the rent|الإيجار
die Warmmiete|the rent including utilities|الإيجار شامل المرافق
die Kaution|the deposit|التأمين (وديعة الإيجار)
die Nebenkosten|the utility costs|تكاليف المرافق
Die Wohnung hat zwei Zimmer und eine Küche.|The flat has two rooms and a kitchen.|الشقة فيها غرفتان ومطبخ.
Die Kaution beträgt drei Monatsmieten.|The deposit is three months' rent.|التأمين يعادل ثلاثة أشهر إيجار.
Ist die Wohnung möbliert?|Is the flat furnished?|هل الشقة مفروشة؟
Ich suche eine Wohnung in der Nähe der Klinik.|I am looking for a flat near the hospital.|أبحث عن شقة قريبة من المستشفى.
der Stromvertrag|the electricity contract|عقد الكهرباء
der Internetanschluss|the internet connection|خط الإنترنت
Ich möchte einen Internetanschluss bestellen.|I would like to order an internet connection.|أريد طلب خط إنترنت.
der Handyvertrag|the mobile phone contract|عقد الهاتف المحمول
Mein Vertrag hat eine Laufzeit von zwei Jahren.|My contract has a term of two years.|عقدي مدته سنتان.
Ich möchte meinen Vertrag kündigen.|I would like to cancel my contract.|أريد إلغاء عقدي.
Kann ich die Rechnung per E-Mail bekommen?|Can I get the bill by email?|هل يمكنني الحصول على الفاتورة بالبريد الإلكتروني؟`,
{noteAr:`الإيجار وتأسيس البيت: البحث عن شقة، والإيجار، والتأمين، وتكاليف المرافق، وعقود الكهرباء والإنترنت والهاتف التي توقّعها في الأسابيع الأولى.
وكلمات مفيدة: die Miete الإيجار، وdie Warmmiete الإيجار شامل المرافق، وdie Kaution التأمين، وdie Nebenkosten تكاليف المرافق، وkündigen يلغي، وdie Laufzeit مدة العقد.`})
];
const REST=[]
const ALL=[...S0U,...FU,...A1U,...A1V,...A1W,...A2U,...A2H,...A2B,...A2C,...B1U,...B1V,...B1W,...B2U,...B2V,...B1X,...REST];
const UNITS=ALL.filter(u=>u.items.every(i=>i[3]));const PENDING=ALL.filter(u=>!u.items.every(i=>i[3]));
