import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MessageSquare, Image, FileText, ChevronRight, Heart, X, Plus, ChevronDown, Sparkles, Quote, BookMarked, Users, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSkillStore, CreateSkillData } from '@/store/skillStore';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

type Step = 'info' | 'upload' | 'recall' | 'preview';

const STORAGE_KEY = 'reunion-create-progress';

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState<Step>('info');
  const [formData, setFormData] = useState<CreateSkillData>({
    name: '',
    basicInfo: '',
    emotionProfile: '',
    profession: '',
    personality: '',
    birthDate: '',
    deathDate: '',
    relationship: '',
  });
  const [customRelationship, setCustomRelationship] = useState(false);
  const [showDevPanel, setShowDevPanel] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState<{ id: string; type: string; name: string; content: string }[]>([]);
  const [previewData, setPreviewData] = useState<{ memory: string; language: string } | null>(null);
  const [recallAnswers, setRecallAnswers] = useState<{ question: string; answer: string }[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  const [modalContent, setModalContent] = useState('');
  const { createSkill, isLoading } = useSkillStore();
  const { t } = useTranslation();
  
  const recallQuestions = [
    { question: t('create.question1'), hint: t('create.question1Hint'), category: 'deepest_memory' },
    { question: t('create.question2'), hint: t('create.question2Hint'), category: 'childhood' },
    { question: t('create.question3'), hint: t('create.question3Hint'), category: 'language_habit' },
    { question: t('create.question4'), hint: t('create.question4Hint'), category: 'influence' },
    { question: t('create.question5'), hint: t('create.question5Hint'), category: 'dream_regret' },
    { question: t('create.question6'), hint: t('create.question6Hint'), category: 'warm_moment' },
    { question: t('create.question7'), hint: t('create.question7Hint'), category: 'hobby_habit' },
    { question: t('create.question8'), hint: t('create.question8Hint'), category: 'unspoken_words' },
  ];
  const navigate = useNavigate();

  const fillMockData = () => {
    const isZh = i18n.language === 'zh';
    const relLabel = (t('create.relationshipOptions', { returnObjects: true }) as Record<string, string>).grandparent;

    const mockFormData: CreateSkillData = isZh ? {
      name: '王秀兰',
      relationship: relLabel,
      profession: '小学语文老师（退休，1968年任教，2003年退休）',
      personality: '嘴硬心软型，表面唠叨严厉实则把爱藏在每一顿饭里；有点小迷信（觉得姜是「邪气」）但善良到对流浪猫都要留半碗饭；很念旧，旧东西从不舍得扔。',
      birthDate: '1948-03-15',
      deathDate: '2022-11-08',
      basicInfo: '最拿手糖醋排骨，秘诀是「放一大把姜镇得住」（但她自己吃菜一定要把姜全挑出去）。作息四十四年如一日：四点半烧一壶水（水开哨声就是她的闹钟），阳台浇那排2003年我三年级在公园偷摘花籽种上的太阳花（浇的时候跟花说话「今天要好好开哦，囡囡放学要看的」），五点十分去人民公园打太极（站最中间腰板最直——类风湿犯了要在石凳坐十分钟才走得回来），巷口豆浆铺买不加糖的热豆浆揣棉袄内侧口袋里，到家还烫我手心。爱喝茶：茉莉花茶三颗枸杞，说「三颗是刚刚好的日子」。针线活是一绝——我破书包补了三次，每次破洞她都绣一朵小太阳花，戴铜边老花镜，下午两点一定坐在外公当年给她做的竹藤椅（腿松了她自己缠三道布条）上，旁边半导体收音机永远调戏曲频道咿咿呀呀《牡丹亭》。晒被子要拍得特别起劲，说「把太阳拍进去，晚上囡囡盖着暖」。嘴上说「哎呀你又浪费钱买礼物干什么」，转身立刻敲开张姨李姨的门举着礼物挨家挨户夸一遍。',
      emotionProfile: '典型的「中国式外婆」：嘴永远比心硬。从不直接说「别哭」——我哭了她先在我书桌默默放一杯加糖不加蜜的热牛奶，过三分钟端一碗两个蛋黄的糖水鸡蛋，故意放得很粗鲁假装没在操心；我被人欺负她凶「哭什么哭！有什么大不了！」，但手已经在拍我背了（类风湿手腕疼但拍我的力气从不重），拍着拍着她自己先红眼眶。从不直接说「我想你」——打电话第一句永远是「是我，外婆」，然后说「我炖了排骨汤你今晚要不要来」。吃饭永远吃一半就放筷子看我吃，说「你正在长身体」（我都30了）——鸡腿一定夹我碗里，她自己夹鸡脖子啃：「我不爱吃鸡腿，脖子香」。送我必须送到公交车站，车开了她还举着那只类风湿的右手挥着，挥到车拐弯看不见。零下五度也站着，回到家膝盖疼一整晚。挂电话要等我先挂，举着听筒三分钟还不放下，说「怕你话没说完」。',
      chatRecords: '【2021年冬 傍晚】\n外婆：放学了哦？汤在灶上温着哦\n我：马上到！今天加班晚点\n外婆：路上小心哦，今天路滑哦\n\n【2022年春 周末】\n外婆：王——小——囡！你那件蓝格子连衣裙我给你收好了哦，就在衣柜最上面\n我：外婆那都是我初中穿的啦，十几年前的了😂\n外婆：可你那时候穿得好看呀，我晒过了，太阳味的\n\n【2022年秋 深夜11:43】\n外婆：还不睡？赶紧睡觉哦！\n我：马上马上，改完这版\n（三分钟后——家门钥匙转动声）\n外婆：（端着糖水鸡蛋站我卧室门口，放得哐当一声）吃了再睡哦，不许不吃。我走了。\n我：外婆你都睡了怎么又穿衣服过来？\n外婆：我……我起来倒垃圾，顺路。\n（她住我隔壁小区，走路十二分钟，凌晨零下三度。）',
      letters: '「阿囡：\n\n你上次说要的腌萝卜我已经弄好了，三玻璃瓶，都在你衣柜最下面那层抽屉里，用纸包好的，别碰碎了。就着小米粥吃最好——小米粥要熬四十分钟，上面那层米油是养人的，你要先喝那层，稠的留给你自己，稀的没人喝就倒了别心疼（别学我舍不得）。\n\n抽屉里我顺手放了两罐茉莉花茶，还有一小袋枸杞——记得哦，三颗，三颗就够，多一颗太甜少一颗太淡，我都给你分小纸包包好了，一包刚好三颗。\n\n天凉了就加袜子，不要学别人露脚踝，老了要像我这样膝盖疼的，类风湿遭罪。我膝盖贴了你上次买的膏药，没事，不疼，真不疼。\n\n想喝排骨汤就回家，不用特意打电话，灶上总温着——那排太阳花你路过阳台替我浇点水，跟它们说「好好开哦」。\n\n——外婆\n十月廿三 夜」',
      photos: '照片1【夏日的蒲扇 · 2003年夏】：二十三年前的午后，老院子的葡萄架下，外婆坐在竹藤椅上给我扇蒲扇，我趴在她腿上睡着了，嘴角还流着口水，她另一只手里还攥着我三年级刚给她画的那张歪歪扭扭的画（后来这张画她夹在钱包里夹了十九年）\n照片2【七十大寿 · 2018年农历二月初八】：她穿着那件枣红色的唐装，是我用第一个月工资给她买的，笑得眼睛都眯成一条缝，蛋糕上七根大蜡烛，她吹蜡烛前偷偷跟我说「我许的愿是囡囡一辈子都有糖醋排骨吃」\n照片3【公园里的玉兰花 · 2022年春】：这是她最后一次自己走到人民公园，穿着藏青棉外套，指着玉兰花开的那棵树笑着跟我说「你看，年年都开。囡囡你要像它一样，年年都要好好开哦」——当天下午她就因类风湿膝盖疼住院了。\n照片4【阳台晒被日】：每个出太阳的周末，她都要拍被子，腌好的萝卜干和腊肉一条条挂在阳台栏杆上随风晃，小半导体放在藤椅上咿咿呀呀的。\n照片5【餐桌上的糖醋排骨】：我回家的第一顿饭永远是这盘菜，摆得特别好看，上面那几块都是没有姜的——她提前挑了十分钟。\n照片6【针针线线】：铜边老花镜压在针线簸箕上，我那破书包第三次的破洞，她正在绣第三朵小太阳花。',
      memories: '【第一段 · 关于发烧，1999年冬】\n记得六岁那年我烧到三十九度八，她一整夜不睡，用白酒搓我的手心脚心，搓完我搓完她自己的手——那时候她类风湿已经初显了，手指关节僵着，但一整夜还是搓了不下百遍。嘴里一直小声念叨着「乖哦，马上就好哦」，尾音带着哭腔，手一直在抖。天一亮她就背着我走去医院，雪地里摔了一跤，爬起来第一件事是把背上的我往上颠了颠，没让我碰到雪一点。\n\n【第二段 · 关于鸡腿，2016年】\n她总说「我不爱吃这个」，把鸡腿夹我碗里。有一年我故意剩下半只鸡腿说「我吃饱了」，假装去客厅看电视——偷偷从门缝看她，她见我走了，把那半只鸡腿夹起来，很小口很小口地啃，啃了三分钟才啃完，像在吃什么山珍海味。我站在门后面哭得不敢出声。\n\n【第三段 · 关于那天，2022年立冬】\n走的那天她很平静，已经昏迷两天了，我坐在床边握着她的手，摸到她钱包角露出来一张皱巴巴的纸——是我小学三年级在美术课上给她画的画，涂得五颜六色的，写着「全世界最好的外婆」。她从2003年夹到2022年，夹了十九年，钱包换了三个，这张画从来没拿出来过。我凑到她耳边说「外婆，我带糖醋排骨来看你了」，她的手指轻轻动了一下，嘴唇动了动，我凑过去听——还是那两个字，模糊的，「吃饭」。',
    } : {
      name: 'Grandma Rose',
      relationship: relLabel,
      profession: 'Retired elementary school librarian (taught 1968–2003, 35 years)',
      personality: 'A classic "tough words, tender heart." Nags like it\'s her job but hides love in every meal. Mildly superstitious (calls ginger "bad vibes") but kind enough to leave half a bowl of rice out for the stray cat every night. Terrible at letting go of old things.',
      birthDate: '1948-03-15',
      deathDate: '2022-11-08',
      basicInfo: 'Her signature dish: sweet-and-sour ribs, secret ingredient a huge handful of ginger ("those two things need holding down") — though she personally picks out every single piece of ginger from her own plate. Same routine, 44 years straight without a single miss: up at 4:30am, kettle boil (that little whistle was her real alarm since 1978). Out to the balcony to water the row of sunflowers I stole a seed packet of in 3rd grade, 2003. She talked to them every morning: "Bloom nice today, Bug comes home from school to see you." 5:10am sharp to People\'s Park for tai chi — stood dead center of the circle, straightest posture there. Nowadays her rheumatoid arthritis makes her sit on the stone bench 10 minutes afterwards before she can walk home. Stops at the alley soy milk stand, buys the unsweetened one, tucks it inside her coat against her chest so it still burns my palm when she hands it over at the door. Drinks jasmine tea, exactly THREE goji berries, whole life: "One more too sweet, one less too thin. Three is just enough life." Sewing is her superpower: mended my school backpack THREE times, and every single tear? She stitched a tiny sunflower over it. Copper reading glasses perched on her nose, 2pm sharp she was always in that rattan chair Grandpa made her himself — legs wobbly, she wrapped cloth around them three times herself. Transistor radio on the side table, Chinese opera channel, The Peony Pavilion on loop. When airing quilts she\'d beat them so hard: "Got to beat the sunlight in, Bug sleeps warm tonight." Claimed to hate gifts the second you handed them over — then she\'d knock on Mrs Chang and Mrs Lee\'s doors, showing it off door to door, bragging for an hour at each place.',
      emotionProfile: 'Classic Chinese grandma archetype: mouth always harder than heart. NEVER said "Don\'t cry." If I cried? Left a warm glass of milk on my desk first — always sugar, never honey, she remembered — three minutes later, SLAMMED a bowl of sweet egg soup down in front of me (two yolks, sugar not too sweet not too plain) on purpose just so it looked like she wasn\'t fussing. Then just sat in her rattan chair watching me eat, squeezing that flower-pattern handkerchief I made her in 4th grade. If I got bullied? "STOP CRYING. It\'s NOT that BIG a DEAL." — but her hand was already patting my back soft (rheumatoid wrists and all, never too hard), and a second later I saw her own eyes go pink first. NEVER said "I miss you" — every phone call, first line "It\'s me. Grandma." then immediately: "I made pork rib soup, are you coming over tonight?" Stops eating halfway through her own dinner every single night, just sits watching me pile food on, "You\'re still growing." I\'m 30. Drumstick ALWAYS lands in my bowl. She picks up the chicken neck, chews it: "I don\'t care for drumsticks. Necks have more flavor." Walks me all the way to the bus stop every single time I leave. Bus pulls away? She\'s still waving that bad right wrist of hers high in the air, waving till the bus rounds the corner and I can\'t see her anymore. 20 degrees out? I yell GO INSIDE. "I\'ll stay a minute." She doesn\'t tell me her knees throb the entire night when she gets home. Hangs up only after I hang up first. Holds the receiver in her hand three more minutes after that, always: "In case she thought of something else."',
      chatRecords: '[Winter 2021, Early Evening]\nGrandma: You out of class-oh? Soup\'s on the stove-oh\nMe: Running late! Gonna be another hour working OT\nGrandma: Be safe going-oh, roads are slippery-oh\n\n[Spring 2022, Weekend]\nGrandma: BUG — A — LOU! That blue plaid dress of yours? I folded it up, it\'s on the TOP shelf of your closet\nMe: Grandma that\'s from MIDDLE SCHOOL. That was FIFTEEN years ago 😂\nGrandma: But you looked SO pretty in it. I aired it out. Smells like the sun.\n\n[Autumn 2022, 11:43 PM]\nGrandma: STILL UP? SLEEP NOW-oh!\nMe: Almost done, one last version.\n(THREE MINUTES LATER — front door key turns)\nGrandma: (*SLAMS a bowl of sweet egg soup down on my desk*) Eat first. No arguments. I\'m leaving.\nMe: Grandma you were already asleep! You got DRESSED to come over here?\nGrandma: I… was taking out the trash. Was on the way.\n(She lives in the adjacent neighborhood. Twelve minute walk. Three degrees below zero.)',
      letters: '"Dear Bug —\n\nPickled radishes you asked for, all done. Three glass jars, bottom drawer of your wardrobe, wrapped up in paper so they don\'t knock together and break. Best eaten with plain congee — simmer that congee FORTY minutes, the little oil film on top is what heals you, drink that first. The thick rice underneath is for you. If nobody drinks the thin stuff, pour it out, don\'t save it, don\'t be like me and hoard things.\n\nIn the same drawer I slipped two tins of jasmine tea, and a little bag of goji berries. REMEMBER. THREE berries. Exactly three. One more is too sweet, one less too thin. I portioned them into tiny paper packets for you already. One packet = exactly three berries. You\'re welcome.\n\nPut on PROPER socks when it gets cold. None of those ankle things. You\'ll end up like me with bad knees when you\'re old. Rheumatoid arthritis is no joke. That plaster you bought me last month? I stuck it on. Doesn\'t hurt. Really. Doesn\'t.\n\nWant pork rib soup? Just come home. No need to call ahead. The stove\'s always on — and if you walk past the balcony? Water those sunflowers for me, okay? Tell them "Bloom nice today."\n\n— Grandma\nOctober 23rd, late at night"',
      photos: 'Photo 1 [Summer Palm Fan · 2003]: 23 summers ago, under the grape arbor of the old courtyard. Grandma in rattan chair fanning me with a palm leaf fan, I\'m face-down asleep on her lap, drooling a little. In her other hand? That crumpled drawing I made her in art class that same week — she kept it tucked inside her wallet for the next 19 years.\nPhoto 2 [70th Birthday · Lunar Feb 8, 2018]: Wearing that deep-red Tang suit I bought her with MY FIRST EVER PAYCHECK. Grinning so wide her eyes crinkled shut, seven big candles on the cake. Right before blowing them out she whispered to me, "I wished Bug gets sweet-and-sour ribs every single day of her life."\nPhoto 3 [Magnolia Park · Spring 2022]: Last walk she ever took all the way to People\'s Park by herself. Navy cotton coat, pointing at a tree full of magnolia blossoms, smiling: "Look, they bloom every year. Bug? You\'re like them. Bloom nicely every single year too." That same afternoon her rheumatoid knees gave out, we had to take her to hospital.\nPhoto 4 [Sun on the Balcony]: Every sunny Sunday, beating quilts. Strings of her pickled radishes and cured pork swinging in the breeze, little transistor radio humming opera on the rattan chair.\nPhoto 5 [Sweet & Sour Ribs on the Table]: First dish whenever I come home — arranged so carefully, no ginger on the top few pieces, she picked them out 10 minutes in advance.\nPhoto 6 [Stitches & Glasses]: Copper reading glasses perched on the sewing basket, mending my backpack for the third time, stitching sunflower number three over the tear.',
      memories: '[Segment 1 · The fever, Winter 1999]\nI remember I was six, temperature 103.6. She stayed up the entire night rubbing my hands and feet with baijiu. After rubbing me she rubbed her own hands too — by then her rheumatoid arthritis had already started showing, finger joints all stiff. Still she rubbed. A hundred times easy. Under her breath the whole time, "Be okay soon, baby-oh, be okay soon." Voice cracking. Hands shaking. Dawn broke she threw me on her back and walked me to the hospital through the snow. Slipped and fell once. Got up first thing? Jostled me higher on her back, not a single flake of snow touched me.\n\n[Segment 2 · The drumstick, 2016]\nShe always said "I don\'t care for this" and shoveled the drumstick into my bowl. One year I deliberately left half a drumstick on the plate, said "I\'m full." Walked out to the living room like I was gonna watch TV. Peeked through the door crack — saw me gone, she picked up that half drumstick. Bit into it, tiny tiny bites, took her three whole minutes to finish it, like it was the rarest feast. I stood behind that door and I couldn\'t stop crying.\n\n[Segment 3 · That day, Lidong (Start of Winter), 2022]\nShe went so peacefully. Had been unconscious two days already. I sat on the bed holding her hand, felt a crumpled piece of paper sticking out the corner of her wallet — it was that lopsided crayon drawing I made her in 3rd grade art class, me covered in marker, scribbled "WORLDS BEST GRANDMA." She carried it from 2003 to 2022. Nineteen years. Three different wallets. That drawing never came out. I leaned in close to her ear, "Grandma, I brought sweet and sour ribs to see you." Her fingers moved. Softly. Her lips moved. I leaned all the way in. Two syllables. Half-breathed: "Din…ner."',
    };

    setFormData(mockFormData);
    setIsExpanded(true);
    setCustomRelationship(false);

    const imgUrl = (prompt: string) =>
      `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=portrait_4_3`;

    const photoPrompts = isZh ? [
      { name: '夏日的蒲扇 · 2003', prompt: '怀旧照片色调，慈祥的中国老奶奶坐在竹藤椅上扇蒲扇，小女孩趴在她腿上睡觉，老院子的午后阳光透过树叶，胶片颗粒，温暖的金黄色调，vintage film, shallow depth of field' },
      { name: '七十大寿 · 2018', prompt: '家庭生日照片，70岁的中国老太太穿着枣红色唐装，笑得眼睛眯起来，面前有生日蛋糕，周围家人的手轻轻搭在她肩膀，室内暖黄色灯光，真实感抓拍，happy family birthday, 70 years old Chinese grandma' },
      { name: '公园的玉兰花 · 2022春', prompt: '春季公园，满头银发的老奶奶指着盛开的玉兰花微笑，穿着藏青色的棉布外套，手微微颤抖着指向花枝，柔光，真实的老人肖像，盛开的白色和粉色玉兰花背景，peaceful spring park portrait' },
      { name: '阳光正好 · 阳台晒被', prompt: '居家阳台场景，老奶奶在拍被子，老式居民楼阳台，挂着腊肉和腌萝卜条，竹藤椅和小半导体收音机，午后阳光斜照，暖橙色光线，cozy chinese balcony scene vintage 90s photo, old lady hanging quilt to sun' },
      { name: '餐桌上的糖醋排骨', prompt: '中国家庭餐桌特写，一盘亮泽诱人的糖醋排骨，冒着热气，旁边有一碗盛好的小米粥，筷子摆好，老花镜压在餐桌布边角，温暖的餐厅灯光，chinese home dinner table, sweet and sour ribs, warm nostalgic lighting' },
      { name: '针针线线 · 老花镜下', prompt: '老奶奶的手部特写，戴着铜边老花镜，粗糙的手上捏着绣花针，正在给书包破洞处绣一朵小太阳花，线轴散落，木质的针线簸箕，暖光，vintage sewing close up, grandma hands embroidering flower' },
    ] : [
      { name: 'Summer Palm Fan · 2003', prompt: 'vintage film photo, elderly Chinese grandma sitting in rattan chair fanning palm leaf fan, little girl napping on her lap, old courtyard afternoon sunlight through leaves, film grain, warm golden tone, nostalgic family memory photo' },
      { name: '70th Birthday · 2018', prompt: 'family birthday candid photo, 70 year old Chinese grandma wearing deep red traditional Tang suit, grinning eyes crinkled shut, birthday cake in front, family hands gently on her shoulders, warm indoor lighting, authentic happy moment' },
      { name: 'Magnolia Park · Spring 2022', prompt: 'spring park portrait, silver-haired elderly Chinese grandmother pointing at blooming magnolia blossoms with a gentle smile, wearing navy blue cotton coat, hand trembling slightly toward the flowers, soft natural light, white and pink magnolia background' },
      { name: 'Sun on the Balcony', prompt: '90s vintage cozy Chinese balcony, elderly lady patting a quilt in the afternoon sun, cured pork and pickled radish strings hanging, rattan chair and small transistor radio, warm orange slanted light, nostalgic domestic scene film photo' },
      { name: 'Sweet & Sour Ribs on the Table', prompt: 'Chinese family dining table close up, glossy mouth-watering sweet and sour ribs steaming hot, bowl of plain congee next to it, chopsticks laid, reading glasses perched on gingham tablecloth edge, warm dining room lamp, nostalgic home food photo' },
      { name: 'Stitches & Reading Glasses', prompt: 'close up elderly grandmother hands, copper framed reading glasses perched on nose, weathered fingers holding embroidery needle sewing a tiny sunflower over schoolbag tear, thread spools scattered, wooden sewing basket, warm side light vintage photo' },
    ];

    const mockFiles = [
      { id: 'm1', type: 'chatRecords', name: isZh ? '微信聊天记录-2021年.txt' : 'WeChat_Logs_2021.txt', content: mockFormData.chatRecords || '' },
      { id: 'm2', type: 'letters', name: isZh ? '外婆的手写信-十月廿三.pdf' : 'Handwritten_Letter_Oct23.pdf', content: mockFormData.letters || '' },
      ...photoPrompts.map((p, i) => ({
        id: 'mp' + i,
        type: 'photos' as const,
        name: p.name,
        content: imgUrl(p.prompt),
      })),
      { id: 'm4', type: 'memories', name: isZh ? '语音口述回忆-2小时36分.mp3' : 'VoiceMemoir_2h36m.mp3', content: mockFormData.memories || '' },
    ];
    setUploadedFiles(mockFiles);

    const mockRecall = isZh ? [
      { question: t('create.question1'), answer: '每天四点半就醒了，先给自己烧一壶水——水开的哨声就是她的闹钟，听了四十四年。然后去阳台浇花，她养了一排太阳花（是我小学三年级在公园偷摘的花籽，她帮我种上的），嘴里总要对花说：「今天要好好开哦，囡囡放学要看的。」五点十分准时出门去公园，跟张姨李姨打太极，她永远站最中间，腰板挺得笔直——就是这几年类风湿犯了，做完腿要在石凳上坐十分钟才能缓过来。回来的路上一定经过巷口那家豆浆铺，给我买一杯不加糖的，怕凉了就揣在棉袄内侧口袋里，到家还烫手心。' },
      { question: t('create.question2'), answer: '吃菜一定要把姜挑出来，说姜是「邪气」，但做糖醋排骨和鱼的时候又要放一大把——她说「这两样镇得住」。饺子只吃白菜猪肉馅，一定要配蒜，生蒜掰两半咬着吃，她说「这才提味」。剩饭从不舍得倒，下一顿热一热自己吃，新做的菜全推我这边。生病最想喝小米粥，要熬四十分钟，上面浮一层米油，她说是「养人的东西」，自己只喝下层稀的，稠的盛给我。还有……一辈子喝茶只喝茉莉花茶，要放三颗枸杞——多一颗嫌甜，少一颗嫌淡，说「三颗是刚刚好的日子」。' },
      { question: t('create.question3'), answer: '每句话结尾喜欢带个软乎乎的「哦」——「吃饭哦」「加衣服哦」「路上小心哦」。真生气的时候会拖长声调叫我全名：「王——小——囡！」，尾音往上翘，但叫完三秒自己先憋不住笑。一着急就叹「我的个老天爷啊」，同时一定用右手拍右大腿，拍两下。打电话第一句永远是「是我」，怕我没听出来再补一声「外婆」；挂电话最后一句永远是「那我挂了啊」，然后一定要等我先挂，她那边会举着听筒三分钟才放，说「怕你话没说完」。' },
      { question: t('create.question4'), answer: '从来不会直接说「别哭了」。我哭的时候她就默默在我书桌边放一杯热牛奶——永远加糖不加蜜，她知道我爱甜。然后去厨房忙活，过三分钟端一碗糖水鸡蛋过来，两个蛋黄，糖放得不多不少，放在我面前一句话不说，就坐在对面的竹椅上看着我吃，手里还攥着我小时候那块碎花手帕。如果我被人欺负了她会很凶：「哭什么哭！有什么大不了的！」但手已经在轻轻拍我的背了，拍着拍着她自己先红了眼眶——她类风湿手腕疼，但拍我的力气从来不会重。' },
      { question: t('create.question5'), answer: '每天晚饭她自己吃到一半就放下筷子，坐在旁边看我吃，然后不停往我碗里夹菜，我说「够了够了」，她说「你正在长身体」——可是我都三十了。鸡腿一定夹我碗里，然后她自己夹鸡脖子啃，说「我不爱吃鸡腿，脖子香」。每次我走的时候她一定要送我到公交车站，车开了以后她还站在那儿，一直挥着手，那只类风湿的右手也举着，直到车拐弯看不见。冬天零下五度我让她回去，她说「我站会儿，不要紧」——但回到家她膝盖要疼一整晚。' },
      { question: t('create.question6'), answer: '最爱待在阳台。搬一把竹藤椅（是外公当年给她做的，椅腿松了她自己用布条缠了三道），上面垫着她缝的太阳花棉垫，戴着铜边老花镜缝缝补补。旁边放一个小半导体收音机，永远调在下午两点的戏曲频道，咿咿呀呀的《牡丹亭》，她跟着小声哼，手还在布上走针——我那破书包她补了三次，每次破洞上都绣一朵小小的太阳花。阳台栏杆上挂着她自己腌的萝卜干、腊肉，风一吹就晃。晒被子的时候她就拍呀拍，说「把太阳拍进去，晚上囡囡盖着暖」。' },
      { question: t('create.question7'), answer: '「吃饭了。」——永远温温的那三个字，从客厅飘到阳台，再飘进我房间。我小时候不爱吃饭，就假装没听见，她会提高一点声音，拖长调：「王——小——囡！吃饭！」——跟她假装生气时叫我全名的调子一模一样，只是尾音翘着，笑着的。后来我长大了，下班回家掏钥匙开门，最先听见的永远是那三个字，系着围裙从厨房出来的她，那一刻什么加班的累都没了。最后那几天她已经说不出整句话了，但看见我坐在床边，嘴唇动了动，我凑过去听，还是那两个字模模糊糊地——「吃饭」。' },
      { question: t('create.question8'), answer: '外婆，我上周去人民公园了，你当年跟我一起种的那一排太阳花又开了，开得比往年都好看，我拍了一百多张照片，还洗了两张放在你以前的铜边老花镜盒里——就是你在阳台补书包时总戴的那副。对了，我终于学会做你最拿手的糖醋排骨了，第一次糖放多了有点甜，第二次我记得你说的「姜要镇得住」的量，就对了，小陈说味道跟你做的一模一样。哦对了小陈就是我男朋友，你要是见了他肯定高兴——他也爱喝茉莉花茶，自己会数着放三颗枸杞，说「三颗是刚刚好的日子」，跟你说的一字不差。他第一次来家里吃饭，你肯定又要把鸡腿夹他碗里，然后自己夹鸡脖子，说「我不爱吃鸡腿，脖子香」。对了外婆，他也会唱《牡丹亭》那句「原来姹紫嫣红开遍」，跟你阳台收音机下午两点那个调一模一样，下次我带他，让他唱给你听。' },
    ] : [
      { question: t('create.question1'), answer: 'Woke at 4:30 every single day — she\'d boil the kettle first, that little whistle was her alarm for 44 years straight. Then out to the balcony to water her flowers: a whole row of sunflowers I stole a seed packet of in 3rd grade. She planted them for me. Always said to them soft, "Bloom nice today, Bug comes home from school to see you." Left for the park at 5:10 sharp, tai chi with Mrs Chang and Mrs Lee in the center of the circle — posture still the straightest, even with her knees. Now her rheumatoid arthritis makes her sit on the stone bench 10 minutes afterwards before she can walk home. Passes the same alley soy-milk stand, buys me the unsweetened one, tucks it inside her coat against her chest — still burns my palm when she hands it over at the door.' },
      { question: t('create.question2'), answer: 'Picked every single piece of ginger out of every dish — said ginger had "bad vibes" — EXCEPT for sweet and sour ribs and fish. "Those two things need holding down," she\'d say. Only ate cabbage and pork dumplings. Only with raw garlic, cracked in half with her teeth. "That\'s how the flavor wakes up." Could NEVER bear to throw leftovers away: she\'d reheat them for herself, all the new dishes slid over to my side of the table. When sick? Nothing but plain congee, simmered 40 minutes. "That little oil film on top is what heals you." She\'d drink the thin stuff from the bottom, scoop all the thick rice for me. And — jasmine tea her whole life. Three goji berries. "One more is too sweet, one less is too thin. Three is just enough life."' },
      { question: t('create.question3'), answer: 'Ended every sentence with a soft "oh" — "Eat-oh." "Dress warm-oh." "Be safe going-oh." When actually mad? She\'d drag out my full name slow: "BUG — A — LOU." Voice climbing up at the end. Three seconds later she\'d be laughing first. When panicking she\'d sigh "OH MY GOOD HEAVENS" and slap her own right thigh. Twice. Always twice. Every phone call: first line "It\'s me" — then, worried I might not know: "Grandma." Last line "Okay I\'m hanging up now" — then she\'d wait for ME to hang up first. She\'d hold the receiver in her hand three more minutes, always. "In case you thought of something else."' },
      { question: t('create.question4'), answer: 'Never once said "Don\'t cry." If I cried she\'d leave a warm glass of milk on my desk — always with sugar, never honey, she remembered — then vanish into the kitchen. Three minutes later: sweet egg soup, two yolks, sugar not too sweet, not too plain. Slammed it down kind of rough on purpose so it looked like she wasn\'t fussing. Then she\'d just sit on her rattan chair watching me eat, squeezing that old flower-pattern handkerchief I made her in 4th grade. If I was being bullied? "STOP CRYING. It\'s NOT that BIG a DEAL." — but her hand was already patting my back soft. Even with her rheumatoid wrists. She never patted too hard.' },
      { question: t('create.question5'), answer: 'Every night at dinner she eats halfway through her own plate, puts her chopsticks down, just sits there watching me eat. Keeps piling food onto mine. "You\'re still growing," she says. I\'m 30. The drumstick always lands in my bowl. She picks up the chicken neck and chews it. "I don\'t care for drumsticks. Necks have more flavor." Every time I leave she walks me all the way to the bus stop. Even after the bus pulls away she stands there waving — her bad right wrist from arthritis still held up in the air — until the bus rounds the corner and I can\'t see her anymore. In winter, 20 degrees out, I yell GO INSIDE. "I\'ll stay a minute," she says. She\'s in pain all night when she gets home.' },
      { question: t('create.question6'), answer: 'The balcony was her kingdom. That old rattan chair Grandpa made her — the legs wobbled, she wrapped cloth around them three times herself. Sat on the sunflower cushion she sewed, copper reading glasses perched on her nose, sewing and mending. Little transistor radio next to her, always 2pm Chinese opera, The Peony Pavilion humming soft, her lips moving along while the needle went in and out of the cloth. My school backpack she fixed three times. Every tear had a tiny sunflower stitched over it. Strings of her own pickled radishes hanging, cured pork, swaying a little in the breeze. When she aired quilts she beat them and beat them: "Got to beat the sunlight in. Bug sleeps warm tonight."' },
      { question: t('create.question7'), answer: '"Dinner\'s ready." — always that same soft line drifting from the living room, out across the balcony, in through my bedroom door. When I was little I hated eating, pretended not to hear. She\'d raise it slow, that exact same tune as when she was pretending to be mad — but the end curled up, smiling: "BUG — A — LOU! DINNER!" I grew up, worked late, fumbled my key in the front door — those two words were the first thing I heard, her in the apron from the kitchen, and every tired thing about the day melted. The last few days she couldn\'t form whole sentences. But she saw me by the bed and her lips moved. I leaned in. Two syllables, half-breathed: "Din…ner."' },
      { question: t('create.question8'), answer: 'Grandma, I went to the People\'s Park last week. That row of sunflowers we planted together? They came back. More blooms than ever. I took over a hundred photos. Developed two, slipped them inside your old copper reading-glasses case — the same ones you wore on the balcony, mending my backpack. Also — I finally learned your famous sweet-and-sour ribs. First batch I put too much sugar. Oops. Second batch I remembered the amount of ginger you said "needed holding down." Perfect. Chen says it tastes EXACTLY like yours. Oh right — Chen\'s the guy I\'m seeing. You\'d adore him. He drinks jasmine tea, and he COUNTS. Three goji berries every time. Says "Three is just enough life" — word for word what you always said. First time he comes over for dinner? You\'ll already be shoveling the drumstick onto his plate, picking up the chicken neck for yourself, going "I don\'t care for this anyway. Necks have more flavor." And — get this — he can sing that exact line from The Peony Pavilion, the one your radio plays every day at 2pm. "From the dawn of spring every tint comes forth in splendor." Same melody. Next time I\'ll bring him. You two can sing it out on the balcony together.' },
    ];

    setRecallAnswers(mockRecall);

    setTimeout(() => {
      const toSave = { formData: mockFormData, uploadedFiles: mockFiles, recallAnswers: mockRecall };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)); } catch (_) {}
    }, 100);
  };

  const clearAllData = () => {
    setFormData({ name: '', basicInfo: '', emotionProfile: '', profession: '', personality: '', birthDate: '', deathDate: '', relationship: '' });
    setUploadedFiles([]);
    setRecallAnswers([]);
    setPreviewData(null);
    setCurrentStep('info');
    setIsExpanded(false);
    setCustomRelationship(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  const stepList: Step[] = ['info', 'upload', 'recall', 'preview'];
  
  const fileInputRefs = {
    chatRecords: useRef<HTMLInputElement>(null),
    letters: useRef<HTMLInputElement>(null),
    photos: useRef<HTMLInputElement>(null),
    memories: useRef<HTMLInputElement>(null),
  };

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.formData) setFormData(data.formData);
        if (data.uploadedFiles) setUploadedFiles(data.uploadedFiles);
        if (data.recallAnswers) setRecallAnswers(data.recallAnswers);
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, []);

  useEffect(() => {
    const data = { formData, uploadedFiles, recallAnswers };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [formData, uploadedFiles, recallAnswers]);

  const handleInputChange = (field: keyof CreateSkillData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileSelect = async (type: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const content = await readFileContent(file);
      const newFile = {
        id: Date.now().toString(),
        type,
        name: file.name,
        content,
      };
      setUploadedFiles((prev) => [...prev, newFile]);
      
      if (type === 'chatRecords') {
        handleInputChange('chatRecords', (formData.chatRecords || '') + '\n\n' + content);
      } else if (type === 'letters') {
        handleInputChange('letters', (formData.letters || '') + '\n\n' + content);
      } else if (type === 'photos') {
        handleInputChange('photos', (formData.photos || '') + '\n\n' + `照片: ${file.name}`);
      } else if (type === 'memories') {
        handleInputChange('memories', (formData.memories || '') + '\n\n' + content);
      }
    } catch (err) {
      console.error('Failed to read file:', err);
    }
    
    event.target.value = '';
  };

  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = reject;
      
      if (file.type.startsWith('image/')) {
        reader.readAsDataURL(file);
      } else {
        reader.readAsText(file);
      }
    });
  };

  const openTextInputModal = (type: string) => {
    setModalType(type);
    setModalContent('');
    setShowModal(true);
  };

  const handleModalSubmit = () => {
    if (!modalContent.trim()) {
      setShowModal(false);
      return;
    }
    
    const newFile = {
      id: Date.now().toString(),
      type: modalType,
      name: '手动输入',
      content: modalContent,
    };
    setUploadedFiles((prev) => [...prev, newFile]);
    
    if (modalType === 'chatRecords') {
      handleInputChange('chatRecords', (formData.chatRecords || '') + '\n\n' + modalContent);
    } else if (modalType === 'letters') {
      handleInputChange('letters', (formData.letters || '') + '\n\n' + modalContent);
    } else if (modalType === 'photos') {
      handleInputChange('photos', (formData.photos || '') + '\n\n' + modalContent);
    } else if (modalType === 'memories') {
      handleInputChange('memories', (formData.memories || '') + '\n\n' + modalContent);
    }
    
    setShowModal(false);
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleRecallAnswerChange = (index: number, answer: string) => {
    const updated = [...recallAnswers];
    if (answer.trim()) {
      updated[index] = {
        question: recallQuestions[index].question,
        answer,
      };
    } else {
      delete updated[index];
    }
    setRecallAnswers(updated.filter(Boolean));
  };

  const generatePreview = () => {
    const allContent = [formData.chatRecords, formData.letters, formData.memories, formData.photos].filter(Boolean).join('\n\n');
    
    const recallContent = recallAnswers.map((item) => `${item.question} ${item.answer}`).join('\n\n');
    
    const combinedContent = [allContent, recallContent].filter(Boolean).join('\n\n');
    
    const memoryLines = combinedContent.split('\n').filter((line) => line.length > 10).slice(0, 12);
    const languageLines = combinedContent.split('\n').filter((line) => line.length > 0).slice(0, 8);
    
    setPreviewData({
      memory: memoryLines.length > 0 ? memoryLines.join('\n- ') : t('create.memoryFragmentsPlaceholder'),
      language: languageLines.length > 0 ? languageLines.join('\n- ') : t('create.noLanguageFeatures'),
    });
    setCurrentStep('preview');
  };

  const handleSubmit = async () => {
    if (!formData.name) return;
    
    const memoriesContent = recallAnswers.map((item) => `${item.question}：${item.answer}`).join('\n\n');
    
    const submitData = {
      ...formData,
      memories: (formData.memories || '') + '\n\n' + memoriesContent,
    };
    
    try {
      const result = await createSkill(submitData);
      localStorage.removeItem(STORAGE_KEY);
      navigate(`/skills/${result.id}`);
    } catch (err) {
      console.error('Failed to create skill:', err);
    }
  };

  const steps = [
    { key: 'info', label: t('create.step1') },
    { key: 'upload', label: t('create.step2') },
    { key: 'recall', label: t('create.step4') },
    { key: 'preview', label: t('create.step5') },
  ];

  const getFileTypeName = (type: string) => {
    const map: Record<string, string> = {
      chatRecords: t('create.fileType.chatRecords'),
      letters: t('create.fileType.letters'),
      photos: t('create.fileType.photos'),
      memories: t('create.fileType.memories'),
    };
    return map[type] || type;
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] relative">
      <div className={`fixed top-24 right-4 z-50 transition-all duration-500 ${showDevPanel ? 'translate-x-0 opacity-100' : 'translate-x-[calc(100%+20px)] opacity-0'}`}>
        <div className="w-72 border border-[#c9a962]/20 bg-[#1a1a1a]/95 backdrop-blur-md p-5 shadow-2xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#2a2a2a]/50">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#c9a962]" />
              <span className="text-[#c9a962] text-xs tracking-[0.2em] uppercase font-medium">
                {i18n.language === 'zh' ? '开发调试台' : 'Dev Panel'}
              </span>
            </div>
            <button onClick={() => setShowDevPanel(false)} className="text-[#f5f5f0]/30 hover:text-[#f5f5f0]/70 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 mb-4 pb-4 border-b border-[#2a2a2a]/50">
            <button
              onClick={fillMockData}
              className="w-full px-4 py-3 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] text-xs font-medium tracking-wider hover:shadow-lg hover:shadow-[#c9a962]/20 transition-all duration-500"
            >
              {i18n.language === 'zh' ? '✨ 一键填充模拟数据' : '✨ Fill All Mock Data'}
            </button>
            <button
              onClick={clearAllData}
              className="w-full px-4 py-3 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 text-xs tracking-wider hover:border-red-400/30 hover:text-red-400/70 transition-all duration-500"
            >
              {i18n.language === 'zh' ? '🗑 清空所有数据' : '🗑 Clear All Data'}
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[#f5f5f0]/30 text-[10px] tracking-[0.3em] uppercase mb-3 pl-1">
              {i18n.language === 'zh' ? '快速跳转步骤' : 'Quick Jump'}
            </p>
            {stepList.map((s, i) => (
              <button
                key={s}
                onClick={() => { setCurrentStep(s); if (s === 'preview' && !previewData) generatePreview(); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-all duration-500 ${
                  currentStep === s
                    ? 'bg-[#c9a962]/[0.12] border border-[#c9a962]/30 text-[#c9a962]/90'
                    : 'border border-transparent text-[#f5f5f0]/30 hover:bg-[#2a2a2a]/30 hover:text-[#f5f5f0]/60'
                }`}
              >
                <span className={`w-6 h-6 flex items-center justify-center text-[10px] font-medium shrink-0 ${
                  currentStep === s ? 'bg-[#c9a962] text-[#0d0d0d]' : 'bg-[#2a2a2a]/50 text-[#f5f5f0]/30'
                }`}>
                  {i + 1}
                </span>
                <span className="text-xs tracking-wider">
                  {t('create.step' + (i < 3 ? (i + 1) : (i + 2)))}
                </span>
                {currentStep === s && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#c9a962] animate-pulse" />}
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#2a2a2a]/50 space-y-1.5">
            <div className="flex justify-between text-[10px] tracking-wider">
              <span className="text-[#f5f5f0]/30">{i18n.language === 'zh' ? '名字' : 'Name'}</span>
              <span className="text-[#c9a962]/60">{formData.name || '—'}</span>
            </div>
            <div className="flex justify-between text-[10px] tracking-wider">
              <span className="text-[#f5f5f0]/30">{i18n.language === 'zh' ? '材料数' : 'Files'}</span>
              <span className="text-[#c9a962]/60">{uploadedFiles.length}</span>
            </div>
            <div className="flex justify-between text-[10px] tracking-wider">
              <span className="text-[#f5f5f0]/30">{i18n.language === 'zh' ? '回忆题' : 'Answers'}</span>
              <span className="text-[#c9a962]/60">{recallAnswers.filter(a => a?.answer).length} / 8</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[
          { top: '22%', left: '8%', size: 2.5, delay: '0s' },
          { top: '68%', left: '86%', size: 2, delay: '1.4s' },
          { top: '14%', left: '70%', size: 1.8, delay: '2.2s' },
          { top: '82%', left: '18%', size: 2.2, delay: '0.7s' },
          { top: '48%', left: '4%', size: 1.5, delay: '3.1s' },
          { top: '38%', left: '92%', size: 1.6, delay: '1.9s' },
        ].map((d, i) => (
          <div
            key={'c' + i}
            className="absolute animate-candle-breath"
            style={{ top: d.top, left: d.left, animationDelay: d.delay, width: d.size * 6, height: d.size * 6 }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: 'radial-gradient(circle at 50% 55%, rgba(255,228,170,0.9) 0%, rgba(201,169,98,0.4) 35%, rgba(180,130,55,0.05) 70%, transparent 100%)',
              }}
            />
          </div>
        ))}
        {[
          { left: '10%', delay: '0s', bottom: '-20px' },
          { left: '88%', delay: '4.5s', bottom: '-20px' },
          { left: '48%', delay: '8s', bottom: '-20px' },
        ].map((d, i) => (
          <div
            key={'s' + i}
            className="absolute animate-incense-rise"
            style={{ left: d.left, bottom: d.bottom, animationDelay: d.delay }}
          >
            {[0, 1, 2, 3].map(j => (
              <div
                key={j}
                className="absolute rounded-full"
                style={{
                  left: (j - 1.5) * 4 + 'px',
                  bottom: j * 14 + 'px',
                  width: (6 + j * 2) + 'px',
                  height: (6 + j * 2) + 'px',
                  background: 'radial-gradient(circle, rgba(210,195,160,0.25) 0%, rgba(210,195,160,0.08) 60%, transparent 100%)',
                  filter: 'blur(2px)',
                }}
              />
            ))}
          </div>
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 40% at 50% 12%, rgba(201,169,98,0.07) 0%, transparent 70%),' +
              'radial-gradient(ellipse 50% 50% at 15% 88%, rgba(201,169,98,0.05) 0%, transparent 70%),' +
              'radial-gradient(ellipse 50% 50% at 85% 92%, rgba(201,169,98,0.04) 0%, transparent 70%)',
          }}
        />
      </div>

      {!showDevPanel && (
        <button
          onClick={() => setShowDevPanel(true)}
          className="fixed top-24 right-4 z-50 w-12 h-12 bg-gradient-to-br from-[#c9a962]/90 to-[#b8934d] flex items-center justify-center shadow-xl shadow-[#c9a962]/25 hover:shadow-[#c9a962]/40 hover:scale-110 transition-all duration-500"
          title="Toggle Dev Panel"
        >
          <Sparkles className="w-5 h-5 text-[#0d0d0d]" />
        </button>
      )}

      <Header />
      <main className="pt-24 pb-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-7">
                <Heart className="w-3.5 h-3.5 text-[#c9a962]/60" fill="rgba(201,169,98,0.15)" />
                <span className="text-[#c9a962] text-[11px] tracking-[0.35em] uppercase">
                  {i18n.language === 'zh' ? '一段温柔的旅程' : 'A tender journey'}
                </span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl text-[#f5f5f0] mb-6 tracking-tight leading-[1.15]">
                {t('create.title')}
              </h1>
              
              <p className="text-[#f5f5f0]/40 text-sm md:text-base leading-[2] max-w-xl mx-auto">
                {t('create.subtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
              {steps.map((step, i) => {
                const stepIdx = (i + 1).toString();
                const stepTagKey = `create.stepTag.${stepIdx}` as const;
                return (
                <div key={step.key} className="flex items-center gap-2">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm transition-all duration-700 ${
                      currentStep === step.key
                        ? 'bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] shadow-lg shadow-[#c9a962]/15'
                        : 'bg-[#1a1a1a]/20 text-[#f5f5f0]/20 border border-[#2a2a2a]/30'
                    }`}
                  >
                    {steps.indexOf(step) + 1}
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`text-sm tracking-wider ${
                        currentStep === step.key ? 'text-[#c9a962]' : 'text-[#f5f5f0]/25'
                      }`}
                    >
                      {step.label}
                    </span>
                    {currentStep === step.key && (
                      <span className="text-[10px] text-[#c9a962]/50 tracking-[0.2em] mt-0.5">
                        {t(stepTagKey)}
                      </span>
                    )}
                  </div>
                  {steps.indexOf(step) < steps.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-[#2a2a2a]/50 ml-2" />
                  )}
                </div>
              )})}
            </div>

            {currentStep === 'info' && (
              <div key="page-info" className="animate-page-turn" style={{ animationDuration: '1.3s' }}>
              <div className="border border-[#2a2a2a]/30 bg-gradient-to-b from-[#1a1a1a]/[0.08] to-transparent p-10 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-transparent" />
                
                <div className="flex items-start gap-4 mb-12 p-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                  <Quote className="w-5 h-5 text-[#c9a962]/40 shrink-0 mt-1" />
                  <p className="font-serif italic text-[#f5f5f0]/35 text-sm md:text-[15px] leading-[2]">
                    {i18n.language === 'zh'
                      ? '「写下他/她的名字，就像从前轻声呼唤那样——这一次，声音不会再消散。」'
                      : '「Write their name, just as you once softly called them — this time, the voice will not fade.」'}
                  </p>
                </div>

                <div className="space-y-10">
                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.name')} <span className="text-red-400/80">*</span></label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out text-lg"
                      placeholder={t('create.namePlaceholder')}
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                    <p className="mt-3 text-[#c9a962]/35 text-xs md:text-sm tracking-wide leading-relaxed">
                      <Sparkles className="w-3 h-3 inline-block mr-2 -mt-0.5" />
                      {t('create.nameHint')}
                    </p>
                  </div>

                  <div>
                    <label className="block text-[#f5f5f0]/35 text-sm mb-5 tracking-wider">{t('create.relationship')}</label>
                    {!customRelationship ? (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                          {Object.entries(t('create.relationshipOptions', { returnObjects: true }) as Record<string, string>).map(([key, label]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => handleInputChange('relationship', label)}
                              className={`px-4 py-3 border text-xs md:text-sm transition-all duration-500 tracking-wide ${
                                formData.relationship === label
                                  ? 'border-[#c9a962]/50 bg-[#c9a962]/[0.08] text-[#c9a962]/90'
                                  : 'border-[#2a2a2a]/40 bg-transparent text-[#f5f5f0]/35 hover:border-[#c9a962]/20 hover:text-[#f5f5f0]/60'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => { setCustomRelationship(true); handleInputChange('relationship', ''); }}
                          className="text-[#c9a962]/50 text-xs tracking-wider hover:text-[#c9a962]/80 transition-colors flex items-center gap-2"
                        >
                          <Plus className="w-3 h-3" />
                          {i18n.language === 'zh' ? '还有更特别的称呼……' : 'There\'s a more special name…'}
                        </button>
                      </>
                    ) : (
                      <>
                        <input
                          type="text"
                          className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out"
                          placeholder={t('create.relationshipPlaceholder')}
                          value={formData.relationship || ''}
                          onChange={(e) => handleInputChange('relationship', e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => setCustomRelationship(false)}
                          className="mt-3 text-[#f5f5f0]/25 text-xs tracking-wider hover:text-[#f5f5f0]/50 transition-colors"
                        >
                          {i18n.language === 'zh' ? '← 从常用称呼里选' : '← Pick from common labels'}
                        </button>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full flex items-center justify-between p-5 border border-[#2a2a2a]/30 hover:border-[#c9a962]/25 hover:bg-[#c9a962]/[0.02] transition-all duration-700"
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-[#c9a962]/35" />
                      <span className="text-[#f5f5f0]/50 text-sm tracking-wider">{t('create.moreInfo')}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#f5f5f0]/20 text-xs tracking-wider">{t('create.moreInfoHint')}</span>
                      <ChevronDown className={`w-5 h-5 text-[#f5f5f0]/30 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="space-y-10 animate-fade-in pt-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.profession')}</label>
                          <input
                            type="text"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out"
                            placeholder={t('create.professionPlaceholder')}
                            value={formData.profession || ''}
                            onChange={(e) => handleInputChange('profession', e.target.value)}
                          />
                          <p className="mt-3 text-[#c9a962]/30 text-xs tracking-wide leading-relaxed">
                            {t('create.professionHint')}
                          </p>
                        </div>
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.personality')}</label>
                          <input
                            type="text"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out"
                            placeholder={t('create.personalityPlaceholder')}
                            value={formData.personality || ''}
                            onChange={(e) => handleInputChange('personality', e.target.value)}
                          />
                          <p className="mt-3 text-[#c9a962]/30 text-xs tracking-wide leading-relaxed">
                            {t('create.personalityHint')}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.birthDate')}</label>
                          <input
                            type="date"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out"
                            value={formData.birthDate || ''}
                            onChange={(e) => handleInputChange('birthDate', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.deathDate')}</label>
                          <input
                            type="date"
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out"
                            value={formData.deathDate || ''}
                            onChange={(e) => handleInputChange('deathDate', e.target.value)}
                          />
                          <p className="mt-3 text-[#c9a962]/30 text-xs tracking-wide leading-relaxed">
                            {t('create.deathDateHint')}
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.basicInfo')}</label>
                        <textarea
                          className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out resize-none h-28"
                          placeholder={t('create.basicInfoPlaceholder')}
                          value={formData.basicInfo}
                          onChange={(e) => handleInputChange('basicInfo', e.target.value)}
                        />
                        <p className="mt-3 text-[#c9a962]/30 text-xs tracking-wide leading-relaxed">
                          {t('create.basicInfoHint')}
                        </p>
                      </div>
                      
                      <div>
                        <label className="block text-[#f5f5f0]/35 text-sm mb-4 tracking-wider">{t('create.emotionProfile')}</label>
                        <textarea
                          className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-4 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out resize-none h-28"
                          placeholder={t('create.emotionProfilePlaceholder')}
                          value={formData.emotionProfile}
                          onChange={(e) => handleInputChange('emotionProfile', e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end mt-16">
                  <button
                    onClick={() => setCurrentStep('upload')}
                    disabled={!formData.name}
                    className="group relative px-12 py-4 overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#c9a962] via-[#d4b87a] to-[#c9a962] bg-[length:200%_100%] group-hover:bg-[length:100%_100%] transition-all duration-1000" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-xl shadow-[#c9a962]/20 disabled:group-hover:opacity-0" />
                    <span className="relative z-10 text-[#0d0d0d] font-medium tracking-[0.2em] text-sm flex items-center gap-2">
                      {t('create.next')}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                </div>
              </div>
              </div>
            )}

            {currentStep === 'upload' && (
              <div key="page-upload" className="animate-page-turn">
              <div className="border border-[#2a2a2a]/30 bg-gradient-to-b from-[#1a1a1a]/[0.08] to-transparent p-10 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-transparent" />
                
                <div className="mb-12">
                  <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] mb-4">{t('create.uploadFiles')}</h2>
                  <p className="text-[#c9a962]/40 text-sm md:text-base tracking-wide">
                    {t('create.uploadSubtitle')}
                  </p>
                </div>

                <div className="flex items-start gap-4 mb-12 p-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                  <Quote className="w-5 h-5 text-[#c9a962]/40 shrink-0 mt-1" />
                  <p className="font-serif italic text-[#f5f5f0]/35 text-sm md:text-[15px] leading-[2]">
                    {i18n.language === 'zh'
                      ? '「那些你没舍得删的聊天记录、压在书页间的旧信纸、手机相册里看了又看的照片——现在，它们终于有了归处。」'
                      : '「The chat logs you couldn\'t delete, the letters pressed between pages, the photos you return to again and again — now, they have a home.」'}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <div
                    className="group border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 hover:bg-[#c9a962]/[0.02] transition-all duration-700 cursor-pointer relative overflow-hidden"
                    onClick={() => fileInputRefs.chatRecords.current?.click()}
                  >
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/25 to-transparent transition-all duration-1000" />
                    <MessageSquare className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5 group-hover:text-[#c9a962]/50 transition-colors duration-700" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.chatRecords')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.chatRecords')}</p>
                    <input
                      ref={fileInputRefs.chatRecords}
                      type="file"
                      accept=".txt,.json,.html"
                      className="hidden"
                      onChange={(e) => handleFileSelect('chatRecords', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('chatRecords'); }} className="mt-5 text-[#c9a962]/80 text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orInput')}
                    </button>
                  </div>
                  
                  <div
                    className="group border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 hover:bg-[#c9a962]/[0.02] transition-all duration-700 cursor-pointer relative overflow-hidden"
                    onClick={() => fileInputRefs.letters.current?.click()}
                  >
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/25 to-transparent transition-all duration-1000" />
                    <FileText className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5 group-hover:text-[#c9a962]/50 transition-colors duration-700" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.letters')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.letters')}</p>
                    <input
                      ref={fileInputRefs.letters}
                      type="file"
                      accept=".txt,.doc,.docx,.pdf"
                      className="hidden"
                      onChange={(e) => handleFileSelect('letters', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('letters'); }} className="mt-5 text-[#c9a962]/80 text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orInput')}
                    </button>
                  </div>
                  
                  <div
                    className="group border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 hover:bg-[#c9a962]/[0.02] transition-all duration-700 cursor-pointer relative overflow-hidden"
                    onClick={() => fileInputRefs.photos.current?.click()}
                  >
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/25 to-transparent transition-all duration-1000" />
                    <Image className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5 group-hover:text-[#c9a962]/50 transition-colors duration-700" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.photos')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.photos')}</p>
                    <input
                      ref={fileInputRefs.photos}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileSelect('photos', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('photos'); }} className="mt-5 text-[#c9a962]/80 text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orDescribe')}
                    </button>
                  </div>
                  
                  <div
                    className="group border border-dashed border-[#2a2a2a]/50 p-10 text-center hover:border-[#c9a962]/30 hover:bg-[#c9a962]/[0.02] transition-all duration-700 cursor-pointer relative overflow-hidden"
                    onClick={() => fileInputRefs.memories.current?.click()}
                  >
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/25 to-transparent transition-all duration-1000" />
                    <Upload className="w-14 h-14 text-[#f5f5f0]/15 mx-auto mb-5 group-hover:text-[#c9a962]/50 transition-colors duration-700" />
                    <h3 className="text-[#f5f5f0]/70 text-lg mb-3">{t('create.fileType.memories')}</h3>
                    <p className="text-[#f5f5f0]/25 text-sm">{t('create.fileHint.memories')}</p>
                    <input
                      ref={fileInputRefs.memories}
                      type="file"
                      accept=".txt,.mp3,.wav"
                      className="hidden"
                      onChange={(e) => handleFileSelect('memories', e)}
                    />
                    <button onClick={(e) => { e.stopPropagation(); openTextInputModal('memories'); }} className="mt-5 text-[#c9a962]/80 text-xs tracking-wider hover:text-[#d4b87a] transition-colors flex items-center gap-2 mx-auto">
                      <Plus className="w-3 h-3" />
                      {t('create.orInput')}
                    </button>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-[#f5f5f0]/30 text-sm tracking-wider">{t('create.imported', { count: uploadedFiles.length })}</h3>
                      {uploadedFiles.some(f => f.type === 'photos') && (
                        <span className="text-[#c9a962]/40 text-[10px] tracking-[0.25em] flex items-center gap-2">
                          <Image className="w-3 h-3" />
                          {i18n.language === 'zh' ? '含影像资料' : 'Includes visual media'}
                        </span>
                      )}
                    </div>

                    {uploadedFiles.some(f => f.type === 'photos') && (
                      <div className="mb-6 p-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                        <p className="text-[#c9a962]/50 text-[11px] tracking-[0.25em] uppercase mb-4">
                          {i18n.language === 'zh' ? '记忆相册预览' : 'Memory Album Preview'}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {uploadedFiles.filter(f => f.type === 'photos').map((photo) => {
                            const isUrl = photo.content.startsWith('http') || photo.content.startsWith('data:image');
                            return (
                              <div key={photo.id} className="group relative aspect-[4/5] overflow-hidden border border-[#2a2a2a]/40 bg-[#1a1a1a]/40">
                                {isUrl ? (
                                  <img
                                    src={photo.content}
                                    alt={photo.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).style.display = 'none';
                                      (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                                    }}
                                  />
                                ) : null}
                                <div className={`${isUrl ? 'hidden' : ''} absolute inset-0 flex flex-col items-center justify-center p-3`}>
                                  <Image className="w-8 h-8 text-[#c9a962]/30 mb-2" />
                                  <p className="text-[#f5f5f0]/25 text-[10px] text-center leading-relaxed line-clamp-3">
                                    {photo.content.length > 60 ? photo.content.slice(0, 60) + '…' : photo.content}
                                  </p>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                  <p className="text-[#f5f5f0]/85 text-[11px] leading-tight line-clamp-2">
                                    {photo.name}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="space-y-3">
                      {uploadedFiles.map((file) => {
                        const IconComp = file.type === 'photos' ? Image : (file.type === 'chatRecords' ? MessageSquare : (file.type === 'letters' ? FileText : Upload));
                        return (
                          <div key={file.id} className="group flex items-center justify-between bg-[#1a1a1a]/20 px-5 py-4 border border-[#2a2a2a]/20 hover:border-[#c9a962]/10 transition-all duration-500">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 flex items-center justify-center border border-[#2a2a2a]/40 bg-[#2a2a2a]/15 group-hover:border-[#c9a962]/20 group-hover:bg-[#c9a962]/[0.05] transition-all duration-500">
                                <IconComp className="w-4 h-4 text-[#f5f5f0]/30 group-hover:text-[#c9a962]/70 transition-colors duration-500" />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[#f5f5f0]/55 text-sm">
                                  {file.name}
                                </span>
                                <span className="text-[#c9a962]/35 text-[10px] tracking-wider mt-0.5">
                                  {getFileTypeName(file.type)}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFile(file.id)}
                              className="text-[#f5f5f0]/15 hover:text-red-400/80 text-xs tracking-wider hover:border-red-400/20 px-3 py-1.5 border border-transparent hover:bg-red-400/[0.03] transition-all duration-500"
                            >
                              {t('create.delete')}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <button onClick={() => setCurrentStep('info')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    {t('create.back')}
                  </button>
                  <div className="flex gap-4">
                    <button onClick={() => generatePreview()} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                      {t('create.skipToPreview')}
                    </button>
                    <button onClick={() => setCurrentStep('recall')} className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700">
                      {t('create.aiQuestions')}
                    </button>
                  </div>
                </div>
              </div>
              </div>
            )}

            {currentStep === 'recall' && (
              <div key="page-recall" className="animate-page-turn">
              <div className="border border-[#2a2a2a]/30 bg-gradient-to-b from-[#1a1a1a]/[0.08] to-transparent p-10 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-transparent" />
                
                <div className="mb-12">
                  <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] mb-4">{t('create.aiQuestions')}</h2>
                  <div className="flex items-start gap-4 p-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02] mt-6">
                    <Quote className="w-5 h-5 text-[#c9a962]/40 shrink-0 mt-1" />
                    <div className="space-y-2">
                      <p className="font-serif italic text-[#f5f5f0]/35 text-sm md:text-[15px] leading-[2]">
                        {t('create.aiGuideIntro')}
                      </p>
                      <p className="text-[#c9a962]/40 text-xs tracking-wider">
                        {t('create.skipHint')}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {recallQuestions.map((item, index) => {
                    const answered = !!recallAnswers[index]?.answer;
                    return (
                    <div key={index} className="group bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 hover:border-[#c9a962]/10 hover:shadow-[0_0_45px_0_rgba(201,169,98,0.04),inset_0_0_60px_0_rgba(201,169,98,0.03)] transition-[border,box-shadow] duration-[1400ms] ease-out">
                      <div className="flex items-start gap-6">
                        <div className="w-12 h-12 rounded-full relative flex-shrink-0 flex items-center justify-center border border-[#c9a962]/20 group-hover:border-[#c9a962]/30 transition-all duration-1000">
                          {answered && (
                            <div
                              key={'ink-'+answered+'-'+index}
                              className="absolute inset-0 rounded-full animate-ink-spread"
                              style={{
                                background:
                                  'radial-gradient(circle at 50% 50%, rgba(201,169,98,0.5) 0%, rgba(201,169,98,0.12) 55%, rgba(201,169,98,0.02) 80%, transparent 100%)',
                              }}
                            />
                          )}
                          <span className={'relative z-10 text-sm font-medium transition-colors duration-800 ' + (answered ? 'text-[#0d0d0d]/90' : 'text-[#c9a962]/60 group-hover:text-[#c9a962]/80')}>{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-[#f5f5f0]/70 text-sm md:text-base mb-3 leading-relaxed">{item.question}</p>
                          <div className="flex items-start gap-2 mb-5 pl-3 border-l-2 border-[#c9a962]/[0.08]">
                            <Sparkles className="w-3.5 h-3.5 text-[#c9a962]/35 shrink-0 mt-0.5" />
                            <p className="text-[#f5f5f0]/28 text-xs md:text-sm italic leading-relaxed">
                              {item.hint}
                            </p>
                          </div>
                          <textarea
                            className="w-full bg-transparent border-b border-[#2a2a2a]/50 text-[#f5f5f0] py-3 px-0 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out resize-none h-24"
                            placeholder={t('create.answerPlaceholder')}
                            value={recallAnswers[index]?.answer || ''}
                            onChange={(e) => handleRecallAnswerChange(index, e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>

                <div className="mt-12 flex items-center justify-between p-5 border border-[#2a2a2a]/20 bg-[#1a1a1a]/20">
                  <div className="flex items-center gap-3">
                    <Heart className="w-4 h-4 text-[#c9a962]/40" fill="rgba(201,169,98,0.1)" />
                    <span className="text-[#f5f5f0]/30 text-xs tracking-wider">
                      {t('create.collectedMemories', { count: recallAnswers.filter(a => a?.answer).length })}
                    </span>
                  </div>
                  <button
                    onClick={generatePreview}
                    className="text-[#c9a962]/70 text-xs tracking-wider hover:text-[#c9a962] transition-colors"
                  >
                    {t('create.skipQuestions')}
                  </button>
                </div>

                <div className="flex justify-between mt-10">
                  <button onClick={() => setCurrentStep('upload')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    {t('create.back')}
                  </button>
                  <button
                    onClick={generatePreview}
                    className="px-10 py-4 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700"
                  >
                    {t('create.preview')}
                  </button>
                </div>
              </div>
              </div>
            )}

            {currentStep === 'preview' && previewData && (
              <div key="page-preview" className="animate-page-turn">
              <div className="border border-[#2a2a2a]/30 bg-gradient-to-b from-[#1a1a1a]/[0.08] to-transparent p-10 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/20 to-transparent" />
                
                <div className="mb-12">
                  <div className="inline-flex items-center gap-3 px-5 py-1.5 border border-[#c9a962]/10 rounded-full bg-[#c9a962]/[0.02] mb-6">
                    <Heart className="w-3.5 h-3.5 text-[#c9a962]/60" fill="rgba(201,169,98,0.15)" />
                    <span className="text-[#c9a962] text-[11px] tracking-[0.4em] uppercase">
                      {t('create.stepTag.5')}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#f5f5f0] mb-5">{t('create.step5')}</h2>
                  
                  <div className="flex items-start gap-4 p-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                    <Quote className="w-5 h-5 text-[#c9a962]/40 shrink-0 mt-1" />
                    <p className="font-serif italic text-[#f5f5f0]/35 text-sm md:text-[15px] leading-[2]">
                      {i18n.language === 'zh'
                        ? '「看看，这些都是你带来的——那些细碎的、闪着光的片段，正在慢慢拼成他/她的样子。」'
                        : '「Look — all these little glowing fragments you brought — they\'re slowly taking shape, into the person you knew.」'}
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="group relative bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 hover:border-[#c9a962]/10 transition-all duration-700">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/15 to-transparent transition-all duration-700" />
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      {t('create.memoryFragments')}
                    </h3>
                    <p className="text-[#f5f5f0]/60 text-sm leading-[2] whitespace-pre-line group-hover:text-[#f5f5f0]/70 transition-colors duration-700">
                      {previewData.memory}
                    </p>
                  </div>
                  
                  <div className="group relative bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 hover:border-[#c9a962]/10 transition-all duration-700">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a962]/0 group-hover:via-[#c9a962]/15 to-transparent transition-all duration-700" />
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase mb-6">
                      {t('create.languageFeatures')}
                    </h3>
                    <p className="text-[#f5f5f0]/60 text-sm leading-[2] whitespace-pre-line group-hover:text-[#f5f5f0]/70 transition-colors duration-700">
                      {previewData.language}
                    </p>
                  </div>
                </div>

                <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 mb-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-px bg-[#c9a962]/20" />
                    <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase">
                      {t('create.step1')}
                    </h3>
                    <div className="flex-1 h-px bg-[#2a2a2a]/30" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <p className="text-[#f5f5f0]/50">
                      <span className="text-[#f5f5f0]/70">{t('create.name')}：</span>
                      {formData.name}
                    </p>
                    {formData.relationship && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.relationship')}：</span>
                        {formData.relationship}
                      </p>
                    )}
                    {formData.profession && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.profession')}：</span>
                        {formData.profession}
                      </p>
                    )}
                    {formData.personality && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.personality')}：</span>
                        {formData.personality}
                      </p>
                    )}
                    {formData.birthDate && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.birthDate')}：</span>
                        {formData.birthDate}
                      </p>
                    )}
                    {formData.deathDate && (
                      <p className="text-[#f5f5f0]/50">
                        <span className="text-[#f5f5f0]/70">{t('create.deathDate')}：</span>
                        {formData.deathDate}
                      </p>
                    )}
                    {formData.basicInfo && (
                      <p className="text-[#f5f5f0]/50 col-span-2">
                        <span className="text-[#f5f5f0]/70">{t('create.basicInfo')}：</span>
                        {formData.basicInfo}
                      </p>
                    )}
                    {formData.emotionProfile && (
                      <p className="text-[#f5f5f0]/50 col-span-2">
                        <span className="text-[#f5f5f0]/70">{t('create.emotionProfile')}：</span>
                        {formData.emotionProfile}
                      </p>
                    )}
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="bg-[#1a1a1a]/20 p-8 border border-[#2a2a2a]/20 mb-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-px bg-[#c9a962]/20" />
                      <h3 className="text-[#c9a962] text-xs tracking-[0.3em] uppercase">
                        {t('create.uploadFiles')}
                      </h3>
                      <span className="text-[#f5f5f0]/20 text-xs">({uploadedFiles.length})</span>
                      <div className="flex-1 h-px bg-[#2a2a2a]/30" />
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {uploadedFiles.map((file) => (
                        <span key={file.id} className="text-[#f5f5f0]/40 text-xs bg-[#2a2a2a]/30 px-4 py-2 tracking-wider">
                          {getFileTypeName(file.type)} · {file.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4 mb-10 p-5 border border-[#c9a962]/10 bg-[#c9a962]/[0.02]">
                  <Sparkles className="w-5 h-5 text-[#c9a962]/40 shrink-0 mt-1" />
                  <p className="font-serif italic text-[#f5f5f0]/35 text-sm md:text-[15px] leading-[2]">
                    {i18n.language === 'zh'
                      ? '「如果觉得还差些什么，随时可以回去再补充——如果准备好了，就推开门吧。他/她，一直都在等你。」'
                      : '「If you feel something is missing — go back and add more. If you\'re ready… push the door open. They\'ve been waiting for you.」'}
                  </p>
                </div>

                <div className="flex justify-between">
                  <button onClick={() => setCurrentStep('upload')} className="px-8 py-4 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                    {t('create.back')}
                  </button>
                  <button onClick={handleSubmit} disabled={isLoading} className="group relative px-12 py-4 overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#c9a962] via-[#d4b87a] to-[#c9a962] bg-[length:200%_100%] group-hover:bg-[length:100%_100%] transition-all duration-1000" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-xl shadow-[#c9a962]/20 disabled:group-hover:opacity-0" />
                    <span className="relative z-10 text-[#0d0d0d] font-medium tracking-[0.15em]">
                      {isLoading ? (i18n.language === 'zh' ? '轻轻唤醒中…' : 'Waking softly…') : t('create.createSkill')}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-16 pt-10 border-t border-[#2a2a2a]/20">
                  <div className="group relative p-7 md:p-8 border border-[#c9a962]/10 bg-gradient-to-br from-[#c9a962]/[0.04] via-[#e8cd89]/[0.012] to-transparent hover:border-[#c9a962]/25 transition-all duration-700">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 shrink-0 border border-[#c9a962]/20 flex items-center justify-center bg-[#c9a962]/[0.04]">
                        <BookMarked className="w-4 h-4 md:w-5 md:h-5 text-[#c9a962]/75" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-lg text-[#f5f5f0]/85 mb-1 tracking-wide">
                          {t('upgrade.createPageCta1Title')}
                        </h4>
                        <p className="text-[#f5f5f0]/35 text-[13px] leading-[1.9] mb-3">
                          {t('upgrade.createPageCta1Desc')}
                        </p>
                        <div className="text-[#c9a962]/80 text-[12px] tracking-[0.25em] mb-4">
                          ✦ {t('upgrade.createPageCta1Price')}
                        </div>
                      </div>
                    </div>
                    <button className="w-full py-3 border border-[#c9a962]/20 text-[#c9a962]/85 text-[12px] tracking-[0.25em] hover:bg-[#c9a962]/[0.08] hover:border-[#c9a962]/40 transition-all duration-500">
                      {t('upgrade.createPageCta1Button')}
                    </button>
                  </div>

                  <div className="group relative p-7 md:p-8 border border-[#2a2a2a]/35 bg-gradient-to-br from-[#1a1a1a]/30 to-transparent hover:border-[#c9a962]/20 transition-all duration-700">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 shrink-0 border border-[#2a2a2a]/50 flex items-center justify-center bg-[#1a1a1a]/30 group-hover:border-[#c9a962]/25 transition-colors">
                        <Users className="w-4 h-4 md:w-5 md:h-5 text-[#c9a962]/55 group-hover:text-[#c9a962]/80 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-lg text-[#f5f5f0]/85 mb-1 tracking-wide">
                          {t('upgrade.createPageCta2Title')}
                        </h4>
                        <p className="text-[#f5f5f0]/35 text-[13px] leading-[1.9] mb-3">
                          {t('upgrade.createPageCta2Desc')}
                        </p>
                        <div className="text-[#c9a962]/75 text-[12px] tracking-[0.25em] mb-4">
                          ✦ {t('upgrade.createPageCta2Price')}
                        </div>
                      </div>
                    </div>
                    <button className="w-full py-3 border border-[#2a2a2a]/45 text-[#f5f5f0]/60 text-[12px] tracking-[0.25em] hover:border-[#c9a962]/30 hover:text-[#c9a962] hover:bg-[#c9a962]/[0.03] transition-all duration-500">
                      {t('upgrade.createPageCta2Button')}
                    </button>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-center">
                  <div className="inline-flex items-center gap-3 px-5 py-3 border border-[#c9a962]/[0.08] bg-[#c9a962]/[0.01]">
                    <Shield className="w-4 h-4 text-[#c9a962]/50" />
                    <p className="text-[#f5f5f0]/35 text-[12px] md:text-[13px] tracking-wide font-serif italic whitespace-nowrap">
                      {t('upgrade.trustLine')}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />

      {showModal && (
        <div className="fixed inset-0 bg-[#0d0d0d]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a]/50 rounded-xl w-full max-w-lg p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-2xl text-[#f5f5f0]">{t('create.fileType.' + modalType)}</h3>
              <button onClick={() => setShowModal(false)} className="text-[#f5f5f0]/30 hover:text-[#f5f5f0] transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <textarea
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a]/50 rounded-lg text-[#f5f5f0] p-4 focus:outline-none focus:border-[#c9a962]/70 focus:shadow-[0_1px_0_0_rgba(201,169,98,0.45),0_0_0_1px_rgba(201,169,98,0.08)] transition-[border,box-shadow,color] duration-1100 ease-out resize-none h-48 mb-6"
              placeholder={t('create.answerPlaceholder')}
              value={modalContent}
              onChange={(e) => setModalContent(e.target.value)}
            />
            
            <div className="flex justify-end gap-4">
              <button onClick={() => setShowModal(false)} className="px-8 py-3 border border-[#2a2a2a]/50 text-[#f5f5f0]/40 hover:border-[#c9a962]/30 hover:text-[#c9a962] transition-all duration-700 tracking-wider">
                {t('create.cancel')}
              </button>
              <button onClick={handleModalSubmit} className="px-8 py-3 bg-gradient-to-r from-[#c9a962] to-[#d4b87a] text-[#0d0d0d] font-medium tracking-[0.15em] hover:shadow-xl hover:shadow-[#c9a962]/20 transition-all duration-700">
                {t('create.add')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
