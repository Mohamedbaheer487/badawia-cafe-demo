/* Badawia Café (Port Ghalib) - demo content.
   Photos: Badawia's Google Maps profile. Videos: free stock clips from Pexels (display only). Reviews: Google (translated). No prices shown: to be filled by the owner. */
const C = {
 key: 'bw',
 name: { ar: 'بدوية كافيه', en: 'Badawia Café' }, sub: { ar: 'مقهى بدوي · بورت غالب', en: 'Bedouin café · Port Ghalib' },
 title: { ar: 'بدوية كافيه | مقهى بدوي أصيل في بورت غالب', en: 'Badawia Café | An authentic Bedouin café in Port Ghalib' },
 phone: '01012176030', phoneShow: '010 1217 6030', wa: '201012176030',
 soc: [['Facebook', 'https://www.facebook.com/hanybadrawi'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Badawia+caf%C3%A9+Marsa+Alam']],
 rating: '4.9', ratingTxt: { ar: '91 تقييمًا على جوجل', en: '91 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '91', ar: 'تقييمًا من الضيوف', en: 'guest reviews' }, { v: '24h', ar: 'مفتوح طوال اليوم', en: 'Open all day' }, { v: '90%', ar: 'زبائن مصريون', en: 'local guests' }],
 marquee: { ar: ['شيشة', 'شاي بالنعناع', 'قهوة بدوي', 'كركديه', 'عصير مانجو', 'ميلك شيك', 'آيس كريم', 'موسيقى مصرية', 'على البحر'], en: ['Shisha', 'Mint tea', 'Bedouin coffee', 'Hibiscus', 'Mango juice', 'Milkshakes', 'Ice cream', 'Egyptian music', 'By the sea'] },
 hero: { mode: 'reels', v: ['lounge', 'mint', 'fruit'], cap: [{ ar: 'الجلسة', en: 'The lounge' }, { ar: 'شاي بالنعناع', en: 'Mint tea' }, { ar: 'شيشة', en: 'Shisha' }] },
 cats: [{ id: 'smoke', ar: 'الشيشة', en: 'Shisha' }, { id: 'drink', ar: 'المشروبات', en: 'Drinks' }, { id: 'night', ar: 'السهرة', en: 'The evening' }],
 services: [
  { id: 'shisha', cat: 'smoke', v: 'metal', ar: 'شيشة بدوية', en: 'Bedouin shisha',
   dAr: 'شيشة تدوم ساعات، والفحم يتجدد كلما احتجت. الضيوف يقولون إنها الأفضل في مرسى علم.', dEn: 'Shisha that lasts for hours, with fresh coals whenever you need. Guests call it the best in Marsa Alam.',
   meta: [{ ar: 'نكهات كثيرة', en: 'Many flavours' }], incAr: ['تفاحتين', 'نعناع', 'فواكه مشكّلة', 'فحم يتجدد'], incEn: ['Double apple', 'Mint', 'Mixed fruit', 'Fresh coals'] },
  { id: 'fruit', cat: 'smoke', v: 'fruit', ar: 'شيشة الفواكه', en: 'Fruit-head shisha',
   dAr: 'رأس من فاكهة طازجة لسهرة مختلفة مع الأصدقاء.', dEn: 'A head carved from fresh fruit for a different night with friends.',
   meta: [{ ar: 'للمجموعات', en: 'For groups' }], incAr: ['أناناس أو بطيخ', 'نكهة من اختيارك'], incEn: ['Pineapple or melon', 'Flavour of your choice'] },
  { id: 'tea', cat: 'drink', v: 'mint', ar: 'شاي بالنعناع الطازج', en: 'Fresh mint tea',
   dAr: 'النعناع الأخضر الطازج في كوب ساخن، كما يُشرب في الصحراء.', dEn: 'Fresh green mint in a hot glass, the way it is drunk in the desert.',
   incAr: ['نعناع طازج', 'شاي بدوي على الفحم', 'كركديه ساخن أو بارد'], incEn: ['Fresh mint', 'Bedouin tea over coals', 'Hot or iced hibiscus'] },
  { id: 'coffee', cat: 'drink', v: 'dallah', ar: 'قهوة بدوي وتركي', en: 'Bedouin & Turkish coffee',
   dAr: 'قهوة بالهيل من الدلة، أو تركي على الرملة، أو آيس كوفي محضّر في المكان.', dEn: 'Cardamom coffee from the dallah, Turkish coffee on hot sand, or an iced coffee made right here.',
   incAr: ['قهوة بالهيل', 'تركي', 'آيس كوفي'], incEn: ['Cardamom coffee', 'Turkish', 'Iced coffee'] },
  { id: 'juice', cat: 'drink', v: 'golden', ar: 'عصائر طازجة وميلك شيك', en: 'Fresh juices & milkshakes',
   dAr: 'مانجو وكركديه وليمون بالنعناع، وميلك شيك وآيس كريم محضّر يدويًا.', dEn: 'Mango, hibiscus and lemon-mint, plus handmade milkshakes and ice cream.',
   incAr: ['مانجو', 'كركديه', 'ليمون نعناع', 'ميلك شيك وآيس كريم'], incEn: ['Mango', 'Hibiscus', 'Lemon-mint', 'Milkshakes and ice cream'] },
  { id: 'group', cat: 'night', v: 'lounge', ar: 'سهرة المجموعات', en: 'Group nights',
   dAr: 'جلسة أرضية بالسجاد والوسائد لمجموعتك، مع موسيقى مصرية وشيشة وشاي.', dEn: 'Floor seating with carpets and cushions for your group, with Egyptian music, shisha and tea.',
   meta: [{ ar: 'احجز مسبقًا', en: 'Book ahead' }], incAr: ['جلسة محجوزة', 'موسيقى مصرية', 'خدمة خاصة'], incEn: ['Reserved seating', 'Egyptian music', 'Dedicated service'] },
  { id: 'beach', cat: 'night', img: 'media/g8.jpg', ar: 'جلسة على البحر', en: 'Seats by the sea',
   dAr: 'طاولات تحت المظلات على الرمل، مع نسمة البحر وصوت الموسيقى.', dEn: 'Tables under palm umbrellas on the sand, with the sea breeze and the music.',
   incAr: ['مظلات', 'إطلالة', 'هدوء'], incEn: ['Umbrellas', 'A view', 'Peace and quiet'] }
 ],
 works: [
  { v: 'lounge', ar: 'السهرة', en: 'The evening', sAr: 'إضاءة دافئة', sEn: 'Warm light' },
  { v: 'mint', ar: 'النعناع', en: 'The mint', sAr: 'طازج كل يوم', sEn: 'Fresh daily' },
  { v: 'coffee', ar: 'قهوة على الرملة', en: 'Coffee on sand', sAr: 'على مهل', sEn: 'Slowly made' },
  { v: 'metal', ar: 'التفاصيل', en: 'The details', sAr: 'شيشة نحاس', sEn: 'Brass shisha' },
  { v: 'dallah', ar: 'الدلة', en: 'The dallah', sAr: 'قهوة بالهيل', sEn: 'Cardamom coffee' },
  { v: 'camels', ar: 'روح الصحراء', en: 'The desert soul', sAr: 'بدوية', sEn: 'Badawia' }
 ],
 wall: [{ img: 'media/g5.jpg', ar: 'الجلسة البدوية', en: 'The Bedouin lounge' }, { img: 'media/g0.jpg', ar: 'بدوية ليلًا', en: 'Badawia by night' }, { img: 'media/g6.jpg', ar: 'الشاي', en: 'The tea' }, { img: 'media/g3.jpg' }, { img: 'media/g7.jpg', ar: 'الشيشة', en: 'Shisha' }, { img: 'media/g2.jpg', ar: 'العصائر', en: 'Juices' }, { img: 'media/g8.jpg', ar: 'على البحر', en: 'By the sea' }, { img: 'media/g1.jpg' }, { img: 'media/g9.jpg' }],
 why: [
  { ar: 'مصر الحقيقية', en: 'The real Egypt', dAr: 'أغلب زبائننا من أهل البلد. هنا تشعر أنك واحد منا، لا سائح.', dEn: 'Most of our guests are locals. Here you feel like one of us, not a tourist.' },
  { ar: 'شيشة تدوم', en: 'Shisha that lasts', dAr: 'الفحم يتجدد كلما احتجت، والشيشة تدوم ساعات.', dEn: 'Fresh coals whenever you need, and shisha that lasts for hours.' },
  { ar: 'كل شيء طازج', en: 'Everything fresh', dAr: 'النعناع والعصائر والميلك شيك والآيس كريم تُحضّر يدويًا في المكان.', dEn: 'Mint, juices, milkshakes and ice cream are all made by hand on site.' },
  { ar: 'يستقبلك كصديق', en: 'Welcomed like a friend', dAr: 'من الزيارة الثانية يحييك الفريق كصديق قديم.', dEn: 'By your second visit the team greets you like an old friend.' }
 ],
 reviews: [
  { n: 'Théo S.', ar: 'بدوية كافيه كانت أجمل ما في كل أمسية في مرسى علم. جئنا كل ليلة من أجل الشيشة الممتازة وأفضل شاي بالنعناع. ما يميز المكان هو الترحيب: من الزيارة الثانية يحيونك كصديق قديم.', en: 'Badawia Cafe was the highlight of every evening in Marsa Alam. We came nightly for the excellent shisha and the best fresh mint tea around. What makes it special is the welcome: by the second visit they greet you like an old friend.' },
  { n: 'Piotr K.', ar: 'مكان أحلامنا. الفريق ودود جدًا، خاصة زيزو والشيف الكبير. الجو دافئ وأصيل. الشيشة تدوم ساعات مع فحم جديد كلما احتجت، والميلك شيك والآيس كريم والآيس كوفي كلها محضّرة يدويًا.', en: 'The place of our dreams. The staff is extremely friendly, especially Zizou and the Big Chef. Cozy, authentic atmosphere. Shisha that lasts for hours with fresh coals, and the milkshakes, ice cream and iced coffee are all handmade.' },
  { n: 'Mattia B.', ar: 'نبحث دائمًا عن الأصالة، وهنا وجدناها. في آخر شارع بورت غالب وجدنا هذا المكان: صوت مصر وشكلها ورائحتها الحقيقية. 90% من الزبائن مصريون. شعرنا أننا اقتربنا من الناس.', en: 'When we travel we look for authenticity, and here you find it. At the end of the road in Port Ghalib we found this place: it sounded, looked and smelled like real Egypt. 90% locals. It felt like we connected.' },
  { n: 'Lidia G.', ar: 'داخل بدوية تنسى أنك سائح وتشعر أنك من أهل المكان. شيشة وشاي على الشاطئ مع موسيقى جميلة.', en: 'Inside Badawia you lose the sense of being a tourist and feel like a local. Shisha and tea on the beach with good music.' },
  { n: 'Nihat D.', ar: 'أصحاب المكان والعاملون طيبون جدًا، وأفضل شيشة جربتها في مرسى علم. الأسعار جيدة جدًا وشعرت أنا وزوجتي أننا في بيتنا.', en: 'Very warm-hearted people and owner, and the best shisha I tried in Marsa Alam. Very good prices, and my wife and I felt at home.' }
 ],
 visit: { addr: { ar: 'آخر شارع المارينا، بورت غالب، مرسى علم', en: 'End of the marina road, Port Ghalib, Marsa Alam' }, hours: { ar: 'مفتوح 24 ساعة', en: 'Open 24 hours' }, map: 'https://www.google.com/maps/search/?api=1&query=Badawia+caf%C3%A9+Marsa+Alam', q: '25.5343606,34.6399671' },
 form: {
  svcLabel: { ar: 'ماذا تحب أن نجهّز لك؟', en: 'What should we prepare?' }, svcReq: false,
  fields: [
   { k: 'kind', type: 'select', ar: 'نوع الحجز', en: 'Booking type', opts: [{ v: 'table', ar: 'طاولة', en: 'A table' }, { v: 'group', ar: 'سهرة مجموعة', en: 'Group night' }, { v: 'event', ar: 'مناسبة / عيد ميلاد', en: 'Celebration' }] },
   { k: 'date', type: 'date', def: 0, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['18:00', '19:00', '20:00', '21:00', '22:00', '23:00', '00:00'], ar: 'الساعة', en: 'Time' },
   { k: 'guests', type: 'number', min: 1, def: 4, ar: 'عدد الأشخاص', en: 'Guests' }
  ]
 },
 T: {
  ar: {
   slogan: 'مقهى بدوي شعبي', navFeat: 'المنيو', navBook: 'احجز جلستك', navServices: 'ما نقدمه',
   heroKick: 'آخر شارع بورت غالب', heroTitle: 'هنا تنسى أنك سائح، <em>وتصبح واحدًا منا.</em>', heroSub: 'شيشة تدوم ساعات، شاي بالنعناع الطازج، عصائر وميلك شيك محضّرة يدويًا، وموسيقى مصرية على البحر. المكان الذي يرجع إليه الضيوف كل ليلة.',
   heroCta: 'احجز جلستك', heroCta2: 'شاهد المنيو',
   svKick: 'ما نقدمه', svTitle: 'طعم الصحراء، <em>على البحر.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'الجو', wkTitle: 'سهرة <em>على مهل.</em>',
   glKick: 'من المكان', glTitle: 'صور حقيقية <em>من بدوية.</em>',
   whyKick: 'لماذا يرجع الضيوف', whyTitle: 'أكثر من مقهى، <em>بيت ثانٍ.</em>',
   rvKick: 'آراء الضيوف', rvTitle: '4.9 من <em>91 ضيفًا.</em>',
   bkKick: 'احجز', bkTitle: 'جاي مع الشلة؟ <em>نجهّز لكم الجلسة.</em>', bkSub: 'احجز طاولة أو سهرة لمجموعتك، ونرد عليك على واتساب.',
   st1: 'اختر اليوم والساعة وعدد الأشخاص', st2: 'نأكد معك على واتساب', st3: 'تعال، الشاي جاهز',
   fNotesPh: 'عيد ميلاد؟ نكهة شيشة معينة؟',
   viKick: 'تعال', viTitle: 'آخر الشارع، <em>على البحر.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة بدوية كافيه على خرائط جوجل، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات مترجمة من جوجل. المنيو بدون أسعار حتى يحددها المكان.'
  },
  en: {
   slogan: 'A local Bedouin café', navFeat: 'Menu', navBook: 'Book a table', navServices: 'What we serve',
   heroKick: 'At the end of the road, Port Ghalib', heroTitle: 'Here you stop being a tourist <em>and become one of us.</em>', heroSub: 'Shisha that lasts for hours, fresh mint tea, handmade juices and milkshakes, and Egyptian music by the sea. The place guests come back to every night.',
   heroCta: 'Book a table', heroCta2: 'See the menu',
   svKick: 'What we serve', svTitle: 'A taste of the desert, <em>by the sea.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'The mood', wkTitle: 'An evening, <em>slowly.</em>',
   glKick: 'From the café', glTitle: 'Real photos <em>from Badawia.</em>',
   whyKick: 'Why guests come back', whyTitle: 'More than a café, <em>a second home.</em>',
   rvKick: 'Reviews', rvTitle: '4.9 from <em>91 guests.</em>',
   bkKick: 'Book', bkTitle: 'Coming with friends? <em>We prepare your seats.</em>', bkSub: 'Book a table or a group night and we reply on WhatsApp.',
   st1: 'Pick the day, time and guests', st2: 'We confirm on WhatsApp', st3: 'Come in, the tea is ready',
   fNotesPh: 'Birthday? A favourite flavour?',
   viKick: 'Come over', viTitle: 'End of the road, <em>by the sea.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Badawia Café\'s Google Maps page, videos are free Pexels stock clips for display only, and reviews are translated from Google. Menu prices are left for the café to set.'
  }
 },
 crm: {
  prefix: 'BW', start: 400, money: false,
  item: { ar: 'طلب', en: 'order' },
  flow: [{ id: 'new', ar: 'جديد', en: 'New' }, { id: 'prep', ar: 'يتحضّر', en: 'Preparing' }, { id: 'served', ar: 'على الطاولة', en: 'Served' }, { id: 'paid', ar: 'تم الدفع', en: 'Paid' }],
  doneId: 'paid', lostId: 'cancel', lost: { ar: 'ملغي', en: 'Cancelled' },
  kpi: ['new', 'prep', 'served'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'حجوزات الليلة' : 'Bookings tonight', I.filter(j => j.date === DB.off(0) && j.kind !== 'order' && j.status !== 'cancel').length]],
  sources: ['walkin', 'website', 'whatsapp', 'facebook', 'google', 'hotel', 'repeat'],
  fields: [
   { k: 'kind', type: 'select', ar: 'النوع', en: 'Type', card: true, opts: [{ v: 'order', ar: 'طلب طاولة', en: 'Table order' }, { v: 'table', ar: 'حجز طاولة', en: 'Table booking' }, { v: 'group', ar: 'سهرة مجموعة', en: 'Group night' }, { v: 'event', ar: 'مناسبة', en: 'Celebration' }] },
   { k: 'table', ar: 'الطاولة', en: 'Table', card: true, icon: '🪑 ' },
   { k: 'guests', type: 'number', ar: 'الأشخاص', en: 'Guests', card: true, icon: '👥 ' },
   { k: 'items', type: 'textarea', ar: 'الطلبات', en: 'Items', full: true },
   { k: 'staff', type: 'select', ar: 'المسؤول', en: 'Staff', opts: [{ v: '', ar: '—', en: '—' }, { v: 'zizou', ar: 'زيزو', en: 'Zizou' }, { v: 'chef', ar: 'الشيف', en: 'The Chef' }, { v: 'hany', ar: 'هاني', en: 'Hany' }] }
  ],
  blank: { kind: 'order', source: 'walkin' },
  line: (j, h) => (j.kind === 'order' ? (j.items || h.svN(j)) : h.fv(j, 'kind') + (j.guests ? ' · ' + j.guests + (h.lang === 'ar' ? ' أشخاص' : ' guests') : '')),
  agendaLine: (j, h) => [h.fv(j, 'kind'), j.guests && (j.guests + (h.lang === 'ar' ? ' أشخاص' : ' guests')), j.table && ((h.lang === 'ar' ? 'طاولة ' : 'Table ') + j.table)].filter(Boolean).join(' · '),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الحجز', en: 'Confirm', text: `أهلًا ${j.name}، حجزك في بدوية كافيه متأكد ${h.fmtD(j.date)} الساعة ${j.time || ''} لـ ${j.guests || ''} أشخاص. مستنيينك.` },
   { ar: 'الطاولة جاهزة', en: 'Table ready', text: `أهلًا ${j.name}، الجلسة جاهزة والشاي على النار. نورتونا.` }
  ] : [
   { ar: 'تأكيد الحجز', en: 'Confirm', text: `Hello ${j.name}, your table at Badawia Café is booked for ${h.fmtD(j.date)} at ${j.time || ''}, ${j.guests || ''} guests. See you!` },
   { ar: 'الطاولة جاهزة', en: 'Table ready', text: `Hello ${j.name}, your seats are ready and the tea is on. Welcome!` }
  ],
  follow: { days: 1, ar: 'شكر وطلب تقييم', en: 'Thank + review', msg: (j, h) => `${h && h.lang === 'en' ? 'Thank you for visiting Badawia Café!' : 'شكرًا إنك زرت بدوية كافيه!'} https://www.google.com/maps/search/?api=1&query=Badawia+caf%C3%A9+Marsa+Alam` },
  print: { ar: 'فاتورة', en: 'Bill' },
  T: {
   ar: { newItem: '+ طلب جديد', v_board: 'الطلبات', s_board: 'من الطلب للطاولة للدفع', v_agenda: 'حجوزات الليلة', s_agenda: 'الطاولات المحجوزة بالساعة', needReply: 'طلبات جديدة', bySvc: 'الأكثر طلبًا', d_info: 'الطلب', total: 'الحساب', v_follow: 'شكر الضيوف', s_follow: 'رسالة شكر وطلب تقييم بعد الزيارة' },
   en: { newItem: '+ New order', v_board: 'Orders', s_board: 'From order to table to paid', v_agenda: 'Tonight', s_agenda: 'Booked tables by time', needReply: 'New orders', d_info: 'Order', total: 'Bill', v_follow: 'Thank guests' }
  },
  seed: [
   { name: 'Table 4 · Théo', phone: '33612345678', kind: 'order', table: '4', guests: 2, items: '2 shisha mint, 2 mint tea', services: ['shisha', 'tea'], d: 0, time: '21:10', status: 'served', source: 'walkin', total: 0, paid: 0, staff: 'zizou' },
   { name: 'Table 7', phone: '01011112222', kind: 'order', table: '7', guests: 4, items: '1 fruit shisha, 4 mango juice', services: ['fruit', 'juice'], d: 0, time: '21:25', status: 'prep', source: 'walkin', staff: 'chef' },
   { name: 'Beach 2', phone: '01022223333', kind: 'order', table: 'B2', guests: 3, items: '3 Turkish coffee, 1 milkshake', services: ['coffee', 'juice'], d: 0, time: '21:32', status: 'new', source: 'website' },
   { name: 'Mahmoud Adel', phone: '01055556666', kind: 'group', guests: 10, d: 0, time: '22:00', status: 'prep', services: ['group', 'shisha', 'tea'], source: 'whatsapp', notes: 'Football match night' },
   { name: 'Piotr & friends', phone: '48601234000', kind: 'table', guests: 6, d: 1, time: '20:00', status: 'new', services: ['beach', 'shisha'], source: 'website', notes: 'Birthday of Kasia' },
   { name: 'Sara Hassan', phone: '01277778888', kind: 'event', guests: 15, d: 2, time: '21:00', status: 'prep', services: ['group', 'juice'], source: 'facebook', notes: 'Engagement celebration, needs music' },
   { name: 'Table 1 · Nihat', phone: '491701231231', kind: 'order', table: '1', guests: 2, items: '2 double apple shisha, 2 hibiscus', services: ['shisha', 'tea'], d: 0, time: '20:40', status: 'paid', source: 'repeat', total: 0, paid: 0 },
   { name: 'Mattia B.', phone: '393441234567', kind: 'order', table: '5', guests: 2, items: '1 shisha, 2 mint tea', services: ['shisha', 'tea'], d: -1, time: '23:00', status: 'paid', source: 'walkin' },
   { name: 'Lidia G.', phone: '79161234567', kind: 'order', table: 'B1', guests: 2, items: '2 shisha, 2 iced coffee', services: ['shisha', 'coffee'], d: -2, time: '22:00', status: 'paid', source: 'google', fu: 1 }
  ]
 }
};
