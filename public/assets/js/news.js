/* ==========================================================================
   YOUR NEWS — editorial data
   --------------------------------------------------------------------------
   Sections, authors, stories, videos and photo stories all live here.
   Every story carries Bangla and English copy. Images are loaded straight
   from Unsplash's CDN (see assets/CREDITS.md). No fetch, no build step.
   ========================================================================== */

(function () {
  'use strict';

  function image(id, width) {
    return 'https://images.unsplash.com/photo-' + id +
      '?auto=format&fit=crop&w=' + (width || 1400) + '&q=80';
  }

  function resize(url, width) {
    if (!url) return '/assets/img/fallback.svg';
    if (url.indexOf('images.unsplash.com') === -1) return url;
    return url.replace(/([?&])w=\d+/, '$1w=' + width);
  }

  /* ---------------------------------------------------------------------
     SECTIONS
     id      used in section.html?s=<id>, article links and CSS accents
     name    English label; nameBn is the Bangla label
     color   light-theme accent (hex); colorDark is used by the dark theme
     blurb   shown on the section index and section header
     --------------------------------------------------------------------- */
  var sections = [
    { id: 'national', name: 'National', nameBn: 'জাতীয়', color: '#D90429', colorDark: '#FF6B78', blurb: 'Dhaka, the districts and the everyday life between them.', blurbBn: 'ঢাকা, জেলা ও তার মাঝের দৈনন্দিন জীবন।' },
    { id: 'politics', name: 'Politics', nameBn: 'রাজনীতি', color: '#6D28D9', colorDark: '#B99CFF', blurb: 'Power, policy and the arguments that shape the country.', blurbBn: 'ক্ষমতা, নীতি আর দেশ গড়ার বিতর্ক।' },
    { id: 'economy', name: 'Economy', nameBn: 'অর্থনীতি', color: '#0F766E', colorDark: '#5EEAD4', blurb: 'Markets, money, trade and the household budget.', blurbBn: 'বাজার, টাকা, বাণিজ্য ও সংসারের হিসাব।' },
    { id: 'international', name: 'International', nameBn: 'আন্তর্জাতিক', color: '#1D4ED8', colorDark: '#93B4FF', blurb: 'The world beyond the border, explained.', blurbBn: 'সীমান্তের ওপারের পৃথিবী, সহজ ভাষায়।' },
    { id: 'sports', name: 'Sports', nameBn: 'খেলা', color: '#15803D', colorDark: '#86EFAC', blurb: 'Cricket, football and the people who play them.', blurbBn: 'ক্রিকেট, ফুটবল আর যারা খেলে।' },
    { id: 'entertainment', name: 'Entertainment', nameBn: 'বিনোদন', color: '#BE185D', colorDark: '#F9A8D4', blurb: 'Film, music, food and the culture we share.', blurbBn: 'সিনেমা, সংগীত, খাবার ও আমাদের সংস্কৃতি।' },
    { id: 'technology', name: 'Technology', nameBn: 'প্রযুক্তি', color: '#4338CA', colorDark: '#A5B4FC', blurb: 'The tools changing how Bangladesh works and lives.', blurbBn: 'বাংলাদেশের কাজ ও জীবন বদলে দেওয়া প্রযুক্তি।' },
    { id: 'opinion', name: 'Opinion', nameBn: 'মতামত', color: '#475569', colorDark: '#CBD5E1', blurb: 'Argument, analysis and the view from the ground.', blurbBn: 'যুক্তি, বিশ্লেষণ আর মাঠের দৃষ্টি।' }
  ];

  /* ---------------------------------------------------------------------
     AUTHORS
     photo can be an Unsplash portrait, your own CDN URL, or an initials
     image. The article page, opinion cards and bylines read from here.
     --------------------------------------------------------------------- */
  var authors = [
    { id: 'a1', name: 'Raihan Kabir', nameBn: 'রায়হান কবির', photo: 'https://i.pravatar.cc/160?img=12', role: 'Senior reporter', roleBn: 'জ্যেষ্ঠ প্রতিবেদক', bio: 'Raihan covers Dhaka city, transport and the weather that keeps reshaping both.', bioBn: 'রায়হান ঢাকা শহর, যোগাযোগ ও আবহাওয়ার পরিবর্তন নিয়ে কাজ করেন।' },
    { id: 'a2', name: 'Nusrat Jahan', nameBn: 'নুসরাত জাহান', photo: 'https://i.pravatar.cc/160?img=45', role: 'Economy editor', roleBn: 'অর্থনীতি সম্পাদক', bio: 'Nusrat writes about banking, prices and how macroeconomic decisions reach the kitchen table.', bioBn: 'নুসরাত ব্যাংক, দাম ও অর্থনৈতিক সিদ্ধান্ত রান্নাঘরে কীভাবে পৌঁছায় তা লেখেন।' },
    { id: 'a3', name: 'Tanvir Hasan', nameBn: 'তানভীর হাসান', photo: 'https://i.pravatar.cc/160?img=32', role: 'Political correspondent', roleBn: 'রাজনৈতিক প্রতিবেদক', bio: 'Tanvir has covered parliament and local government for more than a decade.', bioBn: 'দীর্ঘ এক দশকের বেশি সময় ধরে সংসদ ও স্থানীয় সরকার কভার করছেন তানভীর।' },
    { id: 'a4', name: 'Faria Islam', nameBn: 'ফারিয়া ইসলাম', photo: 'https://i.pravatar.cc/160?img=47', role: 'International desk', roleBn: 'আন্তর্জাতিক ডেস্ক', bio: 'Faria reports on climate diplomacy, trade routes and South Asia’s place in the world.', bioBn: 'ফারিয়া জলবায়ু কূটনীতি, বাণিজ্য পথ ও বিশ্বে দক্ষিণ এশিয়ার অবস্থান নিয়ে লেখেন।' },
    { id: 'a5', name: 'Sadia Rahman', nameBn: 'সাদিয়া রহমান', photo: 'https://i.pravatar.cc/160?img=5', role: 'Sports reporter', roleBn: 'ক্রীড়া প্রতিবেদক', bio: 'Sadia follows the national teams, the domestic leagues and the money behind them.', bioBn: 'সাদিয়া জাতীয় দল, ঘরোয়া লিগ ও এর পেছনের অর্থ নিয়ে কাজ করেন।' },
    { id: 'a6', name: 'Arif Mahmud', nameBn: 'আরিফ মাহমুদ', photo: 'https://i.pravatar.cc/160?img=60', role: 'Technology editor', roleBn: 'প্রযুক্তি সম্পাদক', bio: 'Arif writes about connectivity, start-ups and the policy that decides who gets online.', bioBn: 'আরিফ কানেক্টিভিটি, স্টার্টআপ ও কে অনলাইনে আসবে সে নীতি নিয়ে লেখেন।' },
    { id: 'a7', name: 'Mehzabin Chowdhury', nameBn: 'মেহজাবিন চৌধুরী', photo: 'https://i.pravatar.cc/160?img=15', role: 'Culture & entertainment', roleBn: 'বিনোদন ও সংস্কৃতি', bio: 'Mehzabin covers film, music and the food culture that holds Old Dhaka together.', bioBn: 'মেহজাবিন সিনেমা, সংগীত আর পুরান ঢাকাকে ধরে রাখা খাদ্যসংস্কৃতি নিয়ে লেখেন।' },
    { id: 'a8', name: 'Shafiq Ahmed', nameBn: 'শফিক আহমেদ', photo: 'https://i.pravatar.cc/160?img=68', role: 'Opinion editor', roleBn: 'মতামত সম্পাদক', bio: 'Shafiq writes on cities, labour and the quiet systems that decide how people live.', bioBn: 'শফিক শহর, শ্রম ও মানুষের জীবন ঠিক করে দেওয়া নীরব ব্যবস্থা নিয়ে লেখেন।' }
  ];

  /* ---------------------------------------------------------------------
     ARTICLES (40 sample stories)
     Required: id, sectionId, title, titleBn, subtitle, subtitleBn, cover,
     authorId, publishedAt, readMinutes, body.
     body blocks: { type:'p'|'h2'|'quote'|'image', text, textBn, cite,
     citeBn, src, caption }
     Flags: breaking (ticker), lead (front-page lead), views (most read).
     --------------------------------------------------------------------- */
  var articles = [
    {
      id: 'nw-001',
      sectionId: 'national',
      title: 'Overnight rain floods parts of Dhaka; 94mm recorded in 12 hours',
      titleBn: 'ভোরের প্রবল বৃষ্টিতে রাজধানীর নিম্নাঞ্চল প্লাবিত, ১২ ঘণ্টায় ৯৪ মিলিমিটার',
      subtitle: 'Waterlogging crippled traffic in Mirpur, Mohakhali and Jatrabari. The met office warns of more showers through Saturday.',
      subtitleBn: 'মিরপুর, মোহাখালী ও যাত্রাবাড়ীতে সড়কে পানি জমে যান চলাচল ব্যাহত। শনিবার পর্যন্ত বৃষ্টি চলতে পারে বলে আবহাওয়া অফিস জানিয়েছে।',
      cover: image('1547683905-f686c993aae5', 1600),
      caption: 'Commuters wade through a flooded road in the capital after overnight rain.',
      captionBn: 'ভোরের বৃষ্টির পর রাজধানীর একটি সড়কে পানির মধ্য দিয়ে যাত্রীরা।',
      credit: 'Unsplash',
      authorId: 'a1',
      publishedAt: '2026-11-14T09:30:00+06:00',
      updatedAt: '2026-11-14T10:15:00+06:00',
      readMinutes: 5,
      tags: ['Dhaka', 'Weather', 'Waterlogging'],
      tagsBn: ['ঢাকা', 'আবহাওয়া', 'জলাবদ্ধতা'],
      breaking: true,
      lead: true,
      views: 48210,
      body: [
        { type: 'p', text: 'Rain that began at 2am on Friday did not stop until 8am. The meteorological department recorded 94 millimetres in 12 hours — the highest single-day total in Dhaka so far this month.', textBn: 'শুক্রবার রাত ২টা থেকে শুরু হওয়া বৃষ্টি সকাল ৮টা পর্যন্ত থামেনি। আবহাওয়া অধিদপ্তরের তথ্য অনুযায়ী ঢাকায় ১২ ঘণ্টায় ৯৪ মিলিমিটার বৃষ্টি হয়েছে, যা এ মাসে এক দিনে সর্বোচ্চ।' },
        { type: 'p', text: 'Knee-deep water collected on roads in Mirpur-1, Kazipara, Mohammadpur, Mohakhali and Jatrabari. Morning commuters paid double for rickshaws and CNGs, and several schools opened late.', textBn: 'মিরপুর-১, কাজীপাড়া, মোহাম্মদপুর, মোহাখালী ও যাত্রাবাড়ীর কয়েকটি সড়কে হাঁটুপানি জমে যায়। সকালের অফিসগামীরা রিকশা ও সিএনজির ভাড়া দ্বিগুণ দিতে বাধ্য হন। কয়েকটি স্কুল দেরিতে খোলে।' },
        { type: 'h2', text: 'The drains are still unfinished', textBn: 'ড্রেনের কাজ এখনো শেষ হয়নি' },
        { type: 'p', text: 'A Dhaka North City Corporation team pumped water in Mirpur through the morning. An engineer, speaking on condition of anonymity, said work on two storm-water lines is still incomplete and will not finish before December.', textBn: 'সকাল থেকে মিরপুরে পানি সরানোর কাজ করেছে ঢাকা উত্তর সিটি করপোরেশনের একটি দল। নাম প্রকাশ না করার শর্তে এক প্রকৌশলী বলেন, দুটি বৃষ্টির পানির লাইনের কাজ এখনো শেষ হয়নি এবং ডিসেম্বরের আগে শেষ হবে না।' },
        { type: 'quote', text: 'Every year it is the same story. The water goes down, the cause stays.', textBn: 'প্রতি বছর একই গল্প। পানি নামে, কিন্তু কারণটা থেকে যায়।', cite: 'Rubina Akter, a Mirpur resident', citeBn: 'রুবিনা আক্তার, মিরপুরের বাসিন্দা' }
      ]
    },
    {
      id: 'nw-002',
      sectionId: 'national',
      title: "Dhaka's air turns 'unhealthy' as winter settles in",
      titleBn: 'শীত ঘনিয়ে আসতেই ঢাকার বাতাস ‘অস্বাস্থ্যকর’',
      subtitle: 'The air quality index crossed 180 on Saturday morning. Experts point to construction dust and brick kilns.',
      subtitleBn: 'শনিবার সকালে বায়ুমানের সূচক ১৮০ ছাড়ায়। নির্মাণের ধুলা ও ইটভাটাকে প্রধান কারণ বলছেন বিশেষজ্ঞরা।',
      cover: image('1541888946425-d81bb19240f5', 1400),
      caption: 'A dense city skyline under a hazy morning sky.',
      captionBn: 'ধোঁয়াশাপূর্ণ সকালে ঘনবসতিপূর্ণ শহরের স্কাইলাইন।',
      credit: 'Unsplash',
      authorId: 'a1',
      publishedAt: '2026-11-14T09:10:00+06:00',
      updatedAt: '2026-11-14T09:10:00+06:00',
      readMinutes: 4,
      tags: ['Air quality', 'Health', 'Dhaka'],
      tagsBn: ['বায়ুমান', 'স্বাস্থ্য', 'ঢাকা'],
      breaking: false,
      lead: false,
      views: 21400,
      body: [
        { type: 'p', text: 'Dhaka’s air quality index reached 183 at 9am on Saturday, a level the US Environmental Protection Agency classifies as unhealthy for everyone. The reading was 156 in the same hour a week ago.', textBn: 'শনিবার সকাল ৯টায় ঢাকার বায়ুমানের সূচক দাঁড়ায় ১৮৩-এ, যা সবার জন্য অস্বাস্থ্যকর। এক সপ্তাহ আগে একই সময়ে সূচক ছিল ১৫৬।' },
        { type: 'h2', text: 'Children and older residents at risk', textBn: 'ঝুঁকিতে শিশু ও বয়স্করা' },
        { type: 'p', text: 'Doctors at two city hospitals said they had seen more patients with coughing and breathing difficulty since Friday. The environment department has asked construction sites to cover stockpiles and spray water twice a day.', textBn: 'শহরের দুটি হাসপাতালের চিকিৎসকরা বলছেন, শুক্রবার থেকে কাশি ও শ্বাসকষ্ট নিয়ে রোগী বেড়েছে। পরিবেশ অধিদপ্তর নির্মাণসাইটগুলোকে মালামাল ঢেকে রাখতে ও দিনে দুবার পানি ছিটাতে বলেছে।' },
        { type: 'quote', text: 'Winter makes the problem visible, but the dust is there all year. We are measuring the symptom, not the cause.', textBn: 'শীতে সমস্যাটা চোখে পড়ে, কিন্তু ধুলা সারা বছরই থাকে। আমরা কারণ নয়, উপসর্গ মাপছি।', cite: 'Dr Ayesha Siddiqua, chest specialist', citeBn: 'ডা. আয়েশা সিদ্দিকা, বুকের রোগ বিশেষজ্ঞ' }
      ]
    },
    {
      id: 'nw-003',
      sectionId: 'national',
      title: 'Relief train reaches Sylhet with 900 tonnes of aid',
      titleBn: 'সিলেটে ত্রাণ নিয়ে পৌঁছাল ৯০০ টন সহায়তা',
      subtitle: 'The second consignment left Kamalapur on Wednesday night; district officials are distributing it in five upazilas.',
      subtitleBn: 'দ্বিতীয় চালান বুধবার রাতে কমলাপুর থেকে ছেড়ে যায়; পাঁচ উপজেলায় বিতরণ করছে জেলা প্রশাসন।',
      cover: image('1474487548417-781cb71495f3', 1400),
      caption: 'A relief train heads north with food and dry shelter material.',
      captionBn: 'খাদ্য ও শুকনো আশ্রয়সামগ্রী নিয়ে উত্তরের পথে ত্রাণ ট্রেন।',
      credit: 'Unsplash',
      authorId: 'a1',
      publishedAt: '2026-11-13T18:00:00+06:00',
      updatedAt: '2026-11-13T21:30:00+06:00',
      readMinutes: 3,
      tags: ['Flood', 'Sylhet', 'Relief'],
      tagsBn: ['বন্যা', 'সিলেট', 'ত্রাণ'],
      breaking: false,
      lead: false,
      views: 11800,
      body: [
        { type: 'p', text: 'A train carrying 900 tonnes of rice, lentils, saline and tarpaulin reached Sylhet at dawn on Thursday, nine hours after leaving Kamalapur. It is the second consignment sent by the district administration this week.', textBn: 'কমলাপুর থেকে ছাড়ার নয় ঘণ্টা পর বৃহস্পতিবার ভোরে সিলেটে পৌঁছায় ৯০০ টন চাল, ডাল, স্যালাইন ও ত্রিপল নিয়ে ট্রেনটি। এ সপ্তাহে জেলা প্রশাসনের পাঠানো এটি দ্বিতীয় চালান।' },
        { type: 'h2', text: 'Distribution in five upazilas', textBn: 'পাঁচ উপজেলায় বিতরণ' },
        { type: 'p', text: 'Officials said 6,400 families in Companiganj, Gowainghat, Jaintiapur, Kanaighat and Zakiganj will receive the first round of supplies. A third train is scheduled for Saturday, depending on water levels.', textBn: 'কোম্পানীগঞ্জ, গোয়াইনঘাট, জৈন্তাপুর, কানাইঘাট ও জকিগঞ্জের ৬ হাজার ৪০০ পরিবারকে প্রথম ধাপের সামগ্রী দেওয়া হবে। পানির উচ্চতার ওপর নির্ভর করে শনিবার তৃতীয় ট্রেন ছাড়বে।' },
        { type: 'quote', text: 'The water is going down slowly, but the need is not. Dry food and shelter material are still the first priority.', textBn: 'পানি ধীরে নামছে, কিন্তু প্রয়োজন কমছে না। শুকনো খাবার ও আশ্রয়সামগ্রীই এখন প্রথম অগ্রাধিকার।', cite: 'A district relief officer', citeBn: 'জেলার এক ত্রাণ কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-004',
      sectionId: 'national',
      title: 'Dhaka bus fares rise by Tk3 from Sunday',
      titleBn: 'রোববার থেকে ঢাকার বাস ভাড়া ৩ টাকা বাড়ছে',
      subtitle: 'The owners’ association cites fuel and maintenance costs. Commuters say the service has not improved.',
      subtitleBn: 'জ্বালানি ও রক্ষণাবেক্ষণ খরচের কথা বলছে মালিক সমিতি। যাত্রীরা বলছেন, সেবার মান বাড়েনি।',
      cover: image('1544620347-c4fd4a3d5957', 1400),
      caption: 'A city bus picks up passengers after dusk.',
      captionBn: 'সন্ধ্যার পর যাত্রী তুলছে একটি সিটি বাস।',
      credit: 'Unsplash',
      authorId: 'a1',
      publishedAt: '2026-11-13T15:20:00+06:00',
      updatedAt: '2026-11-13T15:20:00+06:00',
      readMinutes: 3,
      tags: ['Transport', 'Dhaka', 'Cost of living'],
      tagsBn: ['যোগাযোগ', 'ঢাকা', 'জীবনযাত্রার খরচ'],
      breaking: false,
      lead: false,
      views: 15600,
      body: [
        { type: 'p', text: 'Bus fares in the Dhaka metropolitan area will rise by Tk3 from Sunday, the transport owners’ association announced on Thursday. The minimum fare will go from Tk10 to Tk13 and the per-kilometre rate from Tk2.15 to Tk2.45.', textBn: 'রোববার থেকে ঢাকা মহানগরীতে বাস ভাড়া ৩ টাকা বাড়বে বলে বৃহস্পতিবার জানিয়েছে পরিবহন মালিক সমিতি। ন্যূনতম ভাড়া ১০ টাকা থেকে ১৩ টাকা এবং প্রতি কিলোমিটার ২ টাকা ১৫ পয়সা থেকে ২ টাকা ৪৫ পয়সা হবে।' },
        { type: 'h2', text: 'Passengers ask for a reason', textBn: 'কারণ জানতে চান যাত্রীরা' },
        { type: 'p', text: 'At Gabtoli and Motijheel terminals, commuters said buses were often late, overcrowded or missing route boards. “We are paying more for the same journey,” said Shahana Begum, who travels from Mirpur to Motijheel five days a week.', textBn: 'গাবতলী ও মতিঝিল টার্মিনালে যাত্রীরা বলেছেন, বাস প্রায়ই দেরি করে, ভিড় থাকে এবং রুটের বোর্ড নেই। “একই যাত্রার জন্য বেশি টাকা দিতে হচ্ছে,” বলেছেন মিরপুর থেকে মতিঝিলে সপ্তাহে পাঁচ দিন যাওয়া শাহানা বেগম।' },
        { type: 'quote', text: 'A fare rise should come with a timetable people can trust. Right now we have neither.', textBn: 'ভাড়া বাড়লে ভরসার মতো সময়সূচিও থাকা উচিত। এখন দুটোর কোনোটাই নেই।', cite: 'Shahana Begum, commuter', citeBn: 'শাহানা বেগম, যাত্রী' }
      ]
    },
    {
      id: 'nw-005',
      sectionId: 'national',
      title: 'Police recover 42 stolen motorcycles in Dhaka raid',
      titleBn: 'ঢাকায় অভিযানে ৪২টি চোরাই মোটরসাইকেল উদ্ধার',
      subtitle: 'Three people were arrested in Jatrabari; the gang allegedly sold bikes with altered engine numbers.',
      subtitleBn: 'যাত্রাবাড়ীতে তিনজনকে গ্রেপ্তার করা হয়েছে; ইঞ্জিন নম্বর বদলে বাইক বিক্রি করত চক্রটি।',
      cover: image('1453873531674-2151bcd01707', 1400),
      caption: 'Police vehicles outside a Dhaka station after the raid.',
      captionBn: 'অভিযানের পর ঢাকার একটি থানার বাইরে পুলিশের গাড়ি।',
      credit: 'Unsplash',
      authorId: 'a1',
      publishedAt: '2026-11-13T12:05:00+06:00',
      updatedAt: '2026-11-13T12:05:00+06:00',
      readMinutes: 2,
      tags: ['Crime', 'Dhaka', 'Police'],
      tagsBn: ['অপরাধ', 'ঢাকা', 'পুলিশ'],
      breaking: false,
      lead: false,
      views: 9400,
      body: [
        { type: 'p', text: 'Detectives recovered 42 stolen motorcycles from a warehouse in Jatrabari on Wednesday night and arrested three men, police said. The bikes were reportedly being prepared for resale with new number plates.', textBn: 'বুধবার রাতে যাত্রাবাড়ীর একটি গুদাম থেকে ৪২টি চোরাই মোটরসাইকেল উদ্ধার করে গোয়েন্দা পুলিশ; তিনজনকে গ্রেপ্তার করা হয়েছে। নতুন নম্বর প্লেট লাগিয়ে বাইকগুলো বিক্রির প্রস্তুতি চলছিল বলে জানা গেছে।' },
        { type: 'h2', text: 'How the gang worked', textBn: 'চক্রটি যেভাবে কাজ করত' },
        { type: 'p', text: 'According to the case statement, the group stole bikes from shopping centres and residential lanes, then replaced engine and chassis numbers before selling them in nearby districts. Police are looking for two more suspects.', textBn: 'মামলার বিবরণ অনুযায়ী, চক্রটি শপিং সেন্টার ও আবাসিক গলি থেকে বাইক চুরি করে, ইঞ্জিন ও চেসিস নম্বর বদলে পাশের জেলায় বিক্রি করত। আরও দুই সন্দেহভাজনের খোঁজ চলছে।' },
        { type: 'quote', text: 'Buyers should always check the engine and chassis numbers against the registration papers.', textBn: 'ক্রেতাদের উচিত রেজিস্ট্রেশন কাগজের সঙ্গে ইঞ্জিন ও চেসিস নম্বর মিলিয়ে দেখা।', cite: 'A detective at the Dhaka Metropolitan Police', citeBn: 'ঢাকা মেট্রোপলিটন পুলিশের এক গোয়েন্দা কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-006',
      sectionId: 'politics',
      title: 'Parliament passes revised budget with higher revenue target',
      titleBn: 'সংশোধিত বাজেট পাস, রাজস্ব লক্ষ্যমাত্রা বাড়ল',
      subtitle: 'Officials say the extra Tk12,000 crore will come from VAT digitisation and import duties.',
      subtitleBn: 'অতিরিক্ত ১২ হাজার কোটি টাকা আসবে ভ্যাট ডিজিটালাইজেশন ও আমদানি শুল্ক থেকে বলে জানিয়েছেন কর্মকর্তারা।',
      cover: image('1529107386315-e1a2ed48a620', 1400),
      caption: 'The legislative chamber during a budget session.',
      captionBn: 'বাজেট অধিবেশনে আইনসভার কক্ষ।',
      credit: 'Unsplash',
      authorId: 'a3',
      publishedAt: '2026-11-14T08:00:00+06:00',
      updatedAt: '2026-11-14T09:20:00+06:00',
      readMinutes: 5,
      tags: ['Parliament', 'Budget', 'Economy'],
      tagsBn: ['সংসদ', 'বাজেট', 'অর্থনীতি'],
      breaking: true,
      lead: false,
      views: 33100,
      body: [
        { type: 'p', text: 'Parliament passed the revised national budget on Saturday morning, raising the revenue target by Tk12,000 crore while keeping the overall expenditure estimate almost unchanged.', textBn: 'শনিবার সকালে সংশোধিত জাতীয় বাজেট পাস হয়েছে। মোট ব্যয় প্রায় অপরিবর্তিত রেখে রাজস্ব লক্ষ্যমাত্রা ১২ হাজার কোটি টাকা বাড়ানো হয়েছে।' },
        { type: 'h2', text: 'Where the extra money will come from', textBn: 'অতিরিক্ত টাকা আসবে কোথা থেকে' },
        { type: 'p', text: 'A finance ministry official said an expanded VAT digitisation drive and higher import duties on luxury goods would account for most of the increase. Social protection spending is up by Tk3,200 crore, mainly for cash transfers in flood-affected districts.', textBn: 'অর্থ মন্ত্রণালয়ের এক কর্মকর্তা জানান, রাজস্বের বড় অংশ আসবে সম্প্রসারিত ভ্যাট ডিজিটালাইজেশন ও বিলাসী পণ্যের আমদানি শুল্ক থেকে। সামাজিক সুরক্ষা ব্যয় বেড়েছে ৩ হাজার ২০০ কোটি টাকা, মূলত বন্যাকবলিত জেলার নগদ সহায়তায়।' },
        { type: 'quote', text: 'The target is ambitious but not impossible if the digitisation timetable holds. The risk is always implementation.', textBn: 'ডিজিটালাইজেশনের সময়সূচি ঠিক থাকলে লক্ষ্যমাত্রা উচ্চাকাঙ্ক্ষী হলেও অসম্ভব নয়। ঝুঁকি সবসময় বাস্তবায়নে।', cite: 'A senior finance ministry official', citeBn: 'অর্থ মন্ত্রণালয়ের এক জ্যেষ্ঠ কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-007',
      sectionId: 'politics',
      title: 'Opposition demands independent inquiry into procurement',
      titleBn: 'ক্রয় অনিয়মে স্বাধীন তদন্ত দাবি বিরোধীর',
      subtitle: 'A parliamentary watchdog has asked the government to publish contracts awarded over the past 18 months.',
      subtitleBn: 'গত ১৮ মাসে দেওয়া সব চুক্তি প্রকাশের দাবি জানিয়েছে সংসদীয় পর্যবেক্ষণ কমিটি।',
      cover: image('1552664730-d307ca884978', 1400),
      caption: 'A meeting at the parliament building complex.',
      captionBn: 'সংসদ ভবন কমপ্লেক্সে একটি বৈঠক।',
      credit: 'Unsplash',
      authorId: 'a3',
      publishedAt: '2026-11-13T20:10:00+06:00',
      updatedAt: '2026-11-13T20:10:00+06:00',
      readMinutes: 4,
      tags: ['Politics', 'Procurement', 'Parliament'],
      tagsBn: ['রাজনীতি', 'ক্রয়', 'সংসদ'],
      breaking: false,
      lead: false,
      views: 17200,
      body: [
        { type: 'p', text: 'Opposition lawmakers on Thursday demanded an independent inquiry into public procurement, alleging that several large contracts were awarded without competitive bidding. The government rejected the claim and said the process followed the law.', textBn: 'বৃহস্পতিবার কয়েকটি বড় চুক্তিতে প্রতিযোগিতামূলক দরপত্র ছাড়া অনুমোদন দেওয়ার অভিযোগ তুলে স্বাধীন তদন্ত দাবি করেছেন বিরোধী আইনপ্রণেতারা। সরকার অভিযোগ নাকচ করে বলেছে, প্রক্রিয়া আইন অনুযায়ী হয়েছে।' },
        { type: 'h2', text: 'A request for transparency', textBn: 'স্বচ্ছতার অনুরোধ' },
        { type: 'p', text: 'A parliamentary standing committee has asked the finance and planning ministries to publish all contracts above Tk50 crore signed since May last year, including the evaluation reports and the names of the bidding firms.', textBn: 'সংসদীয় স্থায়ী কমিটি অর্থ ও পরিকল্পনা মন্ত্রণালয়কে গত মে থেকে ৫০ কোটি টাকার বেশি সব চুক্তি প্রকাশ করতে বলেছে, যার মধ্যে মূল্যায়ন প্রতিবেদন ও দরপত্রে অংশ নেওয়া প্রতিষ্ঠানের নাম থাকবে।' },
        { type: 'quote', text: 'Publishing the paperwork is not an accusation. It is the minimum a taxpayer should expect.', textBn: 'কাগজপত্র প্রকাশ করা কোনো অভিযোগ নয়। করদাতা অন্তত এটুকুই আশা করতে পারেন।', cite: 'An opposition lawmaker', citeBn: 'এক বিরোধী আইনপ্রণেতা' }
      ]
    },
    {
      id: 'nw-008',
      sectionId: 'politics',
      title: 'Dhaka and Delhi agree to fast-track river water talks',
      titleBn: 'নদীর পানি নিয়ে ঢাকা-দিল্লি দ্রুত আলোচনার সিদ্ধান্ত',
      subtitle: 'A joint technical committee will meet in January to review share agreements for three transboundary rivers.',
      subtitleBn: 'তিনটি আন্তঃসীমান্ত নদীর পানি বণ্টন পর্যালোচনায় জানুয়ারিতে বৈঠক করবে যৌথ কারিগরি কমিটি।',
      cover: image('1501785888041-af3ef285b470', 1400),
      caption: 'A river valley near the northern border region.',
      captionBn: 'উত্তর সীমান্ত অঞ্চলের একটি নদী উপত্যকা।',
      credit: 'Unsplash',
      authorId: 'a4',
      publishedAt: '2026-11-13T17:30:00+06:00',
      updatedAt: '2026-11-13T17:30:00+06:00',
      readMinutes: 4,
      tags: ['Diplomacy', 'Water', 'India'],
      tagsBn: ['কূটনীতি', 'পানি', 'ভারত'],
      breaking: false,
      lead: false,
      views: 19800,
      body: [
        { type: 'p', text: 'Bangladesh and India agreed on Thursday to speed up technical talks on sharing the waters of three transboundary rivers, with a joint committee due to meet in January, officials said.', textBn: 'বৃহস্পতিবার তিনটি আন্তঃসীমান্ত নদীর পানি বণ্টন নিয়ে কারিগরি আলোচনা দ্রুত করার বিষয়ে একমত হয়েছে বাংলাদেশ ও ভারত। জানুয়ারিতে যৌথ কমিটির বৈঠক হওয়ার কথা।' },
        { type: 'h2', text: 'What is on the table', textBn: 'আলোচনার টেবিলে কী আছে' },
        { type: 'p', text: 'The committee will review existing share arrangements, dry-season flow data and a proposed early-warning system for downstream communities. A foreign ministry official said no new treaty would be signed at this stage.', textBn: 'কমিটি বিদ্যমান বণ্টন ব্যবস্থা, শুষ্ক মৌসুমের প্রবাহের তথ্য এবং ভাটiয়ার জনগোষ্ঠীর জন্য প্রস্তাবিত আগাম সতর্কতা ব্যবস্থা পর্যালোচনা করবে। পররাষ্ট্র মন্ত্রণালয়ের এক কর্মকর্তা বলেন, এই পর্যায়ে নতুন কোনো চুক্তি সই হবে না।' },
        { type: 'quote', text: 'Water sharing is not a one-day negotiation. The data has to be trusted by both sides before the politics can move.', textBn: 'পানি বণ্টন এক দিনের আলোচনা নয়। রাজনীতি এগোনোর আগে দুই পক্ষকে তথ্যে আস্থা তৈরি করতে হবে।', cite: 'A foreign ministry official', citeBn: 'পররাষ্ট্র মন্ত্রণালয়ের এক কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-009',
      sectionId: 'politics',
      title: 'Local government reform commission holds first public hearing',
      titleBn: 'স্থানীয় সরকার সংস্কার কমিশনের প্রথম গণশুনানি',
      subtitle: 'Elected representatives asked for clearer funding rules and a bigger share of the national budget.',
      subtitleBn: 'স্পষ্ট অর্থায়ন নীতি ও জাতীয় বাজেটে বড় অংশ দাবি করেছেন নির্বাচিত প্রতিনিধিরা।',
      cover: image('1521737604893-d14cc237f11d', 1400),
      caption: 'A public consultation meeting in progress.',
      captionBn: 'চলমান এক গণপরামর্শ সভা।',
      credit: 'Unsplash',
      authorId: 'a3',
      publishedAt: '2026-11-12T16:45:00+06:00',
      updatedAt: '2026-11-12T16:45:00+06:00',
      readMinutes: 3,
      tags: ['Local government', 'Reform', 'Politics'],
      tagsBn: ['স্থানীয় সরকার', 'সংস্কার', 'রাজনীতি'],
      breaking: false,
      lead: false,
      views: 7300,
      body: [
        { type: 'p', text: 'The local government reform commission held its first public hearing on Wednesday, with union parishad chairmen, mayors and civil society groups calling for predictable funding and clearer divisions of responsibility.', textBn: 'বুধবার স্থানীয় সরকার সংস্কার কমিশনের প্রথম গণশুনানি অনুষ্ঠিত হয়। ইউনিয়ন পরিষদের চেয়ারম্যান, মেয়র ও সুশীল সমাজের প্রতিনিধিরা নির্দিষ্ট অর্থায়ন ও দায়িত্বের স্পষ্ট বিভাজন দাবি করেন।' },
        { type: 'h2', text: 'Money without strings', textBn: 'শর্তহীন অর্থ' },
        { type: 'p', text: 'Several speakers said councils were given responsibilities without matching budgets, and that discretionary funds often arrived too late for monsoon-season work. The commission will submit its recommendations in March.', textBn: 'বক্তারা বলেন, পরিষদগুলোকে দায়িত্ব দেওয়া হয়, কিন্তু সমপরিমাণ বাজেট দেওয়া হয় না। বিচক্ষণ তহবিল প্রায়ই বর্ষা মৌসুমের কাজের জন্য দেরিতে আসে। কমিশন মার্চে সুপারিশ জমা দেবে।' },
        { type: 'quote', text: 'A council cannot repair a road with a circular. Give us the money and let us answer to the people who use it.', textBn: 'পরিপত্র দিয়ে রাস্তা মেরামত হয় না। টাকা দিন, যারা রাস্তা ব্যবহার করে তাদের কাছে আমরা জবাব দেব।', cite: 'A union parishad chairman', citeBn: 'এক ইউনিয়ন পরিষদ চেয়ারম্যান' }
      ]
    },
    {
      id: 'nw-010',
      sectionId: 'politics',
      title: 'Parliamentary committee to review media ownership rules',
      titleBn: 'মিডিয়া মালিকানা নিয়ে সংসদীয় কমিটি পর্যালোচনায়',
      subtitle: 'The committee will look at cross-ownership, foreign investment and transparency in broadcast licences.',
      subtitleBn: 'ক্রস-মালিকানা, বিদেশি বিনিয়োগ ও সম্প্রচার লাইসেন্সের স্বচ্ছতা খতিয়ে দেখবে কমিটি।',
      cover: image('1517245386807-bb43f82c33c4', 1400),
      caption: 'A planning session at a media office.',
      captionBn: 'একটি মিডিয়া অফিসে পরিকল্পনা সভা।',
      credit: 'Unsplash',
      authorId: 'a3',
      publishedAt: '2026-11-12T11:20:00+06:00',
      updatedAt: '2026-11-12T11:20:00+06:00',
      readMinutes: 3,
      tags: ['Media', 'Regulation', 'Politics'],
      tagsBn: ['মিডিয়া', 'নিয়ন্ত্রণ', 'রাজনীতি'],
      breaking: false,
      lead: false,
      views: 6100,
      body: [
        { type: 'p', text: 'A parliamentary committee will review media ownership rules after concerns that a small number of groups control a large share of television and newspaper outlets, officials said on Wednesday.', textBn: 'অল্প কিছু গ্রুপ টেলিভিশন ও সংবাদপত্রের বড় অংশ নিয়ন্ত্রণ করছে — এমন উদ্বেগের পর মিডিয়া মালিকানা নিয়ম পর্যালোচনা করবে একটি সংসদীয় কমিটি।' },
        { type: 'h2', text: 'Three areas under review', textBn: 'তিনটি বিষয় পর্যালোচনায়' },
        { type: 'p', text: 'The review will examine cross-ownership between broadcasters and newspapers, foreign shareholding limits and whether licence decisions should be published in full. Media groups have asked for a six-month consultation before any change.', textBn: 'পর্যালোচনায় সম্প্রচার ও সংবাদপত্রের ক্রস-মালিকানা, বিদেশি শেয়ারের সীমা এবং লাইসেন্সের সিদ্ধান্ত পুরোপুরি প্রকাশ করা উচিত কি না দেখা হবে। মিডিয়া গ্রুপগুলো যেকোনো পরিবর্তনের আগে ছয় মাসের পরামর্শ চেয়েছে।' },
        { type: 'quote', text: 'Plurality is not a slogan. It is a rule about who can own what, and it needs to be written down.', textBn: 'বহুমাত্রিকতা কোনো স্লোগান নয়। কে কী কিনতে পারবে — এটি একটি নিয়ম, এবং তা লিখিত থাকা দরকার।', cite: 'A committee member', citeBn: 'কমিটির এক সদস্য' }
      ]
    },
    {
      id: 'nw-011',
      sectionId: 'economy',
      title: 'Bangladesh Bank holds policy rate at 10%, signals easing',
      titleBn: 'নীতি সুদহার ১০% অপরিবর্তিত, নমনীয়তার ইঙ্গিত',
      subtitle: 'The central bank kept the rate unchanged for a fourth meeting, saying inflation is still above target.',
      subtitleBn: 'চতুর্থ বৈঠকেও হার অপরিবর্তিত রাখল কেন্দ্রীয় ব্যাংক; মুদ্রাস্ফীতি লক্ষ্যমাত্রার ওপরে বলে জানিয়েছে।',
      cover: image('1611974789855-9c2a0a7236a3', 1400),
      caption: 'A trading screen showing the day’s market movement.',
      captionBn: 'দিনের বাজার ওঠানামা দেখাচ্ছে একটি ট্রেডিং স্ক্রিন।',
      credit: 'Unsplash',
      authorId: 'a2',
      publishedAt: '2026-11-14T11:05:00+06:00',
      updatedAt: '2026-11-14T12:10:00+06:00',
      readMinutes: 5,
      tags: ['Banking', 'Inflation', 'Interest rate'],
      tagsBn: ['ব্যাংকিং', 'মুদ্রাস্ফীতি', 'সুদের হার'],
      breaking: true,
      lead: false,
      views: 28900,
      body: [
        { type: 'p', text: 'Bangladesh Bank left its policy rate unchanged at 10% on Saturday, the fourth consecutive meeting without a change, and said it would watch inflation and credit growth before considering a cut.', textBn: 'শনিবার নীতি সুদহার ১০% অপরিবর্তিত রেখেছে বাংলাদেশ ব্যাংক। টানা চতুর্থ বৈঠকে হার না বদলে কেন্দ্রীয় ব্যাংক বলেছে, কমানোর আগে মুদ্রাস্ফীতি ও ঋণপ্রবাহ দেখবে।' },
        { type: 'h2', text: 'What it means for borrowers', textBn: 'ঋণগ্রহীতাদের জন্য এর অর্থ' },
        { type: 'p', text: 'Most bank lending rates are tied to the policy rate, so monthly instalments on new loans will not fall immediately. Deposit rates are likely to stay attractive, which could encourage more household savings.', textBn: 'বেশিরভাগ ব্যাংক ঋণের সুদহার নীতি সুদহারের সঙ্গে যুক্ত, তাই নতুন ঋণের মাসিক কিস্তি এখনই কমবে না। আমানতের সুদহার আকর্ষণীয় থাকতে পারে, যা পরিবারের সঞ্চয় বাড়াতে পারে।' },
        { type: 'quote', text: 'The pause is sensible. Cutting too early would undo the slow fall in inflation we have seen since August.', textBn: 'হার না বদলানো বুদ্ধিমানের কাজ। খুব দ্রুত কাটলে আগস্ট থেকে মুদ্রাস্ফীতি যে ধীরে কমছে তা নষ্ট হতে পারে।', cite: 'An economist at a Dhaka think tank', citeBn: 'ঢাকার একটি থিঙ্ক ট্যাঙ্কের অর্থনীতিবিদ' }
      ]
    },
    {
      id: 'nw-012',
      sectionId: 'economy',
      title: 'Exports grow 7.8% as garment shipments recover',
      titleBn: 'রপ্তানি ৭.৮% বেড়েছে, তৈরি পোশাক চালানে ভরসা',
      subtitle: 'October earnings reached $4.1 billion, helped by a rebound in EU orders after two slow quarters.',
      subtitleBn: 'অক্টোবরে আয় ৪১০ কোটি ডলারে দাঁড়িয়েছে; দুই ধীর প্রান্তিকের পর ইউরোপীয় অর্ডার বেড়েছে।',
      cover: image('1578575437130-527eed3abbec', 1400),
      caption: 'Containers stacked at a Chattogram terminal.',
      captionBn: 'চট্টগ্রাম টার্মিনালে সাজানো কনটেইনার।',
      credit: 'Unsplash',
      authorId: 'a2',
      publishedAt: '2026-11-13T14:00:00+06:00',
      updatedAt: '2026-11-13T14:00:00+06:00',
      readMinutes: 4,
      tags: ['Exports', 'RMG', 'Trade'],
      tagsBn: ['রপ্তানি', 'তৈরি পোশাক', 'বাণিজ্য'],
      breaking: false,
      lead: false,
      views: 14300,
      body: [
        { type: 'p', text: 'Export earnings rose 7.8% year on year in October to $4.1 billion, led by a recovery in ready-made garment shipments to the European Union, according to provisional data released on Thursday.', textBn: 'বৃহস্পতিবার প্রকাশিত সাময়িক তথ্য অনুযায়ী, অক্টোবরে রপ্তানি আয় গত বছরের একই সময়ের তুলনায় ৭ দশমিক ৮ শতাংশ বেড়ে ৪১০ কোটি ডলারে দাঁড়িয়েছে। ইউরোপীয় ইউনিয়নে তৈরি পোশাক রপ্তানি বাড়ায় এই প্রবৃদ্ধি।' },
        { type: 'h2', text: 'A cautious recovery', textBn: 'সতর্ক পুনরুদ্ধার' },
        { type: 'p', text: 'Factories in Gazipur and Narayanganj said orders for the spring season were stronger than expected, though buyers are still negotiating hard on prices. Leather and jute exports remained flat.', textBn: 'গাজীপুর ও নারায়ণগঞ্জের কারখানাগুলো বলছে, বসন্ত মৌসুমের অর্ডার প্রত্যাশার চেয়ে ভালো; তবে ক্রেতারা দাম নিয়ে কঠোর দরকষাকষি করছেন। চামড়া ও পাট রপ্তানি প্রায় অপরিবর্তিত ছিল।' },
        { type: 'quote', text: 'The order book looks better, but margins are still thin. One good month does not fix a year.', textBn: 'অর্ডার বই ভালো দেখাচ্ছে, কিন্তু লাভের হার এখনো কম। এক ভালো মাসে বছর ঠিক হয় না।', cite: 'A garment exporter in Gazipur', citeBn: 'গাজীপুরের এক পোশাক রপ্তানিকারক' }
      ]
    },
    {
      id: 'nw-013',
      sectionId: 'economy',
      title: 'Remittances hit $2.6b in October, highest in five months',
      titleBn: 'অক্টোবরে রেমিট্যান্স ২৬০ কোটি ডলার, পাঁচ মাসের সর্বোচ্চ',
      subtitle: 'Bankers say a stable exchange rate and higher sending through legal channels lifted the inflow.',
      subtitleBn: 'স্থিতিশীল বিনিময় হার ও বৈধ পথে পাঠানো বেড়েছে বলে বলছেন ব্যাংকাররা।',
      cover: image('1526304640581-d334cdbbf45e', 1400),
      caption: 'Foreign currency notes at a money exchange counter.',
      captionBn: 'মানি এক্সচেঞ্জ কাউন্টারে বিদেশি নোট।',
      credit: 'Unsplash',
      authorId: 'a2',
      publishedAt: '2026-11-13T10:30:00+06:00',
      updatedAt: '2026-11-13T10:30:00+06:00',
      readMinutes: 4,
      tags: ['Remittance', 'Banking', 'Economy'],
      tagsBn: ['রেমিট্যান্স', 'ব্যাংকিং', 'অর্থনীতি'],
      breaking: false,
      lead: false,
      views: 12100,
      body: [
        { type: 'p', text: 'Remittance inflows reached $2.6 billion in October, the highest monthly total in five months, central bank data showed on Thursday. Inflows were 9% higher than September and 6% above October last year.', textBn: 'বৃহস্পতিবার কেন্দ্রীয় ব্যাংকের তথ্যে দেখা যায়, অক্টোবরে রেমিট্যান্স এসেছে ২৬০ কোটি ডলার, যা পাঁচ মাসের মধ্যে সর্বোচ্চ। সেপ্টেম্বরের তুলনায় ৯ শতাংশ ও গত বছরের অক্টোবরের তুলনায় ৬ শতাংশ বেশি।' },
        { type: 'h2', text: 'Why the channels matter', textBn: 'পথটি কেন গুরুত্বপূর্ণ' },
        { type: 'p', text: 'Bankers attributed the rise to a stable exchange rate and a narrowing gap between official and informal rates. More senders in Saudi Arabia and the UAE used bank apps instead of informal hawala networks, they said.', textBn: 'ব্যাংকাররা বলছেন, বিনিময় হার স্থিতিশীল থাকা এবং আনুষ্ঠানিক ও অনানুষ্ঠানিক হারের ব্যবধান কমায় প্রবাহ বেড়েছে। সৌদি আরব ও আমিরাতে আরও বেশি প্রবাসী হুন্ডার বদলে ব্যাংকের অ্যাপ ব্যবহার করছেন।' },
        { type: 'quote', text: 'When the official rate is close to the market rate, people choose the legal channel without being told to.', textBn: 'আনুষ্ঠানিক হার বাজারের হারের কাছাকাছি থাকলে মানুষকে বলতে হয় না, তারা নিজেই বৈধ পথ বেছে নেয়।', cite: 'A treasury official at a private bank', citeBn: 'এক বেসরকারি ব্যাংকের ট্রেজারি কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-014',
      sectionId: 'economy',
      title: 'Inflation eases to 9.1% but food prices stay high',
      titleBn: 'মুদ্রাস্ফীতি কমে ৯.১%, খাদ্যের দাম কমেনি',
      subtitle: 'Rice and edible oil fell slightly in October, but vegetables and eggs remain above last year’s level.',
      subtitleBn: 'অক্টোবরে চাল ও ভোজ্যতেলের দাম কিছুটা কমেছে; সবজি ও ডিম গত বছরের ওপরে।',
      cover: image('1591189863430-ab87e120f312', 1400),
      caption: 'Vegetables on sale at a Dhaka kitchen market.',
      captionBn: 'ঢাকার কাঁচাবাজারে বিক্রি হচ্ছে সবজি।',
      credit: 'Unsplash',
      authorId: 'a2',
      publishedAt: '2026-11-12T18:40:00+06:00',
      updatedAt: '2026-11-12T18:40:00+06:00',
      readMinutes: 4,
      tags: ['Inflation', 'Food prices', 'Economy'],
      tagsBn: ['মুদ্রাস্ফীতি', 'খাদ্যের দাম', 'অর্থনীতি'],
      breaking: false,
      lead: false,
      views: 22600,
      body: [
        { type: 'p', text: 'Consumer inflation eased to 9.1% in October from 9.4% the previous month, but food inflation remained above 10% for the seventh month in a row, official data showed on Wednesday.', textBn: 'বুধবার প্রকাশিত সরকারি তথ্যে দেখা যায়, অক্টোবরে ভোক্তা মুদ্রাস্ফীতি ৯ দশমিক ১ শতাংশে নেমেছে, আগের মাসে ছিল ৯ দশমিক ৪ শতাংশ। তবে টানা সপ্তম মাসে খাদ্য মুদ্রাস্ফীতি ১০ শতাংশের ওপরে রয়েছে।' },
        { type: 'h2', text: 'What got cheaper, what did not', textBn: 'কী কমল, কী কমেনি' },
        { type: 'p', text: 'The price of coarse rice fell by Tk2 a kilogram and bottled soybean oil by Tk5 a litre. But aubergine, tomato and eggs were 12–18% more expensive than a year ago, according to the Bangladesh Bureau of Statistics.', textBn: 'মোটা চালের কেজিতে ২ টাকা ও বোতলজাত সয়াবিন তেলের লিটারে ৫ টাকা কমেছে। তবে বাংলাদেশ পরিসংখ্যান ব্যুরোর তথ্য অনুযায়ী, বেগুন, টমেটো ও ডিম গত বছরের চেয়ে ১২–১৮ শতাংশ বেশি দামে বিক্রি হচ্ছে।' },
        { type: 'quote', text: 'Headline inflation is falling, but a family buying vegetables does not feel it yet. Food is the number that matters.', textBn: 'সাধারণ মুদ্রাস্ফীতি কমছে, কিন্তু সবজি কেনা পরিবার তা এখনো টের পায় না। খাদ্যই আসল সংখ্যা।', cite: 'A household budget researcher', citeBn: 'পারিবারিক বাজেট গবেষক' }
      ]
    },
    {
      id: 'nw-015',
      sectionId: 'economy',
      title: 'Solar mini-grids bring power to 38 char villages',
      titleBn: 'সৌর মিনি-গ্রিডে বিদ্যুৎ পেল ৩৮টি চর',
      subtitle: 'A $14 million programme will run 24 solar plants with battery storage in the northern river islands.',
      subtitleBn: 'উত্তরের চরাঞ্চলে ব্যাটারি স্টোরেজসহ ২৪টি সৌর প্ল্যান্ট বসবে ১ কোটি ৪০ লাখ ডলারের প্রকল্পে।',
      cover: image('1509391366360-2e959784a276', 1400),
      caption: 'A solar panel array under an open sky.',
      captionBn: 'খোলা আকাশের নিচে সৌর প্যানেলের সারি।',
      credit: 'Unsplash',
      authorId: 'a2',
      publishedAt: '2026-11-12T09:15:00+06:00',
      updatedAt: '2026-11-12T09:15:00+06:00',
      readMinutes: 4,
      tags: ['Energy', 'Solar', 'Climate'],
      tagsBn: ['জ্বালানি', 'সৌর', 'জলবায়ু'],
      breaking: false,
      lead: false,
      views: 8900,
      body: [
        { type: 'p', text: 'Thirty-eight villages in the northern char areas now have round-the-clock electricity from solar mini-grids, under a $14 million programme launched on Wednesday.', textBn: 'বুধবার চালু হওয়া ১ কোটি ৪০ লাখ ডলারের প্রকল্পে উত্তরাঞ্চলের চরাঞ্চলের ৩৮টি গ্রামে এখন সারাদিন সৌর মিনি-গ্রিডের বিদ্যুৎ পাওয়া যাচ্ছে।' },
        { type: 'h2', text: 'From kerosene to cold storage', textBn: 'কেরোসিন থেকে কোল্ড স্টোরেজ' },
        { type: 'p', text: 'Each plant has a battery bank that can run for 18 hours without sun. Households pay a metered tariff, and the surplus powers irrigation pumps and a small cold-storage unit for vegetables.', textBn: 'প্রতিটি প্ল্যান্টে ব্যাটারি ব্যাংক আছে, যা রোদ ছাড়া ১৮ ঘণ্টা চলতে পারে। পরিবারগুলো মিটার অনুযায়ী বিল দেয়; অতিরিক্ত বিদ্যুতে চলে সেচ পাম্প ও সবজির ছোট কোল্ড স্টোরেজ।' },
        { type: 'quote', text: 'The grid did not reach us. The sun does. Now the children can study after dark and the clinic can keep vaccines cold.', textBn: 'গ্রিড আমাদের কাছে আসেনি, সূর্য আসে। এখন অন্ধকারের পর শিশুরা পড়তে পারে, ক্লিনিক টিকা ঠান্ডা রাখতে পারে।', cite: 'A char village resident', citeBn: 'চরাঞ্চলের এক বাসিন্দা' }
      ]
    },
    {
      id: 'nw-016',
      sectionId: 'international',
      title: 'Climate summit opens with focus on adaptation finance',
      titleBn: 'জলবায়ু সম্মেলন শুরু, অভিযোজনে অর্থায়ন প্রধান এজেন্ডা',
      subtitle: 'Bangladesh will push for a dedicated fund for delta nations and faster delivery of promised money.',
      subtitleBn: 'বদ্বীপ দেশগুলোর জন্য আলাদা তহবিল ও প্রতিশ্রুত অর্থ দ্রুত ছাড়ের দাবি জানাবে বাংলাদেশ।',
      cover: image('1534088568595-a066f410bcda', 1400),
      caption: 'Storm clouds gather over the coast.',
      captionBn: 'উপকূলে জমছে ঝড়ের মেঘ।',
      credit: 'Unsplash',
      authorId: 'a4',
      publishedAt: '2026-11-14T06:30:00+06:00',
      updatedAt: '2026-11-14T08:40:00+06:00',
      readMinutes: 5,
      tags: ['Climate', 'COP', 'Diplomacy'],
      tagsBn: ['জলবায়ু', 'কপ', 'কূটনীতি'],
      breaking: true,
      lead: false,
      views: 16700,
      body: [
        { type: 'p', text: 'The annual climate summit opened on Thursday with developing countries demanding that promised adaptation money be delivered faster and that grants replace a growing share of loans.', textBn: 'বৃহস্পতিবার বার্ষিক জলবায়ু সম্মেলন শুরু হয়েছে। প্রতিশ্রুত অভিযোজন সহায়তা দ্রুত দেওয়া এবং ঋণের বদলে অনুদানের অংশ বাড়ানোর দাবি জানিয়েছে উন্নয়নশীল দেশগুলো।' },
        { type: 'h2', text: 'Bangladesh’s case', textBn: 'বাংলাদেশের অবস্থান' },
        { type: 'p', text: 'A Bangladeshi delegation will argue that delta nations need a separate funding window for embankments, early warning and saline-tolerant farming. It will also ask for a clear timetable on the $100 billion annual pledge made by richer countries.', textBn: 'বাংলাদেশি প্রতিনিধিদল বদ্বীপ দেশগুলোর জন্য বাঁধ, আগাম সতর্কতা ও লবণসহিষ্ণু চাষের আলাদা তহবিল চাইবে। ধনী দেশগুলোর বছরে ১০০ বিলিয়ন ডলার প্রতিশ্রুতির স্পষ্ট সময়সূচিও দাবি করবে।' },
        { type: 'quote', text: 'We are not asking for charity. We are asking for the money that was already promised, on a schedule we can plan around.', textBn: 'আমরা দয়া চাইছি না। আগেই প্রতিশ্রুত অর্থ এমন সময়সূচিতে চাইছি, যা নিয়ে পরিকল্পনা করা যায়।', cite: 'A member of the Bangladesh delegation', citeBn: 'বাংলাদেশ প্রতিনিধিদলের এক সদস্য' }
      ]
    },
    {
      id: 'nw-017',
      sectionId: 'international',
      title: 'Global shipping costs fall as Red Sea routes reopen',
      titleBn: 'লোহিত সাগর পথ খুললে বৈশ্বিক জাহাজ ভাড়া কমল',
      subtitle: 'Container rates on the Asia–Europe route dropped 18% in a month, easing pressure on importers.',
      subtitleBn: 'এশিয়া–ইউরোপ রুটে কনটেইনার ভাড়া এক মাসে ১৮% কমেছে, চাপ কমেছে আমদানিকারকদের।',
      cover: image('1494412574643-ff11b0a5c1c3', 1400),
      caption: 'Container ships berthed at a busy port.',
      captionBn: 'ব্যস্ত বন্দরে নোঙর করা কনটেইনার জাহাজ।',
      credit: 'Unsplash',
      authorId: 'a4',
      publishedAt: '2026-11-13T22:00:00+06:00',
      updatedAt: '2026-11-13T22:00:00+06:00',
      readMinutes: 4,
      tags: ['Shipping', 'Trade', 'Global'],
      tagsBn: ['শিপিং', 'বাণিজ্য', 'বিশ্ব'],
      breaking: false,
      lead: false,
      views: 9500,
      body: [
        { type: 'p', text: 'Container freight rates on the Asia–Europe route fell 18% in October as more carriers returned to the Red Sea, according to a shipping index published this week.', textBn: 'এ সপ্তাহে প্রকাশিত শিপিং সূচক অনুযায়ী, লোহিত সাগরে বেশি ক্যারিয়ার ফিরে আসায় অক্টোবরে এশিয়া–ইউরোপ রুটে কনটেইনার ভাড়া ১৮ শতাংশ কমেছে।' },
        { type: 'h2', text: 'What it means for Bangladesh', textBn: 'বাংলাদেশের জন্য এর অর্থ' },
        { type: 'p', text: 'Importers of machinery, chemicals and food grain should see lower landed costs within six to eight weeks. Exporters, however, may face tighter schedules as carriers consolidate services to protect margins.', textBn: 'যন্ত্রপাতি, রাসায়নিক ও খাদ্যশস্য আমদানিকারকরা ছয় থেকে আট সপ্তাহের মধ্যে কম খরচ পেতে পারেন। তবে ক্যারিয়াররা লাভ রক্ষায় সার্ভিস একীভূত করলে রপ্তানিকারকদের সময়সূচিতে চাপ পড়তে পারে।' },
        { type: 'quote', text: 'Freight is only one line in the cost sheet. It matters, but it does not decide the price of a shirt on its own.', textBn: 'ভাড়া খরচের হিসাবে একটি লাইন মাত্র। এটি গুরুত্বপূর্ণ, কিন্তু একাই শার্টের দাম ঠিক করে না।', cite: 'A Chattogram freight forwarder', citeBn: 'চট্টগ্রামের এক ফ্রেইট ফরওয়ার্ডার' }
      ]
    },
    {
      id: 'nw-018',
      sectionId: 'international',
      title: 'Europe sets wind power record as heatwave strains grid',
      titleBn: 'তাপপ্রবাহে গ্রিডে চাপ, ইউরোপে বাতাস থেকে রেকর্ড বিদ্যুৎ',
      subtitle: 'Wind supplied 28% of the bloc’s electricity on Tuesday, but peak demand still forced imports.',
      subtitleBn: 'মঙ্গলবার ইউরোপের ২৮% বিদ্যুৎ এসেছে বাতাস থেকে; তবু সর্বোচ্চ চাহিদায় আমদানি করতে হয়েছে।',
      cover: image('1466611653911-95081537e5b7', 1400),
      caption: 'Wind turbines turning at sunset.',
      captionBn: 'সূর্যাস্তে ঘুরছে বায়ু টারবাইন।',
      credit: 'Unsplash',
      authorId: 'a4',
      publishedAt: '2026-11-13T19:10:00+06:00',
      updatedAt: '2026-11-13T19:10:00+06:00',
      readMinutes: 3,
      tags: ['Energy', 'Europe', 'Climate'],
      tagsBn: ['জ্বালানি', 'ইউরোপ', 'জলবায়ু'],
      breaking: false,
      lead: false,
      views: 7400,
      body: [
        { type: 'p', text: 'Wind farms supplied a record 28% of the European Union’s electricity on Tuesday, according to grid operator data, as a late-season heatwave pushed demand for cooling to new highs.', textBn: 'গ্রিড অপারেটরের তথ্য অনুযায়ী, মঙ্গলবার ইউরোপীয় ইউনিয়নের ২৮ শতাংশ বিদ্যুৎ এসেছে বায়ু খামার থেকে, যা রেকর্ড। মৌসুমের শেষে তাপপ্রবাহে শীতাতপ যন্ত্রের চাহিদা বেড়েছে।' },
        { type: 'h2', text: 'A grid built for another climate', textBn: 'অন্য জলবায়ুর জন্য নির্মিত গ্রিড' },
        { type: 'p', text: 'The record output did not prevent price spikes during the evening peak, when wind slowed and air-conditioning demand stayed high. Analysts said storage and cross-border links remain too small for such swings.', textBn: 'সন্ধ্যার সর্বোচ্চ চাহিদার সময় বাতাস কমে গেলে এবং এসির চাহিদা বেশি থাকায় রেকর্ড উৎপাদনেও দাম বেড়েছে। বিশ্লেষকরা বলছেন, এমন ওঠানামার জন্য স্টোরেজ ও আন্তঃদেশীয় সংযোগ এখনো যথেষ্ট নয়।' },
        { type: 'quote', text: 'The wind record is good news. The price spike the same evening is the real lesson.', textBn: 'বাতাসের রেকর্ড ভালো খবর। কিন্তু একই সন্ধ্যায় দাম বাড়াটাই আসল শিক্ষা।', cite: 'A European energy analyst', citeBn: 'এক ইউরোপীয় জ্বালানি বিশ্লেষক' }
      ]
    },
    {
      id: 'nw-019',
      sectionId: 'international',
      title: 'UN report warns of widening digital divide',
      titleBn: 'ডিজিটাল বিভাজন বাড়ছে, জাতিসংঘের সতর্কতা',
      subtitle: 'One in three people still lacks reliable internet access, with women and rural households furthest behind.',
      subtitleBn: 'প্রতি তিনজনে একজন এখনো নির্ভরযোগ্য ইন্টারনেট থেকে বঞ্চিত; পিছিয়ে নারীরা ও গ্রামীণ পরিবার।',
      cover: image('1521295121783-8a321d551ad2', 1400),
      caption: 'A globe at a development conference.',
      captionBn: 'একটি উন্নয়ন সম্মেলনে গ্লোব।',
      credit: 'Unsplash',
      authorId: 'a4',
      publishedAt: '2026-11-12T13:25:00+06:00',
      updatedAt: '2026-11-12T13:25:00+06:00',
      readMinutes: 4,
      tags: ['UN', 'Internet', 'Inequality'],
      tagsBn: ['জাতিসংঘ', 'ইন্টারনেট', 'বৈষম্য'],
      breaking: false,
      lead: false,
      views: 6800,
      body: [
        { type: 'p', text: 'About 2.6 billion people — one in three — still lack reliable internet access, and the gap is widening for women and rural households, according to a UN report released on Wednesday.', textBn: 'বুধবার প্রকাশিত জাতিসংঘের এক প্রতিবেদন অনুযায়ী, প্রায় ২৬০ কোটি মানুষ — অর্থাৎ প্রতি তিনজনে একজন — এখনো নির্ভরযোগ্য ইন্টারনেট থেকে বঞ্চিত। নারী ও গ্রামীণ পরিবারের ক্ষেত্রে এই বিভাজন বাড়ছে।' },
        { type: 'h2', text: 'Beyond coverage maps', textBn: 'কভারেজ ম্যাপের বাইরে' },
        { type: 'p', text: 'The report says building networks is only half the job. Device cost, digital skills and affordable data decide whether a connected household can actually use the connection. In South Asia, women are 23% less likely than men to own a smartphone.', textBn: 'প্রতিবেদনে বলা হয়, নেটওয়ার্ক নির্মাণ অর্ধেক কাজ। ডিভাইসের দাম, ডিজিটাল দক্ষতা ও সাশ্রয়ী ডেটা ঠিক করে সংযুক্ত পরিবার সত্যিই ইন্টারনেট ব্যবহার করতে পারে কি না। দক্ষিণ এশিয়ায় পুরুষের তুলনায় নারীর স্মার্টফোন থাকার সম্ভাবনা ২৩ শতাংশ কম।' },
        { type: 'quote', text: 'A tower on the map is not access. Access is a woman in a village being able to afford the phone and the data.', textBn: 'ম্যাপের একটি টাওয়ার মানে প্রবেশাধিকার নয়। প্রবেশাধিকার হলো গ্রামের এক নারী ফোন ও ডেটার খরচ সামলাতে পারেন।', cite: 'A digital inclusion researcher', citeBn: 'ডিজিটাল অন্তর্ভুক্তি গবেষক' }
      ]
    },
    {
      id: 'nw-020',
      sectionId: 'international',
      title: "Gulf investors eye Bangladesh's port expansion",
      titleBn: 'বন্দর সম্প্রসারণে বাংলাদেশে বিনিয়োগে আগ্রহ উপসাগরীয়',
      subtitle: 'A delegation visited Chattogram this week to study a new container terminal and logistics park.',
      subtitleBn: 'নতুন কনটেইনার টার্মিনাল ও লজিস্টিকস পার্ক দেখতে এ সপ্তাহে চট্টগ্রামে গেছে প্রতিনিধিদল।',
      cover: image('1486406146926-c627a92ad1ab', 1400),
      caption: 'A financial district skyline in the Gulf.',
      captionBn: 'উপসাগরীয় অঞ্চলের এক আর্থিক জেলার স্কাইলাইন।',
      credit: 'Unsplash',
      authorId: 'a4',
      publishedAt: '2026-11-12T10:00:00+06:00',
      updatedAt: '2026-11-12T10:00:00+06:00',
      readMinutes: 3,
      tags: ['Investment', 'Ports', 'Gulf'],
      tagsBn: ['বিনিয়োগ', 'বন্দর', 'উপসাগর'],
      breaking: false,
      lead: false,
      views: 8100,
      body: [
        { type: 'p', text: 'A delegation of Gulf investors visited Chattogram this week to assess a proposed container terminal and logistics park, officials said on Wednesday. No agreement has been signed.', textBn: 'বুধবার কর্মকর্তারা জানান, প্রস্তাবিত কনটেইনার টার্মিনাল ও লজিস্টিকস পার্ক পর্যালোচনা করতে এ সপ্তাহে চট্টগ্রাম সফর করেছে উপসাগরীয় বিনিয়োগকারীদের একটি প্রতিনিধিদল। এখনো কোনো চুক্তি হয়নি।' },
        { type: 'h2', text: 'What the investors asked', textBn: 'বিনিয়োগকারীরা কী জানতে চেয়েছেন' },
        { type: 'p', text: 'The delegation sought clarity on land acquisition, tariff guarantees and the timeline for a deep-sea channel. A ports authority official said a feasibility study would be shared before any formal offer.', textBn: 'প্রতিনিধিদল জমি অধিগ্রহণ, শুল্কের নিশ্চয়তা ও গভীর সমুদ্র চ্যানেলের সময়সূচি নিয়ে স্পষ্টতা চেয়েছে। বন্দর কর্তৃপক্ষের এক কর্মকর্তা বলেন, আনুষ্ঠানিক প্রস্তাবের আগে সম্ভাব্যতা সমীক্ষা শেয়ার করা হবে।' },
        { type: 'quote', text: 'They are not in a hurry. Ports are a 30-year investment, and they want the rules to be stable for all 30.', textBn: 'তারা তাড়াহুড়ো করছে না। বন্দর ৩০ বছরের বিনিয়োগ; ৩০ বছর নিয়ম স্থিতিশীল থাকুক — এটাই তারা চায়।', cite: 'A ports authority official', citeBn: 'বন্দর কর্তৃপক্ষের এক কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-021',
      sectionId: 'sports',
      title: 'Bangladesh clinch series with last-over thriller in Mirpur',
      titleBn: 'মিরপুরে শেষ ওভারের রোমাঞ্চে সিরিজ জিতল বাংলাদেশ',
      subtitle: 'A six off the penultimate ball sealed a two-wicket win and a 2-1 series victory.',
      subtitleBn: 'শেষ ওভারের আগের বলে ছক্কা হাঁকিয়ে দুই উইকেটের জয়ে সিরিজ ২-১ ব্যবধানে জিতেছে স্বাগতিকরা।',
      cover: image('1540747913346-19e32dc3e97e', 1400),
      caption: 'The Mirpur stadium under floodlights.',
      captionBn: 'ফ্লাডলাইটে মিরপুর স্টেডিয়াম।',
      credit: 'Unsplash',
      authorId: 'a5',
      publishedAt: '2026-11-13T22:20:00+06:00',
      updatedAt: '2026-11-13T23:05:00+06:00',
      readMinutes: 4,
      tags: ['Cricket', 'Series', 'Mirpur'],
      tagsBn: ['ক্রিকেট', 'সিরিজ', 'মিরপুর'],
      breaking: true,
      lead: false,
      views: 51200,
      body: [
        { type: 'p', text: 'Bangladesh won a tense deciding one-day international by two wickets at Mirpur on Friday night, sealing the series 2-1 with a six off the penultimate ball.', textBn: 'শুক্রবার রাতে মিরপুরে টানটান উত্তেজনার নির্ধারক ওয়ানডে দুই উইকেটে জিতেছে বাংলাদেশ। শেষ ওভারের আগের বলে ছক্কা হাঁকিয়ে ২-১ ব্যবধানে সিরিজ নিশ্চিত করেছে স্বাগতিকরা।' },
        { type: 'h2', text: 'A chase that kept turning', textBn: 'বারবার মোড় নেওয়া তাড়া' },
        { type: 'p', text: 'Chasing 268, Bangladesh slipped to 154 for 5 before a 71-run stand steadied the innings. With seven needed from the last over, the number seven batter cleared long-on to end the contest with a ball to spare.', textBn: '২৬৮ রানের জবাবে বাংলাদেশ ১৫৪ রানে ৫ উইকেট হারিয়ে চাপে পড়ে। এরপর ৭১ রানের জুটি ইনিংসকে সামলায়। শেষ ওভারে ৭ রান দরকার ছিল; এক বল হাতে থাকতেই লং-অন দিয়ে ছক্কা মেরে ম্যাচ শেষ করেন সাত নম্বর ব্যাটার।' },
        { type: 'quote', text: 'We kept saying the game was not over. Nobody in the dressing room sat down until the last ball.', textBn: 'আমরা বারবার বলছিলাম খেলা শেষ হয়নি। শেষ বল পর্যন্ত ড্রেসিংরুমে কেউ বসেনি।', cite: 'The Bangladesh captain', citeBn: 'বাংলাদেশ অধিনায়ক' }
      ]
    },
    {
      id: 'nw-022',
      sectionId: 'sports',
      title: "Bangladesh women's team qualifies for Asia Cup final",
      titleBn: 'নারী ক্রিকেট দল এশিয়া কাপ ফাইনালে',
      subtitle: 'An unbeaten 64 from the opener guided the team past Sri Lanka by six wickets in Colombo.',
      subtitleBn: 'কলম্বোতে শ্রীলঙ্কাকে ছয় উইকেটে হারিয়ে ফাইনালে উঠেছে বাংলাদেশ; ওপেনারের অপরাজিত ৬৪ রান।',
      cover: image('1531415074968-036ba1b575da', 1400),
      caption: 'A cricket ball resting on the outfield.',
      captionBn: 'আউটফিল্ডে পড়ে থাকা ক্রিকেট বল।',
      credit: 'Unsplash',
      authorId: 'a5',
      publishedAt: '2026-11-13T21:30:00+06:00',
      updatedAt: '2026-11-13T21:30:00+06:00',
      readMinutes: 3,
      tags: ['Cricket', "Women's sport", 'Asia Cup'],
      tagsBn: ['ক্রিকেট', 'নারী ক্রীড়া', 'এশিয়া কাপ'],
      breaking: false,
      lead: false,
      views: 19300,
      body: [
        { type: 'p', text: 'Bangladesh reached the Asia Cup final with a six-wicket win over Sri Lanka in Colombo on Thursday, chasing 148 with 11 balls to spare.', textBn: 'বৃহস্পতিবার কলম্বোতে শ্রীলঙ্কাকে ছয় উইকেটে হারিয়ে এশিয়া কাপ ফাইনালে পৌঁছেছে বাংলাদেশ। ১৪৮ রানের লক্ষ্য ১১ বল হাতে রেখে পূরণ করে তারা।' },
        { type: 'h2', text: 'The opening stand that set it up', textBn: 'ভিত গড়ে দেওয়া ওপেনিং জুটি' },
        { type: 'p', text: 'The opener carried her bat for an unbeaten 64 off 58 balls, adding 82 for the first wicket. The bowlers had earlier restricted Sri Lanka to 147 for 8, with two wickets in the final over.', textBn: 'ওপেনার ৫৮ বলে অপরাজিত ৬৪ রান করেন এবং প্রথম উইকেটে ৮২ রানের জুটি গড়েন। এর আগে বোলাররা শেষ ওভারে দুটি উইকেট নিয়ে শ্রীলঙ্কাকে ৮ উইকেটে ১৪৭ রানে আটকে রাখে।' },
        { type: 'quote', text: 'We have played good cricket for two years without a final. This group did not stop believing.', textBn: 'দুই বছর ভালো ক্রিকেট খেলেও ফাইনালে যাওয়া হয়নি। এই দল বিশ্বাস হারায়নি।', cite: 'The Bangladesh coach', citeBn: 'বাংলাদেশ কোচ' }
      ]
    },
    {
      id: 'nw-023',
      sectionId: 'sports',
      title: 'Abahani sign Brazilian midfielder on two-year deal',
      titleBn: 'আবাহনীতে ব্রাজিলীয় মিডফিল্ডার',
      subtitle: 'The 27-year-old arrives from a Serie B club and will join training next week.',
      subtitleBn: 'সেরি বি ক্লাব থেকে আসা ২৭ বছর বয়সী এই ফুটবলার পরের সপ্তাহে অনুশীলনে যোগ দেবেন।',
      cover: image('1579952363873-27f3bade9f55', 1400),
      caption: 'A football on the grass before kick-off.',
      captionBn: 'খেলা শুরুর আগে ঘাসের ওপর ফুটবল।',
      credit: 'Unsplash',
      authorId: 'a5',
      publishedAt: '2026-11-13T16:15:00+06:00',
      updatedAt: '2026-11-13T16:15:00+06:00',
      readMinutes: 2,
      tags: ['Football', 'Transfers', 'Abahani'],
      tagsBn: ['ফুটবল', 'দলবদল', 'আবাহনী'],
      breaking: false,
      lead: false,
      views: 8700,
      body: [
        { type: 'p', text: 'Abahani Limited have signed a 27-year-old Brazilian midfielder on a two-year contract, the club confirmed on Thursday. He arrives from a second-division club in Brazil.', textBn: 'বৃহস্পতিবার ক্লাব নিশ্চিত করেছে, দুই বছরের চুক্তিতে ২৭ বছর বয়সী এক ব্রাজিলীয় মিডফিল্ডারকে দলে নিয়েছে আবাহনী লিমিটেড। তিনি ব্রাজিলের দ্বিতীয় বিভাগের একটি ক্লাব থেকে আসছেন।' },
        { type: 'h2', text: 'What he adds', textBn: 'তিনি কী যোগ করবেন' },
        { type: 'p', text: 'Club officials described him as a box-to-box midfielder with set-piece delivery. He is expected to arrive in Dhaka on Sunday and begin training after medical checks.', textBn: 'ক্লাব কর্মকর্তারা তাঁকে বক্স-টু-বক্স মিডফিল্ডার ও সেট-পিস বিশেষজ্ঞ হিসেবে বর্ণনা করেছেন। রোববার ঢাকায় পৌঁছে মেডিকেল পরীক্ষার পর অনুশীলন শুরু করার কথা।' },
        { type: 'quote', text: 'We needed someone who can play both sides of the ball. The league is physical, and he knows that.', textBn: 'আমাদের এমন একজন দরকার ছিল যিনি আক্রমণ-রক্ষণ দুটোই সামলাতে পারেন। লিগ শারীরিক, সেটি তিনি জানেন।', cite: 'An Abahani club official', citeBn: 'আবাহনী ক্লাবের এক কর্মকর্তা' }
      ]
    },
    {
      id: 'nw-024',
      sectionId: 'sports',
      title: 'Dhaka marathon draws 12,000 runners',
      titleBn: 'ঢাকা ম্যারাথনে ১২ হাজার দৌড়বিদ',
      subtitle: 'The route started at Hatirjheel before dawn, with a half-marathon and a 5km fun run alongside the full course.',
      subtitleBn: 'ভোরের আগে হাতিরঝিল থেকে শুরু হয়েছে দৌড়; পূর্ণ ম্যারাথনের সঙ্গে ছিল হাফ ম্যারাথন ও ৫ কিলোমিটার দৌড়।',
      cover: image('1461896836934-ffe607ba8211', 1400),
      caption: 'Runners on a track at first light.',
      captionBn: 'ভোরের আলোয় ট্র্যাকে দৌড়বিদরা।',
      credit: 'Unsplash',
      authorId: 'a5',
      publishedAt: '2026-11-12T08:45:00+06:00',
      updatedAt: '2026-11-12T08:45:00+06:00',
      readMinutes: 3,
      tags: ['Athletics', 'Dhaka', 'Marathon'],
      tagsBn: ['অ্যাথলেটিকস', 'ঢাকা', 'ম্যারাথন'],
      breaking: false,
      lead: false,
      views: 10200,
      body: [
        { type: 'p', text: 'About 12,000 runners took part in the Dhaka marathon on Thursday, starting at Hatirjheel at 5am. Roads along the route were closed to traffic for four hours.', textBn: 'বৃহস্পতিবার ভোর ৫টায় হাতিরঝিল থেকে শুরু হওয়া ঢাকা ম্যারাথনে প্রায় ১২ হাজার দৌড়বিদ অংশ নেন। রুটের সড়ক চার ঘণ্টা যান চলাচলের জন্য বন্ধ ছিল।' },
        { type: 'h2', text: 'A race for everyone', textBn: 'সবার জন্য একটি দৌড়' },
        { type: 'p', text: 'Alongside the full marathon, organisers held a half-marathon and a 5km fun run. The men’s race was won in 2:18:42 and the women’s in 2:44:10, both course records.', textBn: 'পূর্ণ ম্যারাথনের পাশাপাশি হাফ ম্যারাথন ও ৫ কিলোমিটার দৌড়ের আয়োজন ছিল। পুরুষদের দৌড় ২:১৮:৪২ সময়ে এবং নারীদের ২:৪৪:১০ সময়ে শেষ হয়, দুটোই নতুন কোর্স রেকর্ড।' },
        { type: 'quote', text: 'The city feels different at 5am. For once the road belongs to people, not cars.', textBn: 'ভোর ৫টায় শহরটা অন্যরকম লাগে। একবারের জন্য রাস্তা মানুষের, গাড়ির নয়।', cite: 'A first-time marathon runner', citeBn: 'প্রথমবার ম্যারাথনে দৌড়ানো এক প্রতিযোগী' }
      ]
    },
    {
      id: 'nw-025',
      sectionId: 'sports',
      title: "Nurul Hasan's century rescues Khulna in NCL",
      titleBn: 'নুরুলের সেঞ্চুরিতে খুলনার ঘুরে দাঁড়ানো',
      subtitle: 'The wicketkeeper-batter made 112 to pull his side from 84 for 5 on the opening day.',
      subtitleBn: 'প্রথম দিনে ৮৪ রানে ৫ উইকেট পড়ার পর ১১২ রানের ইনিংস খেলেন এই উইকেটরক্ষক-ব্যাটার।',
      cover: image('1531415074968-036ba1b575da', 1400),
      caption: 'A red-ball match in progress.',
      captionBn: 'চলমান এক লাল বলের ম্যাচ।',
      credit: 'Unsplash',
      authorId: 'a5',
      publishedAt: '2026-11-12T17:50:00+06:00',
      updatedAt: '2026-11-12T17:50:00+06:00',
      readMinutes: 3,
      tags: ['Cricket', 'NCL', 'Khulna'],
      tagsBn: ['ক্রিকেট', 'এনসিএল', 'খুলনা'],
      breaking: false,
      lead: false,
      views: 5900,
      body: [
        { type: 'p', text: 'Nurul Hasan struck 112 to lift Khulna from 84 for 5 to 288 all out on the opening day of their National Cricket League match against Dhaka on Wednesday.', textBn: 'বুধবার ঢাকার বিপক্ষে জাতীয় ক্রিকেট লিগের ম্যাচের প্রথম দিনে ৮৪ রানে ৫ উইকেট হারানো খুলনাকে ২৮৮ রানে পৌঁছে দেন নুরুল হাসান, তাঁর ইনিংস ১১২ রান।' },
        { type: 'h2', text: 'Patience, then acceleration', textBn: 'ধৈর্য, তারপর গতি' },
        { type: 'p', text: 'He faced 214 balls and shared a 118-run stand for the sixth wicket. Khulna’s lower order added 86 in the final session before the innings ended in the 96th over.', textBn: 'তিনি ২১৪ বল খেলেন এবং ষষ্ঠ উইকেটে ১১৮ রানের জুটি গড়েন। শেষ সেশনে খুলনার নিচের সারি ৮৬ রান যোগ করার পর ৯৬তম ওভারে ইনিংস শেষ হয়।' },
        { type: 'quote', text: 'The pitch was doing a bit early. I decided to bat the first hour with the straightest bat I had.', textBn: 'শুরুতে পিচ কিছুটা সহায়তা করছিল। প্রথম ঘণ্টাটা সোজা ব্যাটে খেলার সিদ্ধান্ত নিয়েছিলাম।', cite: 'Nurul Hasan, after the day’s play', citeBn: 'দিনের খেলা শেষে নুরুল হাসান' }
      ]
    },
    {
      id: 'nw-026',
      sectionId: 'entertainment',
      title: 'Dhaka film festival opens with 96 films from 38 countries',
      titleBn: 'ঢাকা চলচ্চিত্র উৎসব শুরু, ৩৮ দেশের ৯৬ ছবি',
      subtitle: 'The nine-day programme includes restored Bengali classics and a competition for first-time directors.',
      subtitleBn: 'নয় দিনের আয়োজনে আছে পুনরুদ্ধার করা বাংলা চলচ্চিত্রের রেট্রোস্পেক্টিভ ও নবীন পরিচালকদের প্রতিযোগিতা।',
      cover: image('1489599849927-2ee91cede3ba', 1400),
      caption: 'Empty seats before the opening screening.',
      captionBn: 'উদ্বোধনী প্রদর্শনীর আগে খালি আসন।',
      credit: 'Unsplash',
      authorId: 'a7',
      publishedAt: '2026-11-14T17:00:00+06:00',
      updatedAt: '2026-11-14T17:00:00+06:00',
      readMinutes: 4,
      tags: ['Film', 'Festival', 'Dhaka'],
      tagsBn: ['চলচ্চিত্র', 'উৎসব', 'ঢাকা'],
      breaking: false,
      lead: false,
      views: 13200,
      body: [
        { type: 'p', text: 'The Dhaka International Film Festival opened on Friday with 96 films from 38 countries, including a restored print of a 1965 Bengali classic that had been missing from public view for decades.', textBn: 'শুক্রবার শুরু হয়েছে ঢাকা আন্তর্জাতিক চলচ্চিত্র উৎসব। ৩৮ দেশের ৯৬টি ছবি দেখানো হবে, যার মধ্যে আছে দশক ধরে জনসমক্ষে না থাকা ১৯৬৫ সালের একটি বাংলা চলচ্চিত্রের পুনরুদ্ধার করা প্রিন্ট।' },
        { type: 'h2', text: 'A festival for first features', textBn: 'প্রথম ছবির উৎসব' },
        { type: 'p', text: 'This year’s competition includes 14 debut features, the largest number in the festival’s history. Screenings run at three venues, with free morning shows for students.', textBn: 'এ বছরের প্রতিযোগিতায় ১৪টি অভিষেক ছবি আছে, যা উৎসবের ইতিহাসে সর্বোচ্চ। তিনটি ভেন্যুতে প্রদর্শনী চলবে; শিক্ষার্থীদের জন্য সকালের শো ফ্রি।' },
        { type: 'quote', text: 'A festival is not only a red carpet. It is the one week a year when a first-time director can watch an audience watch their film.', textBn: 'উৎসব মানে শুধু রেড কার্পেট নয়। বছরের এই এক সপ্তাহেই নবীন পরিচালক নিজের ছবির সঙ্গে দর্শককে দেখতে পারেন।', cite: 'A festival programmer', citeBn: 'উৎসবের এক প্রোগ্রামার' }
      ]
    },
    {
      id: 'nw-027',
      sectionId: 'entertainment',
      title: 'Indie music festival returns to the riverside after three years',
      titleBn: 'তিন বছর পর নদীর ধারে ইন্ডি সংগীত উৎসব',
      subtitle: 'Twelve bands will play across two stages in Sadarghat, with a free afternoon set for students.',
      subtitleBn: 'সদরঘাটে দুই মঞ্চে গাইবে ১২ ব্যান্ড; শিক্ষার্থীদের জন্য বিকেলে ফ্রি পরিবেশনা।',
      cover: image('1470229722913-7c0e2dbbafd3', 1400),
      caption: 'Stage lights before a live set.',
      captionBn: 'লাইভ পরিবেশনের আগে মঞ্চের আলো।',
      credit: 'Unsplash',
      authorId: 'a7',
      publishedAt: '2026-11-13T20:00:00+06:00',
      updatedAt: '2026-11-13T20:00:00+06:00',
      readMinutes: 3,
      tags: ['Music', 'Festival', 'Dhaka'],
      tagsBn: ['সংগীত', 'উৎসব', 'ঢাকা'],
      breaking: false,
      lead: false,
      views: 9800,
      body: [
        { type: 'p', text: 'After a three-year gap, the riverside indie music festival returns to Sadarghat this weekend with 12 bands across two stages. The first afternoon set is free for students with a valid ID.', textBn: 'তিন বছরের বিরতির পর এ সপ্তাহান্তে সদরঘাটে ফিরছে নদীর ধারের ইন্ডি সংগীত উৎসব। দুই মঞ্চে গাইবে ১২টি ব্যান্ড। বৈধ পরিচয়পত্র থাকলে শিক্ষার্থীদের জন্য প্রথম বিকেলের পরিবেশনা ফ্রি।' },
        { type: 'h2', text: 'A smaller, greener stage', textBn: 'ছোট, সবুজ মঞ্চ' },
        { type: 'p', text: 'Organisers have cut the capacity by a third to reduce pressure on the riverfront and are running shuttle boats from three ghats. Food stalls will be plastic-free.', textBn: 'নদীতীরে চাপ কমাতে আয়োজকরা ধারণক্ষমতা এক-তৃতীয়াংশ কমিয়েছেন এবং তিনটি ঘাট থেকে শাটল নৌকা চালাবেন। খাবারের স্টলগুলো প্লাস্টিকমুক্ত থাকবে।' },
        { type: 'quote', text: 'The river is the best stage in the city. We just have to leave it cleaner than we found it.', textBn: 'শহরের সেরা মঞ্চ নদীটাই। শুধু আগের চেয়ে পরিষ্কার রেখে যেতে হবে।', cite: 'A festival organiser', citeBn: 'উৎসবের এক আয়োজক' }
      ]
    },
    {
      id: 'nw-028',
      sectionId: 'entertainment',
      title: 'New Year live variety show sells out in minutes',
      titleBn: 'নববর্ষের লাইভ শো-এর টিকিট মিনিটে শেষ',
      subtitle: 'Organisers added a second night after 8,000 tickets disappeared in under 20 minutes.',
      subtitleBn: '২০ মিনিটে ৮ হাজার টিকিট শেষ; দ্বিতীয় রাতের ঘোষণা দিয়েছে আয়োজকরা।',
      cover: image('1514525253161-7a46d19cd819', 1400),
      caption: 'A packed audience at a live show.',
      captionBn: 'লাইভ শো-তে ভরা দর্শক।',
      credit: 'Unsplash',
      authorId: 'a7',
      publishedAt: '2026-11-13T13:10:00+06:00',
      updatedAt: '2026-11-13T13:10:00+06:00',
      readMinutes: 3,
      tags: ['Events', 'Music', 'Dhaka'],
      tagsBn: ['আয়োজন', 'সংগীত', 'ঢাকা'],
      breaking: false,
      lead: false,
      views: 11400,
      body: [
        { type: 'p', text: 'Tickets for a New Year live variety show sold out in under 20 minutes on Thursday, prompting organisers to add a second night at the same venue.', textBn: 'বৃহস্পতিবার ২০ মিনিটেরও কম সময়ে নববর্ষের একটি লাইভ শো-এর সব টিকিট শেষ হয়ে যায়। একই ভেন্যুতে দ্বিতীয় রাতের শো যোগ করেছে আয়োজকরা।' },
        { type: 'h2', text: 'What the show includes', textBn: 'শো-তে কী থাকছে' },
        { type: 'p', text: 'The three-hour programme mixes stand-up, a live band and a theatre segment written for the new year. The second night goes on sale on Saturday at noon, with a two-ticket limit per buyer.', textBn: 'তিন ঘণ্টার আয়োজনে আছে স্ট্যান্ড-আপ, লাইভ ব্যান্ড এবং নববর্ষ উপলক্ষে লেখা নাটকের অংশ। শনিবার দুপুরে দ্বিতীয় রাতের টিকিট বিক্রি শুরু হবে, প্রতি ক্রেতা সর্বোচ্চ দুটি টিকিট কিনতে পারবেন।' },
        { type: 'quote', text: 'We expected demand, but not this. It tells us people want to be in a room together again.', textBn: 'চাহিদা আশা করেছিলাম, এতটা নয়। এতে বোঝা যায় মানুষ আবার একসঙ্গে একটা ঘরে থাকতে চায়।', cite: 'The show’s producer', citeBn: 'শো-এর প্রযোজক' }
      ]
    },
    {
      id: 'nw-029',
      sectionId: 'entertainment',
      title: "Old Dhaka's food lanes: a walk through history",
      titleBn: 'পুরান ঢাকার খাবারের গলি: ইতিহাসের স্বাদ',
      subtitle: 'From 300-year-old recipes to a new generation of chefs, the old city still eats like nowhere else.',
      subtitleBn: 'তিনশো বছরের পুরোনো রেসিপি থেকে নতুন প্রজন্মের বাবুর্চি — পুরান ঢাকার স্বাদ আজও আলাদা।',
      cover: image('1504674900247-0877df9cc836', 1400),
      caption: 'A table of shared dishes in Old Dhaka.',
      captionBn: 'পুরান ঢাকায় একসঙ্গে খাবার টেবিল।',
      credit: 'Unsplash',
      authorId: 'a7',
      publishedAt: '2026-11-12T12:30:00+06:00',
      updatedAt: '2026-11-12T12:30:00+06:00',
      readMinutes: 5,
      tags: ['Food', 'Old Dhaka', 'Culture'],
      tagsBn: ['খাবার', 'পুরান ঢাকা', 'সংস্কৃতি'],
      breaking: false,
      lead: false,
      views: 20100,
      body: [
        { type: 'p', text: 'The lanes behind Chawkbazar have been cooking since the Mughal period. Some recipes here are older than the buildings they are sold from, passed down without a written note.', textBn: 'চকবাজারের পেছনের গলিতে মোগল আমল থেকে রান্না চলছে। এখানকার কিছু রেসিপি যে ভবনে বিক্রি হয় তার চেয়েও পুরোনো, লিখিত নোট ছাড়াই প্রজন্ম থেকে প্রজন্মে গেছে।' },
        { type: 'h2', text: 'The old and the new', textBn: 'পুরোনো ও নতুন' },
        { type: 'p', text: 'A new generation of chefs is opening small kitchens beside the family shops, using the same spice blends but lighter oil and smaller portions. Older cooks are sceptical, then quietly curious.', textBn: 'নতুন প্রজন্মের বাবুর্চিরা পারিবারিক দোকানের পাশে ছোট রান্নাঘর খুলছেন; একই মসলা, তবে কম তেল ও ছোট পরিবেশন। পুরোনো বাবুর্চিরা প্রথমে সন্দেহ করেন, পরে নীরবে কৌতূহলী হন।' },
        { type: 'quote', text: 'The recipe is not a secret. The patience is. Nobody wants to stand over a pot for six hours anymore.', textBn: 'রেসিপি গোপন নয়, ধৈর্যটাই গোপন। ছয় ঘণ্টা হাঁড়ির পাশে দাঁড়ানোর কেউ আর নেই।', cite: 'A third-generation cook in Chawkbazar', citeBn: 'চকবাজারের তৃতীয় প্রজন্মের এক বাবুর্চি' }
      ]
    },
    {
      id: 'nw-030',
      sectionId: 'entertainment',
      title: 'Restored 1971 photographs go on display at gallery',
      titleBn: '১৯৭১ সালের দুর্লভ ছবির প্রদর্শনী',
      subtitle: 'Forty images, many never exhibited before, document daily life during the Liberation War.',
      subtitleBn: 'মুক্তিযুদ্ধের সময়ের দৈনন্দিন জীবন তুলে ধরা ৪০টি ছবি, যার অনেকগুলো আগে কখনো প্রদর্শিত হয়নি।',
      cover: image('1452587925148-ce544e77e70d', 1400),
      caption: 'Old contact prints and negatives from the archive.',
      captionBn: 'আর্কাইভ থেকে পুরোনো কনট্যাক্ট প্রিন্ট ও নেগেটিভ।',
      credit: 'Unsplash',
      authorId: 'a7',
      publishedAt: '2026-11-12T15:00:00+06:00',
      updatedAt: '2026-11-12T15:00:00+06:00',
      readMinutes: 4,
      tags: ['History', 'Exhibition', '1971'],
      tagsBn: ['ইতিহাস', 'প্রদর্শনী', '১৯৭১'],
      breaking: false,
      lead: false,
      views: 14800,
      body: [
        { type: 'p', text: 'An exhibition of 40 photographs from 1971 opened at a Dhanmondi gallery on Wednesday. Many of the prints were restored from damaged negatives kept in family collections for more than five decades.', textBn: 'বুধবার ধানমন্ডির একটি গ্যালারিতে ১৯৭১ সালের ৪০টি ছবির প্রদর্শনী শুরু হয়েছে। অনেক ছবি পাঁচ দশকের বেশি সময় পারিবারিক সংগ্রহে রাখা ক্ষতিগ্রস্ত নেগেটিভ থেকে পুনরুদ্ধার করা হয়েছে।' },
        { type: 'h2', text: 'The ordinary beside the extraordinary', textBn: 'অসাধারণের পাশে সাধারণ' },
        { type: 'p', text: 'The photographs show refugee camps, field hospitals, classrooms in the open and families cooking together. Curators deliberately avoided iconic battle images to focus on how people lived through the war.', textBn: 'ছবিতে দেখা যায় শরণার্থী শিবির, মাঠ হাসপাতাল, খোলা আকাশের নিচে ক্লাস ও একসঙ্গে রান্নারত পরিবার। কিউরেটররা ইচ্ছা করেই যুদ্ধের পরিচিত ছবি এড়িয়ে গেছেন, মানুষের যুদ্ধকালীন জীবনকে সামনে এনেছেন।' },
        { type: 'quote', text: 'History is not only the moment a document is signed. It is also the pot that was still cooking that evening.', textBn: 'ইতিহাস শুধু কাগজে সই হওয়ার মুহূর্ত নয়। সেদিন সন্ধ্যায় যে হাঁড়ি তখনো রান্না হচ্ছিল, সেটিও ইতিহাস।', cite: 'The exhibition curator', citeBn: 'প্রদর্শনীর কিউরেটর' }
      ]
    },
    {
      id: 'nw-031',
      sectionId: 'technology',
      title: 'Bangladesh publishes draft national AI policy for feedback',
      titleBn: 'জাতীয় এআই নীতির খসড়া জনমতের জন্য প্রকাশ',
      subtitle: 'The draft proposes an ethics board, data-sharing rules and a fund for Bangla-language AI research.',
      subtitleBn: 'খসড়ায় নৈতিকতা বোর্ড, ডেটা শেয়ারিং নীতি ও বাংলা ভাষার এআই গবেষণার তহবিলের প্রস্তাব।',
      cover: image('1550751827-4bd374c3f58b', 1400),
      caption: 'A circuit board close-up.',
      captionBn: 'একটি সার্কিট বোর্ডের ক্লোজ-আপ।',
      credit: 'Unsplash',
      authorId: 'a6',
      publishedAt: '2026-11-14T09:45:00+06:00',
      updatedAt: '2026-11-14T09:45:00+06:00',
      readMinutes: 5,
      tags: ['AI', 'Policy', 'Technology'],
      tagsBn: ['এআই', 'নীতি', 'প্রযুক্তি'],
      breaking: false,
      lead: false,
      views: 17600,
      body: [
        { type: 'p', text: 'The government published a draft national artificial intelligence policy on Thursday, opening a 45-day public consultation. It proposes a standing ethics board and rules for sharing public-sector data with researchers.', textBn: 'বৃহস্পতিবার জাতীয় কৃত্রিম বুদ্ধিমত্তা নীতির খসড়া প্রকাশ করেছে সরকার, যা ৪৫ দিনের জনপরামর্শের জন্য খোলা থাকবে। খসড়ায় স্থায়ী নৈতিকতা বোর্ড ও গবেষকদের সঙ্গে সরকারি ডেটা শেয়ারের নিয়মের প্রস্তাব আছে।' },
        { type: 'h2', text: 'A fund for Bangla models', textBn: 'বাংলা মডেলের জন্য তহবিল' },
        { type: 'p', text: 'The draft sets aside money for open Bangla-language datasets, speech recognition and translation tools. It also asks companies using automated decisions in hiring or lending to publish a plain-language impact note.', textBn: 'খসড়ায় উন্মুক্ত বাংলা ডেটাসেট, ভয়েস রিকগনিশন ও অনুবাদ প্রযুক্তির জন্য অর্থ রাখা হয়েছে। নিয়োগ বা ঋণে স্বয়ংক্রিয় সিদ্ধান্ত ব্যবহারকারী প্রতিষ্ঠানকে সহজ ভাষায় প্রভাবের নোট প্রকাশের কথাও বলা হয়েছে।' },
        { type: 'quote', text: 'A policy written only in English will not reach the people it is meant to protect. The consultation has to be genuinely bilingual.', textBn: 'শুধু ইংরেজিতে লেখা নীতি যাদের রক্ষা করার কথা তাদের কাছে পৌঁছাবে না। জনপরামর্শ সত্যিই দ্বিভাষিক হতে হবে।', cite: 'A researcher at a Dhaka university', citeBn: 'ঢাকার একটি বিশ্ববিদ্যালয়ের গবেষক' }
      ]
    },
    {
      id: 'nw-032',
      sectionId: 'technology',
      title: 'Mobile financial services hit record 1.4b transactions',
      titleBn: 'মোবাইল আর্থিক সেবায় রেকর্ড ১৪০ কোটি লেনদেন',
      subtitle: 'October’s volume rose 12% year on year, with merchant payments growing faster than cash-in and cash-out.',
      subtitleBn: 'অক্টোবরে লেনদেন বেড়েছে ১২%; ক্যাশ ইন-আউটের চেয়ে দ্রুত বাড়ছে দোকানে পেমেন্ট।',
      cover: image('1460925895917-afdab827c52f', 1400),
      caption: 'A payments dashboard on a laptop.',
      captionBn: 'ল্যাপটপে পেমেন্ট ড্যাশবোর্ড।',
      credit: 'Unsplash',
      authorId: 'a6',
      publishedAt: '2026-11-13T11:35:00+06:00',
      updatedAt: '2026-11-13T11:35:00+06:00',
      readMinutes: 4,
      tags: ['Fintech', 'Mobile money', 'Economy'],
      tagsBn: ['ফিনটেক', 'মোবাইল ব্যাংকিং', 'অর্থনীতি'],
      breaking: false,
      lead: false,
      views: 10800,
      body: [
        { type: 'p', text: 'Mobile financial services processed a record 1.4 billion transactions in October, 12% more than a year earlier, central bank data showed on Thursday.', textBn: 'বৃহস্পতিবার কেন্দ্রীয় ব্যাংকের তথ্যে দেখা যায়, অক্টোবরে মোবাইল আর্থিক সেবায় রেকর্ড ১৪০ কোটি লেনদেন হয়েছে, গত বছরের একই সময়ের চেয়ে ১২ শতাংশ বেশি।' },
        { type: 'h2', text: 'Paying a shop, not just a person', textBn: 'দোকানে পেমেন্ট, শুধু ব্যক্তি নয়' },
        { type: 'p', text: 'Merchant payments grew 28%, faster than cash-in and cash-out, as small shops adopted QR codes. Average transaction value fell slightly, suggesting more small, frequent payments.', textBn: 'ছোট দোকানগুলো QR কোড নেওয়া শুরু করায় মার্চেন্ট পেমেন্ট বেড়েছে ২৮ শতাংশ, ক্যাশ ইন-আউটের চেয়ে দ্রুত। গড় লেনদেনের অঙ্ক কিছুটা কমেছে, অর্থাৎ লেনদেন ছোট ও ঘন ঘন হচ্ছে।' },
        { type: 'quote', text: 'The growth story has moved from sending money home to paying at the counter. That is a different kind of trust.', textBn: 'প্রবৃদ্ধির গল্প এখন বাড়িতে টাকা পাঠানো থেকে কাউন্টারে দেওয়ায় সরে গেছে। এটি ভিন্ন ধরনের আস্থা।', cite: 'A fintech product manager', citeBn: 'এক ফিনটেক পণ্য ব্যবস্থাপক' }
      ]
    },
    {
      id: 'nw-033',
      sectionId: 'technology',
      title: 'Local startup builds low-cost flood sensors for char areas',
      titleBn: 'বাংলাদেশি স্টার্টআপের কম খরচের বন্যা সেন্সর',
      subtitle: 'The solar-powered devices send water-level alerts by SMS, giving families three to six hours of warning.',
      subtitleBn: 'সৌরচালিত এই ডিভাইসগুলো এসএমএসে পানির উচ্চতা জানায়; তিন থেকে ছয় ঘণ্টা আগে সতর্কতা মেলে।',
      cover: image('1526374965328-7f61d4dc18c5', 1400),
      caption: 'Lines of code on a monitor.',
      captionBn: 'মনিটরে কোডের সারি।',
      credit: 'Unsplash',
      authorId: 'a6',
      publishedAt: '2026-11-13T08:20:00+06:00',
      updatedAt: '2026-11-13T08:20:00+06:00',
      readMinutes: 4,
      tags: ['Startup', 'Climate tech', 'SMS'],
      tagsBn: ['স্টার্টআপ', 'জলবায়ু প্রযুক্তি', 'এসএমএস'],
      breaking: false,
      lead: false,
      views: 7600,
      body: [
        { type: 'p', text: 'A Dhaka-based startup has installed 120 solar-powered flood sensors in char villages along the Jamuna, each sending water-level readings by SMS every 15 minutes.', textBn: 'যমুনার চরাঞ্চলে ১২০টি সৌরচালিত বন্যা সেন্সর বসিয়েছে ঢাকার একটি স্টার্টআপ। প্রতিটি সেন্সর ১৫ মিনিট পরপর এসএমএসে পানির উচ্চতা পাঠায়।' },
        { type: 'h2', text: 'From reading to warning', textBn: 'পাঠ থেকে সতর্কতা' },
        { type: 'p', text: 'A simple rule engine compares the reading with the local danger level and sends a Bangla alert to registered phones. The team says the system usually gives three to six hours of warning, enough to move livestock and papers to higher ground.', textBn: 'একটি সহজ নিয়ম-ভিত্তিক সিস্টেম পাঠটি স্থানীয় বিপদসীমার সঙ্গে মিলিয়ে নিবন্ধিত ফোনে বাংলা সতর্কতা পাঠায়। দলটির দাবি, সাধারণত তিন থেকে ছয় ঘণ্টা আগে সতর্কতা মেলে, যা গবাদি পশু ও কাগজপত্র উঁচু জায়গায় নিতে যথেষ্ট।' },
        { type: 'quote', text: 'The hard part is not the sensor. It is keeping 120 devices alive through monsoon, dust and no network.', textBn: 'কঠিন অংশটি সেন্সর নয়। বর্ষা, ধুলা আর নেটওয়ার্ক ছাড়া ১২০টি ডিভাইস সচল রাখাই আসল চ্যালেঞ্জ।', cite: 'A co-founder of the startup', citeBn: 'স্টার্টআপটির এক সহপ্রতিষ্ঠাতা' }
      ]
    },
    {
      id: 'nw-034',
      sectionId: 'technology',
      title: 'Undersea cable repair restores internet speed',
      titleBn: 'সাবমেরিন কেবল মেরামতে ইন্টারনেট গতি স্বাভাবিক',
      subtitle: 'A fault 1,200km off the coast had cut capacity by a third for nine days.',
      subtitleBn: 'উপকূল থেকে ১,২০০ কিলোমিটার দূরে ত্রুটির কারণে নয় দিন ধরে এক-তৃতীয়াংশ সক্ষমতা কম ছিল।',
      cover: image('1498050108023-c5249f4df085', 1400),
      caption: 'Code on a laptop screen at a network operations desk.',
      captionBn: 'নেটওয়ার্ক অপারেশন্স ডেস্কে ল্যাপটপ স্ক্রিনে কোড।',
      credit: 'Unsplash',
      authorId: 'a6',
      publishedAt: '2026-11-14T12:30:00+06:00',
      updatedAt: '2026-11-14T12:30:00+06:00',
      readMinutes: 3,
      tags: ['Internet', 'Infrastructure', 'Technology'],
      tagsBn: ['ইন্টারনেট', 'অবকাঠামো', 'প্রযুক্তি'],
      breaking: true,
      lead: false,
      views: 15900,
      body: [
        { type: 'p', text: 'Internet speeds returned to normal on Friday after engineers repaired a fault in a submarine cable about 1,200 kilometres off the coast, operators said.', textBn: 'উপকূল থেকে প্রায় ১,২০০ কিলোমিটার দূরে সাবমেরিন কেবলের ত্রুটি মেরামতের পর শুক্রবার ইন্টারনেট গতি স্বাভাবিক হয়েছে বলে জানিয়েছেন অপারেটররা।' },
        { type: 'h2', text: 'Nine days of reduced capacity', textBn: 'নয় দিন কম সক্ষমতা' },
        { type: 'p', text: 'The fault cut about a third of the country’s international bandwidth, slowing video calls and file transfers during peak hours. A repair ship reached the site on Wednesday and completed the splice in 14 hours.', textBn: 'ত্রুটির কারণে দেশের আন্তর্জাতিক ব্যান্ডউইথের প্রায় এক-তৃতীয়াংশ কমে যায়; পিক আওয়ারে ভিডিও কল ও ফাইল ট্রান্সফার ধীর হয়ে পড়ে। বুধবার মেরামত জাহাজ ঘটনাস্থলে পৌঁছে ১৪ ঘণ্টায় জোড়া লাগানোর কাজ শেষ করে।' },
        { type: 'quote', text: 'A single cable cut should not be able to slow the whole country. More routes are the only real redundancy.', textBn: 'একটি কেবল কাটলে সারা দেশ ধীর হয়ে যাওয়ার কথা নয়। একমাত্র আসল বিকল্প আরও রুট।', cite: 'A network engineer at a local operator', citeBn: 'এক স্থানীয় অপারেটরের নেটওয়ার্ক প্রকৌশলী' }
      ]
    },
    {
      id: 'nw-035',
      sectionId: 'technology',
      title: 'Universities add mandatory data literacy course',
      titleBn: 'বিশ্ববিদ্যালয়ে বাধ্যতামূলক ডেটা লিটারেসি কোর্স',
      subtitle: 'From next academic year, first-year students will take a two-credit course on statistics, privacy and AI tools.',
      subtitleBn: 'পরবর্তী শিক্ষাবর্ষ থেকে প্রথম বর্ষের শিক্ষার্থীদের দুই ক্রেডিটের কোর্স করতে হবে — পরিসংখ্যান, গোপনীয়তা ও এআই।',
      cover: image('1519389950473-47ba0277781c', 1400),
      caption: 'Laptops and notebooks in a university workshop.',
      captionBn: 'একটি বিশ্ববিদ্যালয় কর্মশালায় ল্যাপটপ ও নোটবুক।',
      credit: 'Unsplash',
      authorId: 'a6',
      publishedAt: '2026-11-12T14:20:00+06:00',
      updatedAt: '2026-11-12T14:20:00+06:00',
      readMinutes: 3,
      tags: ['Education', 'Data', 'AI'],
      tagsBn: ['শিক্ষা', 'ডেটা', 'এআই'],
      breaking: false,
      lead: false,
      views: 6400,
      body: [
        { type: 'p', text: 'Public universities will introduce a mandatory two-credit data literacy course for first-year students from the next academic year, the education ministry said on Wednesday.', textBn: 'বুধবার শিক্ষা মন্ত্রণালয় জানায়, পরবর্তী শিক্ষাবর্ষ থেকে সরকারি বিশ্ববিদ্যালয়ের প্রথম বর্ষের শিক্ষার্থীদের জন্য দুই ক্রেডিটের বাধ্যতামূলক ডেটা লিটারেসি কোর্স চালু হবে।' },
        { type: 'h2', text: 'Statistics, privacy and AI', textBn: 'পরিসংখ্যান, গোপনীয়তা ও এআই' },
        { type: 'p', text: 'The course covers reading a dataset, spotting misleading charts, basic privacy law and using AI tools responsibly. It will be assessed through a project rather than a written exam.', textBn: 'কোর্সে ডেটাসেট পড়া, বিভ্রান্তিকর চার্ট চিহ্নিত করা, প্রাথমিক গোপনীয়তা আইন ও এআই হাতিয়ার দায়িত্বশীলভাবে ব্যবহার শেখানো হবে। লিখিত পরীক্ষার বদলে প্রকল্পে মূল্যায়ন হবে।' },
        { type: 'quote', text: 'Students already use these tools every day. The course simply gives them the vocabulary to ask what the tool is doing.', textBn: 'শিক্ষার্থীরা প্রতিদিনই এই হাতিয়ার ব্যবহার করে। কোর্স শুধু জিজ্ঞেস করার ভাষা দেবে — হাতিয়ারটি আসলে কী করছে?', cite: 'A curriculum committee member', citeBn: 'পাঠ্যক্রম কমিটির এক সদস্য' }
      ]
    },
    {
      id: 'nw-036',
      sectionId: 'opinion',
      title: "Dhaka's buses need a design rethink, not just a fare rise",
      titleBn: 'ঢাকার বাস: শুধু ভাড়া নয়, নকশা বদলাতে হবে',
      subtitle: 'A fare rise without reliability, shelters or route information asks passengers to pay more for the same chaos.',
      subtitleBn: 'নির্ভরযোগ্যতা, শেল্টার ও রুটের তথ্য না থাকলে ভাড়া বাড়ানো মানে একই বিশৃঙ্খলার জন্য বেশি টাকা চাওয়া।',
      cover: image('1544620347-c4fd4a3d5957', 1400),
      caption: 'A bus at a Dhaka terminal after dark.',
      captionBn: 'অন্ধকারের পর ঢাকার টার্মিনালে একটি বাস।',
      credit: 'Unsplash',
      authorId: 'a8',
      publishedAt: '2026-11-14T10:00:00+06:00',
      updatedAt: '2026-11-14T10:00:00+06:00',
      readMinutes: 4,
      tags: ['Opinion', 'Transport', 'Dhaka'],
      tagsBn: ['মতামত', 'যোগাযোগ', 'ঢাকা'],
      breaking: false,
      lead: false,
      views: 9300,
      body: [
        { type: 'p', text: 'Another fare rise, another promise of better service. Dhaka’s bus passengers have heard both before, usually in the same sentence and usually without a timetable attached.', textBn: 'আরেকবার ভাড়া বাড়ল, আরেকবার ভালো সেবার প্রতিশ্রুতি। ঢাকার বাসযাত্রীরা দুটোই আগে শুনেছেন — সাধারণত একই বাক্যে, আর প্রায়ই কোনো সময়সূচি ছাড়াই।' },
        { type: 'h2', text: 'The problem is the system, not the price', textBn: 'সমস্যা দামে নয়, ব্যবস্থায়' },
        { type: 'p', text: 'A passenger cannot plan a journey because there is no reliable map, no live arrival information and no guarantee that the last bus will run. Raising the fare without fixing those basics is not a reform. It is a surcharge on uncertainty.', textBn: 'যাত্রী যাত্রার পরিকল্পনা করতে পারেন না, কারণ ভরসার মতো ম্যাপ নেই, লাইভ আগমন তথ্য নেই, শেষ বাসটি চলবে তার নিশ্চয়তাও নেই। এসব মৌলিক বিষয় ঠিক না করে ভাড়া বাড়ানো সংস্কার নয় — অনিশ্চয়তার ওপর অতিরিক্ত চার্জ।' },
        { type: 'quote', text: 'A bus is not a private car with more seats. It is public infrastructure, and it should be planned like one.', textBn: 'বাস বেশি আসনের ব্যক্তিগত গাড়ি নয়। এটি গণঅবকাঠামো, এবং সেইভাবেই পরিকল্পনা করা উচিত।', cite: 'Shafiq Ahmed', citeBn: 'শফিক আহমেদ' }
      ]
    },
    {
      id: 'nw-037',
      sectionId: 'opinion',
      title: 'The quiet cost of unpaid care work',
      titleBn: 'অবৈতনিক যত্নকাজের নীরব মূল্য',
      subtitle: 'Women in Bangladesh spend nearly four hours a day on unpaid care. The economy counts none of it.',
      subtitleBn: 'বাংলাদেশে নারীরা দিনে প্রায় চার ঘণ্টা অবৈতনিক যত্নকাজে দেন। অর্থনীতি এর কোনো হিসাব রাখে না।',
      cover: image('1584515933487-779824d29309', 1400),
      caption: 'Hands holding hands at home.',
      captionBn: 'বাড়িতে হাত ধরে রাখা হাত।',
      credit: 'Unsplash',
      authorId: 'a8',
      publishedAt: '2026-11-13T09:30:00+06:00',
      updatedAt: '2026-11-13T09:30:00+06:00',
      readMinutes: 5,
      tags: ['Opinion', 'Gender', 'Labour'],
      tagsBn: ['মতামত', 'লিঙ্গ', 'শ্রম'],
      breaking: false,
      lead: false,
      views: 8700,
      body: [
        { type: 'p', text: 'Every morning, before the first bus leaves, somebody has already cooked, cleaned, fed a child and checked on an elderly parent. That work is essential. It is also invisible in every national account.', textBn: 'প্রতিদিন সকালে প্রথম বাস ছাড়ার আগেই কেউ রান্না করেছে, ঘর পরিষ্কার করেছে, শিশুকে খাইয়েছে, বয়স্ক বাবা-মায়ের খোঁজ নিয়েছে। এই কাজ অপরিহার্য। অথচ জাতীয় হিসাবের কোথাও এটি নেই।' },
        { type: 'h2', text: 'What we do not measure', textBn: 'যা আমরা মাপি না' },
        { type: 'p', text: 'Time-use surveys in Bangladesh consistently show women spending three to five hours a day more than men on unpaid care. That gap decides who can take a paid job, who can study and who can leave an abusive home.', textBn: 'বাংলাদেশের সময় ব্যবহার জরিপে বারবার দেখা যায়, নারীরা পুরুষের চেয়ে দিনে তিন থেকে পাঁচ ঘণ্টা বেশি অবৈতনিক যত্নকাজ করেন। এই ব্যবধানই ঠিক করে কে চাকরি নিতে পারবে, কে পড়তে পারবে, কে নির্যাতনের ঘর ছাড়তে পারবে।' },
        { type: 'quote', text: 'Care is not a favour performed out of love. It is work that keeps every other workplace running.', textBn: 'যত্ন ভালোবাসার উপকার নয়। এটি এমন কাজ যা বাকি সব কর্মক্ষেত্র চালু রাখে।', cite: 'Shafiq Ahmed', citeBn: 'শফিক আহমেদ' }
      ]
    },
    {
      id: 'nw-038',
      sectionId: 'opinion',
      title: "A city that remembers: preserving Old Dhaka's archives",
      titleBn: 'স্মৃতি ধরে রাখা শহর: পুরান ঢাকার আর্কাইভ',
      subtitle: 'Family papers, shop ledgers and photographs are being digitised before they disappear.',
      subtitleBn: 'হারিয়ে যাওয়ার আগে পারিবারিক কাগজপত্র, দোকানের খাতা ও ছবি ডিজিটাল করা হচ্ছে।',
      cover: image('1524995997946-a1c2e315a42f', 1400),
      caption: 'Shelves of old books and papers in a private archive.',
      captionBn: 'ব্যক্তিগত আর্কাইভে পুরোনো বই ও কাগজের তাক।',
      credit: 'Unsplash',
      authorId: 'a8',
      publishedAt: '2026-11-12T19:15:00+06:00',
      updatedAt: '2026-11-12T19:15:00+06:00',
      readMinutes: 4,
      tags: ['Opinion', 'Heritage', 'Old Dhaka'],
      tagsBn: ['মতামত', 'ঐতিহ্য', 'পুরান ঢাকা'],
      breaking: false,
      lead: false,
      views: 5100,
      body: [
        { type: 'p', text: 'Old Dhaka is usually discussed through its buildings. Less often through the paper it has left behind: wedding invitations, shop ledgers, letters, court records and photographs kept in cupboards.', textBn: 'পুরান ঢাকা নিয়ে সাধারণত ভবনগুলোর কথা বলা হয়। কিন্তু এর পেছনে থাকা কাগজ নিয়ে কম কথা হয়: বিয়ের কার্ড, দোকানের খাতা, চিঠি, আদালতের নথি আর আলমারিতে রাখা ছবি।' },
        { type: 'h2', text: 'Digitise before the monsoon', textBn: 'বর্ষার আগেই ডিজিটাল করুন' },
        { type: 'p', text: 'A small group of researchers is scanning family collections for free, then returning the originals with a digital copy. The urgency is physical: damp, insects and redevelopment are destroying paper faster than anyone can catalogue it.', textBn: 'কয়েকজন গবেষকের একটি ছোট দল বিনামূল্যে পারিবারিক সংগ্রহ স্ক্যান করছে, তারপর ডিজিটাল কপিসহ মূল কাগজ ফিরিয়ে দিচ্ছে। তাড়া আছে: আর্দ্রতা, পোকা ও পুনর্নির্মাণ কাগজ নষ্ট করছে তালিকা করার আগেই।' },
        { type: 'quote', text: 'If we lose the paper, we do not lose a document. We lose the only proof that an ordinary life happened here.', textBn: 'কাগজ হারালে শুধু একটি নথি হারায় না। এখানে একটি সাধারণ জীবন ছিল — তার একমাত্র প্রমাণটুকুও হারায়।', cite: 'Shafiq Ahmed', citeBn: 'শফিক আহমেদ' }
      ]
    },
    {
      id: 'nw-039',
      sectionId: 'opinion',
      title: 'Climate adaptation begins at the union parishad',
      titleBn: 'জলবায়ু অভিযোজন শুরু ইউনিয়ন পরিষদ থেকে',
      subtitle: 'Local councils know which roads flood first. They need money and authority, not another workshop.',
      subtitleBn: 'কোন রাস্তা আগে ডোবে, ইউনিয়ন পরিষদ জানে। দরকার অর্থ ও ক্ষমতা, আরেকটি কর্মশালা নয়।',
      cover: image('1542601906990-b4d3fb778b09', 1400),
      caption: 'Hands planting a sapling in the soil.',
      captionBn: 'মাটিতে চারা রোপণ করা হাত।',
      credit: 'Unsplash',
      authorId: 'a8',
      publishedAt: '2026-11-12T07:50:00+06:00',
      updatedAt: '2026-11-12T07:50:00+06:00',
      readMinutes: 4,
      tags: ['Opinion', 'Climate', 'Local government'],
      tagsBn: ['মতামত', 'জলবায়ু', 'স্থানীয় সরকার'],
      breaking: false,
      lead: false,
      views: 4700,
      body: [
        { type: 'p', text: 'National adaptation plans are written in Dhaka. The work happens in places like Shyamnagar, Chilmari and Companiganj, where a union parishad member knows exactly which culvert blocks first.', textBn: 'জাতীয় অভিযোজন পরিকল্পনা লেখা হয় ঢাকায়। কাজ হয় শ্যামনগর, চিলমারী ও কোম্পানীগঞ্জের মতো জায়গায়, যেখানে ইউনিয়ন পরিষদের একজন সদস্য জানেন কোন কালভার্টটি আগে আটকায়।' },
        { type: 'h2', text: 'Give councils a budget line', textBn: 'পরিষদকে বাজেট লাইন দিন' },
        { type: 'p', text: 'Most councils have the knowledge but not the money to raise a embankment or clear a drainage channel before the water arrives. A dedicated, predictable adaptation grant would do more than another training session.', textBn: 'অধিকাংশ পরিষদের জ্ঞান আছে, কিন্তু পানি আসার আগে বাঁধ উঁচু করা বা নালা পরিষ্কার করার টাকা নেই। নির্দিষ্ট ও পূর্বানুমানযোগ্য অভিযোজন অনুদান আরেকটি প্রশিক্ষণের চেয়ে বেশি কাজে দেবে।' },
        { type: 'quote', text: 'Adaptation is not a project that arrives in a jeep. It is a decision made before the water reaches the road.', textBn: 'অভিযোজন জিপে করে আসা কোনো প্রকল্প নয়। এটা এমন সিদ্ধান্ত যা পানি রাস্তায় পৌঁছানোর আগেই নিতে হয়।', cite: 'Shafiq Ahmed', citeBn: 'শফিক আহমেদ' }
      ]
    },
    {
      id: 'nw-040',
      sectionId: 'opinion',
      title: 'What the budget misses about young workers',
      titleBn: 'বাজেটে তরুণ শ্রমিকরা কোথায়',
      subtitle: 'Training pledges are welcome, but without childcare, transport and safe housing they do not add up to jobs.',
      subtitleBn: 'প্রশিক্ষণের প্রতিশ্রুতি ভালো, কিন্তু শিশুযত্ন, যাতায়াত ও নিরাপদ আবাসন ছাড়া কর্মসংস্থান হয় না।',
      cover: image('1552664730-d307ca884978', 1400),
      caption: 'A training and planning session in progress.',
      captionBn: 'চলমান এক প্রশিক্ষণ ও পরিকল্পনা সভা।',
      credit: 'Unsplash',
      authorId: 'a8',
      publishedAt: '2026-11-11T16:30:00+06:00',
      updatedAt: '2026-11-11T16:30:00+06:00',
      readMinutes: 4,
      tags: ['Opinion', 'Budget', 'Youth'],
      tagsBn: ['মতামত', 'বাজেট', 'তরুণ'],
      breaking: false,
      lead: false,
      views: 6200,
      body: [
        { type: 'p', text: 'The revised budget adds money for skills training, which is welcome. But a certificate does not help a young woman who cannot afford the bus to the training centre or find someone to look after her child.', textBn: 'সংশোধিত বাজেটে দক্ষতা প্রশিক্ষণের টাকা বেড়েছে, যা স্বাগত। কিন্তু যে তরুণী প্রশিক্ষণ কেন্দ্রে যাওয়ার বাস ভাড়া দিতে পারেন না বা সন্তানকে দেখার কাউকে পান না, তার জন্য সনদ কাজে আসে না।' },
        { type: 'h2', text: 'The missing three', textBn: 'যে তিনটি অনুপস্থিত' },
        { type: 'p', text: 'Childcare, safe transport and affordable housing are the three costs that keep young workers out of the formal labour market. They rarely appear in skills programmes because they sit across three ministries.', textBn: 'শিশুযত্ন, নিরাপদ যাতায়াত ও সাশ্রয়ী আবাসন — এই তিন খরচই তরুণ শ্রমিকদের আনুষ্ঠানিক শ্রমবাজার থেকে দূরে রাখে। তিন মন্ত্রণালয়ে ছড়িয়ে থাকায় এগুলো দক্ষতা কর্মসূচিতে প্রায়ই আসে না।' },
        { type: 'quote', text: 'A job is not just a salary. It is a bus, a crèche and a room you can lock at night.', textBn: 'চাকরি মানে শুধু বেতন নয়। একটি বাস, একটি শিশুযত্ন কেন্দ্র আর রাতে তালা দেওয়ার মতো একটি ঘরও।', cite: 'Shafiq Ahmed', citeBn: 'শফিক আহমেদ' }
      ]
    }
  ];

  window.NEWS = {
    sections: sections,
    authors: authors,
    articles: articles,
    /* Video stories: native MP4 + poster, played in the modal. */
    videos: [
      {
        id: 'v-city',
        title: 'Dhaka after dark: the city that keeps moving',
        titleBn: 'রাতের ঢাকা: থমকে দাঁড়ায় না যে শহর',
        src: 'https://assets.mixkit.co/videos/11/11-720.mp4',
        thumb: 'https://assets.mixkit.co/videos/11/11-thumb-720-0.jpg',
        duration: '0:13',
        caption: 'Aerial footage of city traffic after sunset.',
        captionBn: 'সূর্যাস্তের পর শহরের ট্র্যাফিকের এরিয়াল ফুটেজ।',
        credit: 'Mixkit'
      },
      {
        id: 'v-code',
        title: 'Inside the code: a Dhaka startup ships at midnight',
        titleBn: 'কোডের ভেতরে: মধ্যরাতে ঢাকার স্টার্টআপের কাজ',
        src: 'https://assets.mixkit.co/videos/9757/9757-720.mp4',
        thumb: 'https://assets.mixkit.co/videos/9757/9757-thumb-720-0.jpg',
        duration: '0:21',
        caption: 'Lines of code on a developer’s screen.',
        captionBn: 'ডেভেলপারের স্ক্রিনে কোডের সারি।',
        credit: 'Mixkit'
      },
      {
        id: 'v-harvest',
        title: 'The sunflower harvest that pays for school',
        titleBn: 'স্কুলের খরচ জোগানো সূর্যমুখীর ফসল',
        src: 'https://assets.mixkit.co/videos/4881/4881-720.mp4',
        thumb: 'https://assets.mixkit.co/videos/4881/4881-thumb-720-0.jpg',
        duration: '0:23',
        caption: 'A field of sunflowers on a sunny day.',
        captionBn: 'রোদেলা দিনে সূর্যমুখীর মাঠ।',
        credit: 'Mixkit'
      },
      {
        id: 'v-kitchen',
        title: 'A chef’s morning at a Dhaka grill house',
        titleBn: 'ঢাকার গ্রিল হাউসে এক বাবুর্চির সকাল',
        src: 'https://assets.mixkit.co/videos/4678/4678-720.mp4',
        thumb: 'https://assets.mixkit.co/videos/4678/4678-thumb-720-0.jpg',
        duration: '0:14',
        caption: 'A chef working over a large grill.',
        captionBn: 'বড় গ্রিলের ওপর কাজ করছেন এক বাবুর্চি।',
        credit: 'Mixkit'
      },
      {
        id: 'v-road',
        title: 'The highway that changed a hill district',
        titleBn: 'পাহাড়ি জেলা বদলে দেওয়া সড়ক',
        src: 'https://assets.mixkit.co/videos/41576/41576-720.mp4',
        thumb: 'https://assets.mixkit.co/videos/41576/41576-thumb-720-0.jpg',
        duration: '0:50',
        caption: 'A curved highway through a mountain range.',
        captionBn: 'পাহাড়ের ভেতর দিয়ে বাঁকানো মহাসড়ক।',
        credit: 'Mixkit'
      }
    ],
    /* Photo story carousel items. */
    photos: [
      {
        id: 'ps-1',
        title: 'After the rain',
        titleBn: 'বৃষ্টির পরে',
        cover: image('1547683905-f686c993aae5', 1400),
        caption: 'A flooded lane in the capital after an overnight storm.',
        captionBn: 'রাতের ঝড়ের পর রাজধানীর একটি পানিবন্দি গলি।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-2',
        title: 'The morning market',
        titleBn: 'সকালের বাজার',
        cover: image('1591189863430-ab87e120f312', 1400),
        caption: 'Vegetables arrive at a Dhaka kitchen market before sunrise.',
        captionBn: 'সূর্য ওঠার আগেই ঢাকার কাঁচাবাজারে সবজি আসে।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-3',
        title: 'Under the lights',
        titleBn: 'আলোর নিচে',
        cover: image('1540747913346-19e32dc3e97e', 1400),
        caption: 'The Mirpur stadium waits for the evening match.',
        captionBn: 'সন্ধ্যার ম্যাচের অপেক্ষায় মিরপুর স্টেডিয়াম।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-4',
        title: 'The last show',
        titleBn: 'শেষ প্রদর্শনী',
        cover: image('1489599849927-2ee91cede3ba', 1400),
        caption: 'Rows of seats after the final screening of the night.',
        captionBn: 'রাতের শেষ প্রদর্শনীর পর সারি সারি আসন।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-5',
        title: 'Old shelves, new readers',
        titleBn: 'পুরোনো তাক, নতুন পাঠক',
        cover: image('1524995997946-a1c2e315a42f', 1400),
        caption: 'A private archive in Old Dhaka being catalogued.',
        captionBn: 'তালিকাভুক্ত হচ্ছে পুরান ঢাকার একটি ব্যক্তিগত আর্কাইভ।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-6',
        title: 'Planting the chars',
        titleBn: 'চরে চারা রোপণ',
        cover: image('1542601906990-b4d3fb778b09', 1400),
        caption: 'Saplings going into the soil before the dry season.',
        captionBn: 'শুষ্ক মৌসুমের আগে মাটিতে চারা রোপণ।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-7',
        title: 'The last bus home',
        titleBn: 'বাড়ি ফেরার শেষ বাস',
        cover: image('1544620347-c4fd4a3d5957', 1400),
        caption: 'A bus at a city terminal after dark.',
        captionBn: 'অন্ধকারের পর শহরের টার্মিনালে একটি বাস।',
        credit: 'Unsplash'
      },
      {
        id: 'ps-8',
        title: 'The winter table',
        titleBn: 'শীতের টেবিল',
        cover: image('1504674900247-0877df9cc836', 1400),
        caption: 'A shared table of dishes in Old Dhaka.',
        captionBn: 'পুরান ঢাকায় একসঙ্গে খাবার টেবিল।',
        credit: 'Unsplash'
      }
    ],
    image: image,
    resize: resize,
    sectionById: function (id) {
      return sections.filter(function (s) { return s.id === id; })[0] || null;
    },
    authorById: function (id) {
      return authors.filter(function (a) { return a.id === id; })[0] || null;
    },
    articleById: function (id) {
      return articles.filter(function (a) { return a.id === id; })[0] || null;
    },
    articlesBySection: function (id) {
      return articles.filter(function (a) { return a.sectionId === id; })
        .sort(function (a, b) { return new Date(b.publishedAt) - new Date(a.publishedAt); });
    },
    latest: function () {
      return articles.slice().sort(function (a, b) { return new Date(b.publishedAt) - new Date(a.publishedAt); });
    },
    mostRead: function () {
      return articles.slice().sort(function (a, b) { return b.views - a.views; });
    },
    breaking: function () {
      return articles.filter(function (a) { return a.breaking; })
        .sort(function (a, b) { return new Date(b.publishedAt) - new Date(a.publishedAt); });
    }
  };
})();
