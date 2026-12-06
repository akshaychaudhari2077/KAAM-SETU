(() => {
  'use strict';

  const STORAGE_KEY = 'kaam_setu_state_v1';

  const I18N = {
    en: {
      tagline: 'Every skill matters',
      nav_home: 'Home',
      nav_workers: 'Find workers',
      nav_jobs: 'Find jobs',
      nav_post: 'Post a job',
      nav_dashboard: 'Dashboard',
      btn_login: 'Login / Join',
      hero_eyebrow: 'A digital identity for every skilled worker',
      hero_title: 'Your skill deserves<br><span>to be seen.</span>',
      hero_desc: 'Discover trusted local professionals, showcase real before-and-after work, carry a scannable QR Pehchaan card, and connect with verified local opportunities.',
      hero_cta_find: 'Find a skilled worker',
      hero_cta_create: 'Create worker profile',
      proof_1: 'Before & after portfolios',
      proof_2: 'Smart AI skill matching',
      proof_3: 'Printable QR Pehchaan ID',
      how_eyebrow: 'How it works',
      how_title: 'Work should find talent.',
      how_desc: 'A trusted digital bridge between skilled local workers and homeowners, contractors, and businesses.',
      feat_1_title: 'Digital Pehchaan & QR ID',
      feat_1_desc: 'Every worker gets a unique Worker ID and printable QR card that opens their verified profile and work history anywhere.',
      feat_2_title: 'Before & After Portfolios',
      feat_2_desc: 'Showcase real project photos, before-and-after transformations, and verified customer reviews instead of relying only on word of mouth.',
      feat_3_title: 'Smart AI & Voice Discovery',
      feat_3_desc: 'Describe what you need in plain language or voice in English, Hindi, or Marathi to instantly match with qualified local talent.',
      cta_eyebrow: 'Ready to get started?',
      cta_title: 'Every skill has a story. Let yours be discovered.',
      cta_btn: 'Join KAAM-SETU →',
      workers_eyebrow: 'Discover local talent',
      workers_title: 'Find skilled workers',
      workers_desc: 'Search verified profiles, compare before-and-after portfolios, or describe your requirement for smart matching.',
      jobs_eyebrow: 'Opportunities near you',
      jobs_title: 'Find work that fits',
      jobs_desc: 'Explore verified local jobs, view skill matches, and apply directly with your digital worker profile.',
      post_eyebrow: 'Hire local talent',
      post_title: 'Post a job',
      post_desc: 'Tell workers what you need. Clear details help matching workers apply faster.',
      reg_eyebrow: 'Get your digital identity',
      reg_title: 'Create your worker profile',
      reg_desc: 'Generate your unique Worker ID, QR Pehchaan Card, and showcase your real completed work.',
      dash_eyebrow: 'Your KAAM-SETU space',
      dash_title: 'Dashboard',
      dash_desc: 'Manage your digital identity, before-and-after portfolio, job applications, and hiring activity.'
    },
    hi: {
      tagline: 'हर हुनर की पहचान',
      nav_home: 'होम',
      nav_workers: 'कारीगर खोजें',
      nav_jobs: 'काम खोजें',
      nav_post: 'काम पोस्ट करें',
      nav_dashboard: 'डैशबोर्ड',
      btn_login: 'लॉगिन / जुड़ें',
      hero_eyebrow: 'हर कुशल कामगार की डिजिटल पहचान',
      hero_title: 'आपके हुनर को<br><span>पहचान मिलनी चाहिए।</span>',
      hero_desc: 'भरोसेमंद स्थानीय कारीगरों को खोजें, पहले और बाद के काम का पोर्टफोलियो दिखाएं, QR पहचान कार्ड पाएं और सीधे काम से जुड़ें।',
      hero_cta_find: 'कुशल कारीगर खोजें',
      hero_cta_create: 'प्रोफ़ाइल बनाएं',
      proof_1: 'पहले और बाद का पोर्टफोलियो',
      proof_2: 'स्मार्ट AI स्किल मैचिंग',
      proof_3: 'प्रिंट करने योग्य QR पहचान कार्ड',
      how_eyebrow: 'यह कैसे काम करता है',
      how_title: 'काम खुद हुनर तक पहुंचे।',
      how_desc: 'कुशल कारीगरों और ग्राहकों व ठेकेदारों के बीच एक भरोसेमंद डिजिटल सेतु।',
      feat_1_title: 'डिजिटल पहचान और QR कार्ड',
      feat_1_desc: 'हर कारीगर को एक अनोखी Worker ID और QR कार्ड मिलता है जिससे काम का इतिहास कहीं भी दिखाया जा सकता है।',
      feat_2_title: 'पहले और बाद का पोर्टफोलियो',
      feat_2_desc: 'सिर्फ जुबानी सिफारिश नहीं, असली प्रोजेक्ट फोटो और सत्यापित ग्राहक रिव्यू दिखाएं।',
      feat_3_title: 'स्मार्ट AI और आवाज़ से खोज',
      feat_3_desc: 'हिंदी, मराठी या अंग्रेजी में बोलकर या लिखकर तुरंत सही कारीगर या काम खोजें।',
      cta_eyebrow: 'शुरू करने के लिए तैयार?',
      cta_title: 'हर हुनर की एक कहानी है। अपनी पहचान बनाएं।',
      cta_btn: 'KAAM-SETU से जुड़ें →',
      workers_eyebrow: 'स्थानीय हुनर खोजें',
      workers_title: 'कुशल कारीगर खोजें',
      workers_desc: 'सत्यापित प्रोफ़ाइल देखें, काम की तुलना करें या अपनी जरूरत लिखकर स्मार्ट मैच पाएं।',
      jobs_eyebrow: 'आपके पास के अवसर',
      jobs_title: 'अपने लायक काम खोजें',
      jobs_desc: 'स्थानीय काम देखें, स्किल मैच जांचें और अपनी प्रोफ़ाइल से तुरंत आवेदन करें।',
      post_eyebrow: 'स्थानीय कारीगर चुनें',
      post_title: 'नया काम पोस्ट करें',
      post_desc: 'अपनी जरूरत और बजट बताएं ताकि सही कारीगर जल्दी संपर्क कर सकें।',
      reg_eyebrow: 'अपनी डिजिटल पहचान बनाएं',
      reg_title: 'कारीगर प्रोफ़ाइल बनाएं',
      reg_desc: 'अपनी अनोखी Worker ID, QR पहचान कार्ड और काम का पोर्टफोलियो तैयार करें।',
      dash_eyebrow: 'आपका KAAM-SETU स्पेस',
      dash_title: 'डैशबोर्ड',
      dash_desc: 'अपनी प्रोफ़ाइल, पोर्टफोलियो, आवेदन और हायरिंग गतिविधियों को संभालें।'
    },
    mr: {
      tagline: 'प्रत्येक कौशल्याची ओळख',
      nav_home: 'मुख्यपृष्ठ',
      nav_workers: 'कारागीर शोधा',
      nav_jobs: 'काम शोधा',
      nav_post: 'काम पोस्ट करा',
      nav_dashboard: 'डॅशबोर्ड',
      btn_login: 'लॉगिन / सहभागी व्हा',
      hero_eyebrow: 'प्रत्येक कुशल कामगाराची डिजिटल ओळख',
      hero_title: 'तुमच्या कौशल्याला<br><span>योग्य ओळख मिळो.</span>',
      hero_desc: 'विश्वासार्ह स्थानिक कारागीर शोधा, आधी-नंतरच्या कामाचा पोर्टफोलिओ दाखवा, QR ओळखपत्र मिळवा आणि नवीन कामांशी जोडा.',
      hero_cta_find: 'कुशल कारागीर शोधा',
      hero_cta_create: 'प्रोफाइल तयार करा',
      proof_1: 'आधी आणि नंतर पोर्टफोलिओ',
      proof_2: 'स्मार्ट AI कौशल्य जुळणी',
      proof_3: 'प्रिंट करण्यायोग्य QR ओळखपत्र',
      how_eyebrow: 'हे कसे काम करते',
      how_title: 'काम स्वतः कौशल्यापर्यंत पोहोचले पाहिजे.',
      how_desc: 'कुशल कारागीर आणि ग्राहक व कंत्राटदार यांच्यातील विश्वासू डिजिटल दुवा.',
      feat_1_title: 'डिजिटल ओळख आणि QR कार्ड',
      feat_1_desc: 'प्रत्येक कामगाराला युनिक Worker ID आणि QR कार्ड मिळते ज्यामुळे कामाचा इतिहास कुठेही दाखवता येतो.',
      feat_2_title: 'आधी व नंतर कामाचे फोटो',
      feat_2_desc: 'केवळ तोंडी शिफारसींवर अवलंबून न राहता खरे प्रोजेक्ट फोटो आणि ग्राहक रिव्ह्यू दाखवा.',
      feat_3_title: 'स्मार्ट AI व आवाजाद्वारे शोध',
      feat_3_desc: 'मराठी, हिंदी किंवा इंग्रजीत बोलून किंवा लिहून लगेच योग्य कारागीर शोधा.',
      cta_eyebrow: 'सुरुवात करायला तयार?',
      cta_title: 'प्रत्येक कौशल्याची एक कथा आहे. तुमची ओळख निर्माण करा.',
      cta_btn: 'KAAM-SETU मध्ये सामील व्हा →',
      workers_eyebrow: 'स्थानिक कौशल्य शोधा',
      workers_title: 'कुशल कारागीर शोधा',
      workers_desc: 'पडताळलेले प्रोफाइल पहा, कामाची तुलना करा किंवा गरज लिहून स्मार्ट मॅच मिळवा.',
      jobs_eyebrow: 'जवळच्या संधी',
      jobs_title: 'योग्य काम शोधा',
      jobs_desc: 'स्थानिक कामे पहा आणि तुमच्या डिजिटल प्रोफाइलवरून थेट अर्ज करा.',
      post_eyebrow: 'स्थानिक कारागीर नेमा',
      post_title: 'काम पोस्ट करा',
      post_desc: 'कामाचा तपशील, ठिकाण आणि बजेट स्पष्ट लिहा.',
      reg_eyebrow: 'तुमची डिजिटल ओळख मिळवा',
      reg_title: 'कामगार प्रोफाइल तयार करा',
      reg_desc: 'तुमचा युनिक Worker ID, QR ओळखपत्र आणि पोर्टफोलिओ तयार करा.',
      dash_eyebrow: 'तुमचे KAAM-SETU खाते',
      dash_title: 'डॅशबोर्ड',
      dash_desc: 'तुमचे प्रोफाइल, पोर्टफोलिओ, अर्ज आणि कामांची माहिती व्यवस्थापित करा.'
    }
  };

  function makeSvgPhoto(bg1, bg2, badge, title, accent) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>
      <rect width="600" height="360" fill="url(#g)"/>
      <circle cx="510" cy="70" r="90" fill="${accent}" opacity="0.18"/>
      <circle cx="95" cy="300" r="110" fill="${accent}" opacity="0.14"/>
      <rect x="34" y="34" width="136" height="32" rx="16" fill="${accent}"/>
      <text x="102" y="55" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">${badge}</text>
      <rect x="34" y="106" width="532" height="190" rx="18" fill="#ffffff" fill-opacity="0.72"/>
      <text x="64" y="185" font-family="Arial, sans-serif" font-size="30" font-weight="800" fill="#202437">${title}</text>
      <text x="64" y="226" font-family="Arial, sans-serif" font-size="17" fill="#5b6175">KAAM-SETU Verified Work Evidence</text>
      <rect x="64" y="250" width="160" height="8" rx="4" fill="${accent}" opacity="0.65"/>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const SEED_WORKERS = [
    {
      id: 'KS-MH-1042',
      name: 'Ramesh Patil',
      phone: '+91 98220 44118',
      profession: 'Electrician',
      experience: 8,
      skills: ['House Wiring', 'MCB Distribution Panel', 'Inverter & Solar Setup', 'Fault Diagnostics'],
      location: 'Pune, Kothrud',
      availability: 'Available',
      workType: 'Daily Wage & Contracts',
      rate: 950,
      verified: true,
      completedJobs: 34,
      about: 'Licensed residential & commercial electrician specializing in concealed copper wiring, earthing safety, and modular switchboards with clean finishing.',
      portfolio: [
        {
          id: 'p1',
          title: '3BHK Old Fuse Box → Modular MCB Panel',
          category: 'Panel Upgrade',
          description: 'Replaced exposed ceramic fuses with a 12-way Havells MCB & RCCB safety board and color-coded wiring.',
          beforeImg: makeSvgPhoto('#f3e7e4', '#e8d7d3', 'BEFORE', 'Exposed Old Fuse Wiring', '#b4493b'),
          afterImg: makeSvgPhoto('#ebe7ff', '#dff5ed', 'AFTER', 'Modular RCCB Safety Panel', '#5035c4')
        },
        {
          id: 'p2',
          title: 'Inverter + Surge Protection Installation',
          category: 'Power Backup',
          description: 'Clean wall-mounted battery setup with dedicated backup circuits for home office.',
          beforeImg: '',
          afterImg: makeSvgPhoto('#eef2ff', '#e4f7ef', 'COMPLETED', '2.5kVA Backup & Wiring', '#16845c')
        }
      ],
      reviews: [
        { author: 'Ananya Deshmukh', stars: 5, date: 'Nov 2026', comment: 'Rewired our entire 2BHK safely in 3 days. Very punctual and transparent with material billing.', verified: true },
        { author: 'Suresh Kulkarni', stars: 5, date: 'Oct 2026', comment: 'Diagnosed an intermittent short circuit that two others missed.', verified: true }
      ]
    },
    {
      id: 'KS-MH-1087',
      name: 'Sunita Vishwakarma',
      profession: 'Carpenter',
      phone: '+91 97654 31029',
      experience: 6,
      skills: ['Modular Kitchens', 'Wardrobe Sliding Doors', 'Door Framing', 'Waterproof Plywood'],
      location: 'Pune, Baner',
      availability: 'Available',
      workType: 'Project Contract',
      rate: 1100,
      verified: true,
      completedJobs: 27,
      about: 'Precision carpenter crafting termite-resistant modular kitchens, loft storage, and custom teak furniture with soft-close hardware.',
      portfolio: [
        {
          id: 'p3',
          title: 'Bare Kitchen Shell → L-Shaped Modular Kitchen',
          category: 'Modular Carpentry',
          description: 'Built BWP marine ply cabinets with matte acrylic shutters and soft-close tandem channels.',
          beforeImg: makeSvgPhoto('#f7ece2', '#eddacb', 'BEFORE', 'Empty Brick Kitchen Shell', '#a8680a'),
          afterImg: makeSvgPhoto('#f0edff', '#fff0e9', 'AFTER', 'Soft-Close Modular Kitchen', '#6548d9')
        }
      ],
      reviews: [
        { author: 'Meera Joshi', stars: 5, date: 'Nov 2026', comment: 'Super neat laminate edges and zero wastage of plywood sheets.', verified: true }
      ]
    },
    {
      id: 'KS-MH-1103',
      name: 'Imran Shaikh',
      profession: 'Plumber',
      phone: '+91 98192 77341',
      experience: 10,
      skills: ['CPVC Concealed Piping', 'Leak Detection', 'Bathroom Fittings', 'Overhead Tank & Motor'],
      location: 'Mumbai, Andheri',
      availability: 'Available',
      workType: 'Emergency Repairs',
      rate: 900,
      verified: true,
      completedJobs: 51,
      about: '10 years handling concealed plumbing, pressure pump installation, dampness leak tracing, and full bathroom renovations.',
      portfolio: [
        {
          id: 'p4',
          title: 'Rusted GI Pipe → Concealed CPVC Bathroom Line',
          category: 'Bathroom Renovation',
          description: 'Replaced corroded metal lines causing wall seepage with pressure-tested Ashirvad CPVC piping.',
          beforeImg: makeSvgPhoto('#f4e6e6', '#e9d4d4', 'BEFORE', 'Rusted GI Pipe Leakage', '#b83737'),
          afterImg: makeSvgPhoto('#e3f7ef', '#eef2ff', 'AFTER', 'Pressure-Tested CPVC Line', '#117a53')
        }
      ],
      reviews: [
        { author: 'Farhan Merchant', stars: 5, date: 'Nov 2026', comment: 'Fixed our bathroom seepage without breaking unnecessary tiles.', verified: true }
      ]
    },
    {
      id: 'KS-MH-1158',
      name: 'Lakshmi Devi',
      profession: 'Painter',
      phone: '+91 98901 66210',
      experience: 5,
      skills: ['Waterproof Primer', 'Wall Putty & Leveling', 'Royal Texture Finish', 'Exterior Weather Coat'],
      location: 'Pune, Wakad',
      availability: 'Weekends only',
      workType: 'Project Contract',
      rate: 850,
      verified: true,
      completedJobs: 19,
      about: 'Interior & exterior wall finishing specialist focused on damp-proof treatment, clean masking, and dust-free sanding.',
      portfolio: [
        {
          id: 'p5',
          title: 'Damp Peeling Wall → Waterproof Texture Feature Wall',
          category: 'Interior Painting',
          description: 'Scraped damp plaster, applied damp-block coat, 2 coats JK putty, and metallic texture.',
          beforeImg: makeSvgPhoto('#eee8e3', '#ddd4cc', 'BEFORE', 'Flaking & Damp Living Wall', '#8b5e3c'),
          afterImg: makeSvgPhoto('#f2efff', '#ffe9df', 'AFTER', 'Smooth Royal Texture Wall', '#6548d9')
        }
      ],
      reviews: [
        { author: 'Rohit Gokhale', stars: 5, date: 'Oct 2026', comment: 'Covered all furniture carefully and finished before Diwali deadline.', verified: true }
      ]
    },
    {
      id: 'KS-MH-1204',
      name: 'Vikram Chauhan',
      profession: 'Mason',
      phone: '+91 99234 55109',
      experience: 12,
      skills: ['Vitrified Tiling', 'Brick & Plaster Work', 'Bathroom Waterproofing', 'Granite Kitchen Platform'],
      location: 'Nashik, Gangapur',
      availability: 'Available',
      workType: 'Daily Wage & Contracts',
      rate: 1050,
      verified: true,
      completedJobs: 42,
      about: 'Master mason skilled in laser-leveled floor tiling, Dr. Fixit terrace waterproofing, and granite kitchen countertops.',
      portfolio: [
        {
          id: 'p6',
          title: 'Cracked Terrace → Waterproof Brickbat & Tile Slope',
          category: 'Waterproofing & Tiling',
          description: 'Laid chemical waterproofing coat with proper rainwater drainage slope and anti-skid tiles.',
          beforeImg: makeSvgPhoto('#f1eae4', '#e3d8ce', 'BEFORE', 'Cracked Leaking Terrace', '#9a6232'),
          afterImg: makeSvgPhoto('#e8f8f0', '#eff0ff', 'AFTER', 'Leveled Anti-Skid Tiling', '#16845c')
        }
      ],
      reviews: [
        { author: 'Prakash More', stars: 5, date: 'Sep 2026', comment: 'Zero water stagnation on terrace even during heavy rain.', verified: true }
      ]
    },
    {
      id: 'KS-MH-1249',
      name: 'Arjun Lohar',
      profession: 'Welder',
      phone: '+91 98501 23904',
      experience: 7,
      skills: ['MS Safety Grills', 'Sliding Main Gates', 'Terrace Shed Fabrication', 'Stainless Steel Railings'],
      location: 'Nagpur, Dharampeth',
      availability: 'Busy',
      workType: 'Project Contract',
      rate: 1000,
      verified: false,
      completedJobs: 22,
      about: 'Metal fabricator delivering rust-proof red-oxide coated balcony grills, rolling shutters, and staircase railings.',
      portfolio: [
        {
          id: 'p7',
          title: 'Open Balcony → Powder-Coated MS Safety Grill',
          category: 'Fabrication',
          description: 'Custom-measured 12mm square bar grill with child-safe spacing and anti-rust primer.',
          beforeImg: makeSvgPhoto('#eceef2', '#dce0e8', 'BEFORE', 'Unprotected Open Balcony', '#5f677a'),
          afterImg: makeSvgPhoto('#f0edff', '#e4e9ff', 'AFTER', 'Custom MS Safety Grill', '#5035c4')
        }
      ],
      reviews: [
        { author: 'Neha Tiwari', stars: 4, date: 'Oct 2026', comment: 'Sturdy welding joints and clean enamel paint finish.', verified: true }
      ]
    }
  ];

  const SEED_JOBS = [
    {
      id: 'J-201',
      title: '2BHK Concealed Rewiring & MCB Panel Upgrade',
      profession: 'Electrician',
      location: 'Pune, Baner',
      budget: 6500,
      duration: '3 days',
      workType: 'Project Contract',
      skills: ['House Wiring', 'MCB Distribution Panel', 'Earthing'],
      description: 'Need experienced electrician to replace old switches, add inverter line, and install a 10-way MCB box in occupied flat.',
      postedBy: 'Ananya Deshmukh',
      createdAt: '2 hours ago',
      status: 'Open',
      applications: []
    },
    {
      id: 'J-202',
      title: 'Bathroom Concealed Pipe Leak & Anti-Skid Tile Patch',
      profession: 'Plumber',
      location: 'Mumbai, Andheri',
      budget: 4200,
      duration: '2 days',
      workType: 'Urgent Repair',
      skills: ['Leak Detection', 'CPVC Concealed Piping', 'Bathroom Fittings'],
      description: 'Slow dampness behind shower mixer wall. Need pressure check, elbow replacement, and neat refitting.',
      postedBy: 'Farhan Merchant',
      createdAt: '5 hours ago',
      status: 'Open',
      applications: []
    },
    {
      id: 'J-203',
      title: 'Wardrobe Sliding Track Repair & Soft-Close Hinges',
      profession: 'Carpenter',
      location: 'Pune, Kothrud',
      budget: 2800,
      duration: '1 day',
      workType: 'Daily Wage',
      skills: ['Wardrobe Sliding Doors', 'Hardware Fitting'],
      description: 'Two bedroom wardrobe sliding doors jammed and 6 kitchen cabinet hinges need replacement.',
      postedBy: 'Suresh Kulkarni',
      createdAt: '1 day ago',
      status: 'Open',
      applications: []
    },
    {
      id: 'J-204',
      title: 'Living Room Damp Wall Treatment & 2-Coat Royal Paint',
      profession: 'Painter',
      location: 'Pune, Wakad',
      budget: 5500,
      duration: '3 days',
      workType: 'Project Contract',
      skills: ['Waterproof Primer', 'Wall Putty & Leveling', 'Royal Texture Finish'],
      description: '420 sq.ft living area needs damp seal base coat, putty touch-up, and clean washable emulsion finish.',
      postedBy: 'Ananya Deshmukh',
      createdAt: '2 days ago',
      status: 'Open',
      applications: []
    }
  ];

  function createInitialState() {
    return {
      lang: 'en',
      user: null,
      workers: JSON.parse(JSON.stringify(SEED_WORKERS)),
      jobs: JSON.parse(JSON.stringify(SEED_JOBS)),
      shortlisted: ['KS-MH-1042'],
      enquiries: [
        {
          id: 'ENQ-1',
          workerId: 'KS-MH-1042',
          workerName: 'Ramesh Patil',
          senderName: 'Ananya Deshmukh',
          senderPhone: '+91 98230 11223',
          message: 'Need MCB checkup in Baner this Saturday morning.',
          createdAt: 'Yesterday'
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.workers) || !Array.isArray(parsed.jobs)) {
        return createInitialState();
      }
      return parsed;
    } catch {
      return createInitialState();
    }
  }

  let state = loadState();
  let currentView = 'home';
  let activeProfileId = state.workers[0]?.id || null;
  let compareSelection = [];
  let smartMatchResults = null; // null or Map<workerId, { score, reasons }>

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage limit reached in browser demo mode.');
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initials(name) {
    return (name || 'KS')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(p => p[0]?.toUpperCase() || '')
      .join('') || 'KS';
  }

  function getAvgRating(worker) {
    const reviews = worker.reviews || [];
    if (!reviews.length) return { avg: 'New', count: 0 };
    const sum = reviews.reduce((acc, r) => acc + Number(r.stars || 0), 0);
    return { avg: (sum / reviews.length).toFixed(1), count: reviews.length };
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // === Translations ===
  function applyTranslations() {
    const dict = I18N[state.lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = state.lang;
  }

  // === Navigation ===
  function switchView(viewName, profileId) {
    if (profileId) activeProfileId = profileId;
    currentView = viewName;

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-view') === viewName);
    });

    const mainNav = document.getElementById('mainNav');
    if (mainNav) mainNav.classList.remove('open');

    if (viewName === 'home') renderHome();
    if (viewName === 'workers') renderWorkers();
    if (viewName === 'jobs') renderJobs();
    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'profile') renderProfile(activeProfileId);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // === AI Smart Skill Match Engine ===
  const SKILL_LEXICON = {
    Electrician: ['electric', 'electrician', 'wire', 'wiring', 'mcb', 'fuse', 'switch', 'fan', 'light', 'inverter', 'solar', 'shock', 'short circuit', 'power', 'bijli', 'current', 'ac point'],
    Plumber: ['plumb', 'plumber', 'pipe', 'leak', 'leaking', 'water', 'tap', 'nal', 'paani', 'bathroom', 'toilet', 'sink', 'tank', 'motor', 'drain', 'seepage', 'geyser'],
    Carpenter: ['carpenter', 'wood', 'door', 'darwaza', 'window', 'wardrobe', 'almari', 'kitchen', 'modular', 'hinge', 'lock', 'plywood', 'bed', 'table', 'chair', 'furniture', 'sutar'],
    Painter: ['paint', 'painter', 'wall', 'deewar', 'putty', 'primer', 'color', 'colour', 'texture', 'damp', 'waterproof', 'rang', 'whitewash', 'polish'],
    Mason: ['mason', 'tile', 'tiles', 'brick', 'cement', 'plaster', 'floor', 'terrace', 'granite', 'concrete', 'crack', 'gavandi', 'mistri', 'rajmistri', 'slab'],
    Welder: ['weld', 'welder', 'grill', 'gate', 'railing', 'steel', 'iron', 'loha', 'shed', 'shutter', 'fabrication', 'metal'],
    'Furniture Craftsman': ['craftsman', 'sofa', 'carving', 'polish', 'cane', 'custom furniture', 'teak']
  };

  function computeSmartMatches(queryText) {
    const q = queryText.toLowerCase().trim();
    if (!q) return null;

    const tokens = q.split(/[\s,.;!?]+/).filter(Boolean);
    const detectedProfessions = [];
    for (const [prof, keywords] of Object.entries(SKILL_LEXICON)) {
      if (keywords.some(kw => q.includes(kw))) {
        detectedProfessions.push(prof);
      }
    }

    const matches = new Map();
    state.workers.forEach(w => {
      let score = 40;
      const reasons = [];

      if (detectedProfessions.includes(w.profession)) {
        score += 32;
        reasons.push(`Profession match (${w.profession})`);
      } else if (q.includes(w.profession.toLowerCase())) {
        score += 30;
        reasons.push(`Profession match (${w.profession})`);
      }

      const skillHits = (w.skills || []).filter(s =>
        tokens.some(t => t.length > 2 && s.toLowerCase().includes(t)) || q.includes(s.toLowerCase())
      );
      if (skillHits.length) {
        score += Math.min(18, skillHits.length * 9);
        reasons.push(`Skills: ${skillHits.slice(0, 2).join(', ')}`);
      }

      const locParts = w.location.toLowerCase().split(/[\s,]+/).filter(Boolean);
      const locHit = locParts.find(lp => lp.length > 2 && q.includes(lp));
      if (locHit) {
        score += 12;
        reasons.push(`Near ${w.location}`);
      }

      if (w.availability === 'Available') {
        score += 5;
        reasons.push('Available now');
      }
      if (w.verified) score += 3;

      if (reasons.length > 0) {
        matches.set(w.id, { score: Math.min(99, score), reasons });
      }
    });

    return { detectedProfessions, matches };
  }

  // === QR Code Generator with Offline SVG Fallback ===
  function renderQrInto(container, text, size = 128) {
    if (!container) return;
    container.innerHTML = '';
    if (typeof window.QRCode === 'function') {
      try {
        new window.QRCode(container, {
          text,
          width: size,
          height: size,
          colorDark: '#202437',
          colorLight: '#ffffff'
        });
        return;
      } catch {
        // fallback below
      }
    }
    // Deterministic offline SVG QR-like matrix so QR never fails when offline
    const cells = 21;
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const rects = [];
    const finder = (ox, oy) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const border = x === 0 || x === 6 || y === 0 || y === 6;
          const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (border || inner) rects.push(`<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="#202437"/>`);
        }
      }
    };
    finder(0, 0);
    finder(cells - 7, 0);
    finder(0, cells - 7);
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        const inFinder = (x < 8 && y < 8) || (x >= cells - 8 && y < 8) || (x < 8 && y >= cells - 8);
        if (inFinder) continue;
        hash ^= (x * 31 + y * 17);
        hash = Math.imul(hash, 16777619);
        if ((hash >>> 0) % 2 === 0) {
          rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="#202437"/>`);
        }
      }
    }
    container.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${cells} ${cells}" shape-rendering="crispEdges"><rect width="${cells}" height="${cells}" fill="#ffffff"/>${rects.join('')}</svg>`;
  }

  function workerProfileUrl(workerId) {
    const base = window.location.href.split('#')[0];
    return `${base}#worker=${encodeURIComponent(workerId)}`;
  }

  function openQrModal(workerId) {
    const worker = state.workers.find(w => w.id === workerId);
    if (!worker) return;
    document.getElementById('qrName').textContent = `${worker.name}'s Pehchaan QR`;
    document.getElementById('qrWorkerId').textContent = worker.id;
    document.getElementById('qrCardTitle').textContent = worker.name;
    document.getElementById('qrCardSub').textContent = `${worker.profession} · ${worker.location} · ${worker.experience} yrs`;
    document.getElementById('qrCardVerify').textContent = worker.verified
      ? `✓ Verified · ${worker.completedJobs} jobs done`
      : '● Community Registered';

    const qrBox = document.getElementById('qrcode');
    renderQrInto(qrBox, workerProfileUrl(worker.id), 124);

    const copyBtn = document.getElementById('copyProfile');
    copyBtn.onclick = async () => {
      const url = workerProfileUrl(worker.id);
      try {
        await navigator.clipboard.writeText(url);
        showToast('Worker profile link copied!');
      } catch {
        showToast(`Link: ${url}`);
      }
    };

    document.getElementById('qrDialog').showModal();
  }

  // === Rendering: Home ===
  function renderHome() {
    const strip = document.getElementById('impactStrip');
    if (strip) {
      const totalProjects = state.workers.reduce((acc, w) => acc + (w.portfolio?.length || 0), 0);
      const totalCompleted = state.workers.reduce((acc, w) => acc + (w.completedJobs || 0), 0);
      strip.innerHTML = `
        <div class="impact-pill"><div class="impact-pill-icon">👷</div><div><b>${state.workers.length}</b><span>Registered Worker IDs</span></div></div>
        <div class="impact-pill"><div class="impact-pill-icon">📸</div><div><b>${totalProjects}</b><span>Work Portfolio Showcases</span></div></div>
        <div class="impact-pill"><div class="impact-pill-icon">✅</div><div><b>${totalCompleted}</b><span>Verified Jobs Completed</span></div></div>
        <div class="impact-pill"><div class="impact-pill-icon">💼</div><div><b>${state.jobs.length}</b><span>Active Local Opportunities</span></div></div>
      `;
    }

    const featured = document.getElementById('homeFeaturedWorkers');
    if (featured) {
      featured.innerHTML = state.workers.slice(0, 3).map(w => renderWorkerCard(w, { compact: true })).join('');
    }
  }

  // === Rendering: Worker Cards & Discovery ===
  function availabilityTagClass(avail) {
    if (avail === 'Available') return 'green';
    if (avail === 'Weekends only') return 'amber';
    return 'rose';
  }

  function renderWorkerCard(w, opts = {}) {
    const rating = getAvgRating(w);
    const matchInfo = smartMatchResults?.matches?.get(w.id);
    const firstPhoto = w.portfolio?.[0]?.afterImg || w.portfolio?.[0]?.beforeImg || '';
    const isCompared = compareSelection.includes(w.id);

    return `
      <article class="worker-card">
        <div>
          ${matchInfo ? `<div class="match-badge">✨ ${matchInfo.score}% Match · ${escapeHtml(matchInfo.reasons[0] || '')}</div>` : ''}
          <div class="worker-top">
            <div class="avatar">${escapeHtml(initials(w.name))}</div>
            <div>
              <span class="worker-id-chip">${escapeHtml(w.id)}</span>
              <h3>${escapeHtml(w.name)}</h3>
              <p>${escapeHtml(w.profession)} · ${escapeHtml(w.location)}</p>
            </div>
            <div class="worker-rating">★ ${rating.avg}<small>${rating.count} reviews</small></div>
          </div>
          <div class="worker-meta">
            <span class="tag ${availabilityTagClass(w.availability)}">${escapeHtml(w.availability)}</span>
            <span class="tag">${escapeHtml(w.experience)} yrs exp</span>
            ${w.verified ? '<span class="tag green">✓ Verified</span>' : ''}
            ${w.rate ? `<span class="tag">₹${escapeHtml(w.rate)}/day</span>` : ''}
          </div>
          <p>${escapeHtml((w.skills || []).slice(0, 4).join(' · '))}</p>
          ${firstPhoto ? `<img class="worker-thumb" src="${firstPhoto}" alt="${escapeHtml(w.name)} portfolio preview">` : ''}
        </div>
        <div>
          ${!opts.compact ? `
            <label class="compare-toggle">
              <input type="checkbox" data-compare-id="${escapeHtml(w.id)}" ${isCompared ? 'checked' : ''}>
              Compare this worker
            </label>
          ` : ''}
          <div class="card-actions">
            <button class="btn btn-primary" data-open-profile="${escapeHtml(w.id)}">View Portfolio</button>
            <button class="btn btn-outline" data-open-qr="${escapeHtml(w.id)}">QR ID</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderWorkers() {
    const search = (document.getElementById('workerSearch')?.value || '').toLowerCase().trim();
    const prof = document.getElementById('workerProfession')?.value || '';
    const loc = (document.getElementById('workerLocation')?.value || '').toLowerCase().trim();
    const avail = document.getElementById('workerAvailability')?.value || '';
    const minExp = Number(document.getElementById('workerMinExp')?.value || 0);

    let list = state.workers.filter(w => {
      if (prof && w.profession !== prof) return false;
      if (avail && w.availability !== avail) return false;
      if (Number(w.experience) < minExp) return false;
      if (loc && !w.location.toLowerCase().includes(loc)) return false;
      if (search) {
        const hay = `${w.id} ${w.name} ${w.profession} ${w.location} ${(w.skills || []).join(' ')} ${w.about}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      if (smartMatchResults && smartMatchResults.matches.size > 0) {
        return smartMatchResults.matches.has(w.id);
      }
      return true;
    });

    if (smartMatchResults && smartMatchResults.matches.size > 0) {
      list = list.sort((a, b) => (smartMatchResults.matches.get(b.id)?.score || 0) - (smartMatchResults.matches.get(a.id)?.score || 0));
    }

    const countEl = document.getElementById('workerCount');
    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${state.workers.length} local worker profiles`;
    }

    const grid = document.getElementById('workerGrid');
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">No matching workers found. Try clearing filters or describing your need in Smart Match above.</div>`;
      return;
    }
    grid.innerHTML = list.map(w => renderWorkerCard(w)).join('');
    updateCompareBar();
  }

  function updateCompareBar() {
    const bar = document.getElementById('compareBar');
    const txt = document.getElementById('compareCountText');
    if (!bar || !txt) return;
    if (compareSelection.length === 0) {
      bar.classList.add('hidden');
    } else {
      bar.classList.remove('hidden');
      txt.textContent = `${compareSelection.length} selected (pick 2–3)`;
    }
  }

  function openCompareModal() {
    const chosen = state.workers.filter(w => compareSelection.includes(w.id));
    if (chosen.length < 2) {
      showToast('Select at least 2 workers to compare.');
      return;
    }
    const rows = [
      ['Worker ID', ...chosen.map(w => `<b>${escapeHtml(w.id)}</b>`)],
      ['Profession', ...chosen.map(w => escapeHtml(w.profession))],
      ['Location', ...chosen.map(w => escapeHtml(w.location))],
      ['Experience', ...chosen.map(w => `${escapeHtml(w.experience)} years`)],
      ['Rating', ...chosen.map(w => { const r = getAvgRating(w); return `★ ${r.avg} (${r.count})`; })],
      ['Verified Jobs', ...chosen.map(w => `${w.completedJobs} completed`)],
      ['Availability', ...chosen.map(w => escapeHtml(w.availability))],
      ['Starting Rate', ...chosen.map(w => w.rate ? `₹${escapeHtml(w.rate)}/day` : 'Negotiable')],
      ['Top Skills', ...chosen.map(w => escapeHtml((w.skills || []).join(', ')))],
      ['Portfolios', ...chosen.map(w => `${(w.portfolio || []).length} showcase(s)`)]
    ];

    document.getElementById('compareTableWrap').innerHTML = `
      <table class="compare-table">
        <thead>
          <tr><th>Criteria</th>${chosen.map(w => `<th>${escapeHtml(w.name)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.map(r => `<tr><th>${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    `;
    document.getElementById('compareDialog').showModal();
  }

  // === Rendering: Jobs ===
  function currentWorkerProfile() {
    if (!state.user || state.user.role !== 'worker') return null;
    if (state.user.workerId) {
      return state.workers.find(w => w.id === state.user.workerId) || null;
    }
    return state.workers.find(w => w.name.toLowerCase() === state.user.name.toLowerCase()) || null;
  }

  function renderJobs() {
    const search = (document.getElementById('jobSearch')?.value || '').toLowerCase().trim();
    const prof = document.getElementById('jobProfession')?.value || '';
    const loc = (document.getElementById('jobLocation')?.value || '').toLowerCase().trim();

    const activeWorker = currentWorkerProfile();

    const filtered = state.jobs.filter(j => {
      if (prof && j.profession !== prof) return false;
      if (loc && !j.location.toLowerCase().includes(loc)) return false;
      if (search) {
        const hay = `${j.title} ${j.profession} ${j.location} ${(j.skills || []).join(' ')} ${j.description}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const jobCount = document.getElementById('jobCount');
    if (jobCount) jobCount.textContent = `${filtered.length} local job opportunities available`;

    const listEl = document.getElementById('jobList');
    if (!listEl) return;
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">No jobs match your filters right now. Check back soon or post a requirement.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(job => {
      const myApp = activeWorker ? (job.applications || []).find(a => a.workerId === activeWorker.id) : null;
      const isGoodMatch = activeWorker && activeWorker.profession === job.profession;
      return `
        <article class="job-card">
          <div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">
              <span class="tag">${escapeHtml(job.profession)}</span>
              <span class="tag">${escapeHtml(job.workType || 'Project')}</span>
              ${isGoodMatch ? '<span class="tag green">✨ Matches your profile</span>' : ''}
              <span class="status-pill ${job.status === 'Completed' ? 'completed' : ''}">${escapeHtml(job.status || 'Open')}</span>
            </div>
            <h3>${escapeHtml(job.title)}</h3>
            <p>${escapeHtml(job.description)}</p>
            <p>📍 ${escapeHtml(job.location)} · ⏱ ${escapeHtml(job.duration || 'Flexible')} · Posted by ${escapeHtml(job.postedBy)} (${escapeHtml(job.createdAt)})</p>
            ${(job.skills || []).length ? `<p>Required: ${escapeHtml(job.skills.join(', '))}</p>` : ''}
          </div>
          <div class="job-side">
            <div class="job-budget">${job.budget ? `₹${Number(job.budget).toLocaleString('en-IN')}` : 'Negotiable'}</div>
            <p style="font-size:10px;color:var(--muted);margin:4px 0 10px">${(job.applications || []).length} applicant(s)</p>
            ${myApp
              ? `<span class="status-pill ${myApp.status.toLowerCase()}">${escapeHtml(myApp.status)}</span>`
              : `<button class="btn btn-primary btn-small" data-apply-job="${escapeHtml(job.id)}" ${job.status === 'Completed' ? 'disabled' : ''}>Apply now</button>`
            }
          </div>
        </article>
      `;
    }).join('');
  }

  function handleApplyJob(jobId) {
    const job = state.jobs.find(j => j.id === jobId);
    if (!job) return;
    if (!state.user) {
      showToast('Please Login / Join as a Worker first to apply.');
      document.getElementById('authDialog').showModal();
      return;
    }
    let worker = currentWorkerProfile();
    if (!worker) {
      showToast('Create a worker profile first so customers can see your portfolio.');
      switchView('register');
      return;
    }
    if ((job.applications || []).some(a => a.workerId === worker.id)) {
      showToast('You have already applied to this job.');
      return;
    }
    job.applications = job.applications || [];
    job.applications.push({
      workerId: worker.id,
      workerName: worker.name,
      profession: worker.profession,
      status: 'Applied',
      appliedAt: 'Just now'
    });
    saveState();
    renderJobs();
    showToast(`Applied to "${job.title}" with Worker ID ${worker.id}!`);
  }

  // === Rendering: Worker Profile & Interactive Before/After ===
  function renderPortfolioItem(item) {
    if (item.beforeImg && item.afterImg) {
      return `
        <article class="portfolio-card">
          <div class="ba-slider-wrap">
            <img src="${item.beforeImg}" alt="Before work">
            <div class="ba-after-clip" style="clip-path:inset(0 0 0 50%)">
              <img src="${item.afterImg}" alt="After work">
            </div>
            <div class="ba-divider" style="left:50%"><div class="ba-handle">⇄</div></div>
            <input type="range" class="ba-range" min="0" max="100" value="50" aria-label="Before and after comparison slider">
            <div class="ba-labels"><span>BEFORE</span><span>AFTER</span></div>
          </div>
          <div class="portfolio-card-body">
            <span class="tag" style="margin-bottom:6px;display:inline-block">${escapeHtml(item.category || 'Completed Work')}</span>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.description || '')}</p>
          </div>
        </article>
      `;
    }
    const img = item.afterImg || item.beforeImg || '';
    return `
      <article class="portfolio-card">
        ${img ? `<img class="portfolio-single-img" src="${img}" alt="${escapeHtml(item.title)}">` : ''}
        <div class="portfolio-card-body">
          <span class="tag" style="margin-bottom:6px;display:inline-block">${escapeHtml(item.category || 'Completed Work')}</span>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.description || '')}</p>
        </div>
      </article>
    `;
  }

  function renderProfile(workerId) {
    const w = state.workers.find(item => item.id === workerId) || state.workers[0];
    const container = document.getElementById('profileDetail');
    if (!w || !container) return;
    activeProfileId = w.id;

    const rating = getAvgRating(w);
    const isShortlisted = state.shortlisted.includes(w.id);

    container.innerHTML = `
      <div class="profile-hero">
        <div class="profile-hero-main">
          <div class="avatar">${escapeHtml(initials(w.name))}</div>
          <div>
            <span class="worker-id-chip">${escapeHtml(w.id)}</span>
            <h2>${escapeHtml(w.name)}</h2>
            <p>${escapeHtml(w.profession)} · ${escapeHtml(w.location)} · ${escapeHtml(w.experience)} years experience</p>
            <div class="worker-meta" style="margin:10px 0 0">
              <span class="tag ${availabilityTagClass(w.availability)}">${escapeHtml(w.availability)}</span>
              ${w.verified ? '<span class="tag green">✓ Identity &amp; Work Verified</span>' : ''}
              <span class="tag">★ ${rating.avg} (${rating.count} reviews)</span>
              <span class="tag">${w.completedJobs} jobs done</span>
            </div>
          </div>
        </div>
        <div class="profile-hero-actions">
          <button class="btn btn-light btn-small" id="ttsProfileBtn" type="button">🔊 Read Aloud</button>
          <button class="btn btn-outline btn-small" data-toggle-shortlist="${escapeHtml(w.id)}">${isShortlisted ? '★ Shortlisted' : '☆ Shortlist'}</button>
          <button class="btn btn-primary btn-small" data-open-enquiry="${escapeHtml(w.id)}">Hire / Enquire</button>
        </div>
      </div>

      <div class="profile-block">
        <h3>About &amp; Specialisations</h3>
        <p>${escapeHtml(w.about || 'Skilled local professional available for residential and commercial work.')}</p>
        <div class="worker-meta">
          ${(w.skills || []).map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
        </div>
        <p><strong>Preferred work:</strong> ${escapeHtml(w.workType || 'Daily Wage & Contracts')} · <strong>Starting rate:</strong> ${w.rate ? `₹${escapeHtml(w.rate)}/day` : 'As per inspection'} · <strong>Phone:</strong> ${escapeHtml(w.phone)}</p>
      </div>

      <div class="profile-block">
        <h3>Work Portfolio &amp; Before/After Showcase (${(w.portfolio || []).length})</h3>
        ${(w.portfolio || []).length
          ? `<div class="portfolio-grid">${w.portfolio.map(renderPortfolioItem).join('')}</div>`
          : `<p>No portfolio projects uploaded yet.</p>`
        }
      </div>

      <div class="profile-block">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">
          <h3 style="margin:0">Customer Verification &amp; Reviews (${(w.reviews || []).length})</h3>
          <button class="btn btn-outline btn-small" data-open-rating="${escapeHtml(w.id)}">+ Verify Work &amp; Rate</button>
        </div>
        <div class="review-list">
          ${(w.reviews || []).length
            ? w.reviews.map(r => `
                <div class="review-card">
                  <div class="review-head">
                    <strong>${escapeHtml(r.author)} ${r.verified ? '<span class="verified">✓ Verified Job</span>' : ''}</strong>
                    <span class="review-stars">${'★'.repeat(Number(r.stars || 5))} <small style="color:var(--muted);font-weight:500">${escapeHtml(r.date || '')}</small></span>
                  </div>
                  <p style="margin:0">${escapeHtml(r.comment)}</p>
                </div>
              `).join('')
            : `<p>No customer reviews yet. Be the first to verify completed work.</p>`
          }
        </div>
      </div>

      <div class="profile-block profile-qr">
        <div id="inlineQr"></div>
        <div>
          <h3>QR-Based Digital Worker Identity</h3>
          <p>Scan or print this Worker ID Card (<strong>${escapeHtml(w.id)}</strong>) to share ${escapeHtml(w.name)}'s verified work portfolio with contractors and homeowners.</p>
          <button class="btn btn-primary btn-small" data-open-qr="${escapeHtml(w.id)}">Open Printable Pehchaan Card</button>
        </div>
      </div>
    `;

    renderQrInto(document.getElementById('inlineQr'), workerProfileUrl(w.id), 106);

    const ttsBtn = document.getElementById('ttsProfileBtn');
    if (ttsBtn) {
      ttsBtn.onclick = () => speakWorkerSummary(w, rating);
    }
  }

  function speakWorkerSummary(w, rating) {
    if (!('speechSynthesis' in window)) {
      showToast('Text-to-speech is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const text = `${w.name}, ${w.profession} in ${w.location}. ${w.experience} years experience. Rating ${rating.avg} stars with ${w.completedJobs} completed jobs. Skills: ${(w.skills || []).join(', ')}. Currently ${w.availability}.`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === 'hi' ? 'hi-IN' : state.lang === 'mr' ? 'mr-IN' : 'en-IN';
    window.speechSynthesis.speak(utter);
    showToast('Reading profile summary aloud...');
  }

  // === Rendering: Dashboard ===
  function renderDashboard() {
    const el = document.getElementById('dashboardContent');
    if (!el) return;

    if (!state.user) {
      el.innerHTML = `
        <div class="empty-state">
          <h3>You are browsing as a Guest</h3>
          <p>Switch into a Worker or Customer demo session to manage portfolios, apply to jobs, shortlist candidates, and verify completed work.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">
            <button class="btn btn-primary" data-quick-login="worker">Demo as Ramesh Patil (Worker)</button>
            <button class="btn btn-outline" data-quick-login="customer">Demo as Ananya Deshmukh (Customer)</button>
          </div>
        </div>
      `;
      return;
    }

    if (state.user.role === 'worker') {
      const worker = currentWorkerProfile();
      if (!worker) {
        el.innerHTML = `
          <div class="empty-state">
            <h3>Logged in as ${escapeHtml(state.user.name)} (Worker)</h3>
            <p>You haven't created a digital Worker ID yet. Create your profile to unlock QR Pehchaan Card, Before/After portfolio uploads, and job matching.</p>
            <button class="btn btn-primary" data-view="register">Create my worker profile →</button>
          </div>
        `;
        return;
      }

      const myApps = [];
      state.jobs.forEach(j => {
        (j.applications || []).forEach(a => {
          if (a.workerId === worker.id) myApps.push({ job: j, app: a });
        });
      });
      const myEnquiries = state.enquiries.filter(e => e.workerId === worker.id);

      el.innerHTML = `
        <div class="dash-banner">
          <div>
            <span class="worker-id-chip">${escapeHtml(worker.id)}</span>
            <h2 style="margin:4px 0">${escapeHtml(worker.name)} · ${escapeHtml(worker.profession)}</h2>
            <p style="margin:0;font-size:12px;color:var(--muted)">${escapeHtml(worker.location)} · ${worker.completedJobs} verified jobs</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <select id="dashAvailSelect" class="lang-select" aria-label="Availability">
              <option ${worker.availability === 'Available' ? 'selected' : ''}>Available</option>
              <option ${worker.availability === 'Weekends only' ? 'selected' : ''}>Weekends only</option>
              <option ${worker.availability === 'Busy' ? 'selected' : ''}>Busy</option>
            </select>
            <button class="btn btn-outline btn-small" data-open-qr="${escapeHtml(worker.id)}">Printable QR ID</button>
            <button class="btn btn-primary btn-small" data-open-profile="${escapeHtml(worker.id)}">View Public Profile</button>
          </div>
        </div>

        <div class="dashboard-grid">
          <div class="metric"><b>${(worker.portfolio || []).length}</b><span>Portfolio projects</span></div>
          <div class="metric"><b>${myApps.length}</b><span>Active job applications</span></div>
          <div class="metric"><b>${myEnquiries.length}</b><span>Direct customer enquiries</span></div>
        </div>

        <div class="dash-grid-2">
          <div class="dashboard-card">
            <h3>Add Before &amp; After Portfolio Project</h3>
            <form id="addPortfolioForm" class="stack-form">
              <label>Project title<input name="title" required placeholder="e.g. Balcony Waterproofing &amp; Tiling"></label>
              <label>Category<input name="category" placeholder="e.g. Renovation"></label>
              <label>Description<input name="description" required placeholder="Briefly explain the problem solved and materials used"></label>
              <label>Before photo (upload or leave blank)<input name="beforeFile" type="file" accept="image/*"></label>
              <label>After / completed photo (upload)<input name="afterFile" type="file" accept="image/*"></label>
              <button class="btn btn-primary btn-small" type="submit">+ Add to my portfolio</button>
            </form>
          </div>

          <div>
            <div class="dashboard-card">
              <h3>My Job Applications (${myApps.length})</h3>
              ${myApps.length
                ? myApps.map(({ job, app }) => `
                    <div class="applicant-row">
                      <div>
                        <strong style="font-size:13px">${escapeHtml(job.title)}</strong>
                        <div style="font-size:11px;color:var(--muted)">${escapeHtml(job.location)} · ₹${escapeHtml(job.budget || 'Negotiable')}</div>
                      </div>
                      <span class="status-pill ${app.status.toLowerCase()}">${escapeHtml(app.status)}</span>
                    </div>
                  `).join('')
                : `<p style="font-size:12px;color:var(--muted)">No applications yet. Browse <button class="text-button" style="margin:0" data-view="jobs">Find jobs</button> to apply.</p>`
              }
            </div>

            <div class="dashboard-card">
              <h3>Customer Enquiries (${myEnquiries.length})</h3>
              ${myEnquiries.length
                ? myEnquiries.map(e => `
                    <div class="applicant-row">
                      <div>
                        <strong style="font-size:12px">${escapeHtml(e.senderName)} (${escapeHtml(e.senderPhone)})</strong>
                        <div style="font-size:11px;color:var(--muted)">${escapeHtml(e.message)}</div>
                      </div>
                      <span class="tag">${escapeHtml(e.createdAt)}</span>
                    </div>
                  `).join('')
                : `<p style="font-size:12px;color:var(--muted)">No direct enquiries yet.</p>`
              }
            </div>
          </div>
        </div>
      `;

      const availSelect = document.getElementById('dashAvailSelect');
      if (availSelect) {
        availSelect.onchange = () => {
          worker.availability = availSelect.value;
          saveState();
          showToast(`Availability updated to "${worker.availability}".`);
        };
      }

      const pfForm = document.getElementById('addPortfolioForm');
      if (pfForm) {
        pfForm.onsubmit = async (ev) => {
          ev.preventDefault();
          const fd = new FormData(pfForm);
          const beforeFile = pfForm.querySelector('input[name="beforeFile"]').files[0];
          const afterFile = pfForm.querySelector('input[name="afterFile"]').files[0];
          const beforeImg = beforeFile ? await compressImageFile(beforeFile) : '';
          const afterImg = afterFile
            ? await compressImageFile(afterFile)
            : makeSvgPhoto('#eef0ff', '#e3f7ef', 'COMPLETED', String(fd.get('title') || 'Work').slice(0, 24), '#6548d9');

          worker.portfolio = worker.portfolio || [];
          worker.portfolio.unshift({
            id: `p-${Date.now()}`,
            title: String(fd.get('title')).trim(),
            category: String(fd.get('category') || 'Completed Work').trim(),
            description: String(fd.get('description')).trim(),
            beforeImg,
            afterImg
          });
          saveState();
          showToast('Project added to your digital portfolio!');
          renderDashboard();
        };
      }
      return;
    }

    // Customer / Contractor Dashboard
    const myJobs = state.jobs.filter(j => j.postedBy.toLowerCase() === state.user.name.toLowerCase());
    const shortlistedWorkers = state.workers.filter(w => state.shortlisted.includes(w.id));
    const totalApplicants = myJobs.reduce((acc, j) => acc + (j.applications?.length || 0), 0);

    el.innerHTML = `
      <div class="dash-banner">
        <div>
          <span class="eyebrow">Customer / Contractor Workspace</span>
          <h2 style="margin:4px 0">${escapeHtml(state.user.name)}</h2>
          <p style="margin:0;font-size:12px;color:var(--muted)">Manage posted jobs, review applicants, and verify completed work.</p>
        </div>
        <button class="btn btn-primary btn-small" data-view="post-job">+ Post a new job</button>
      </div>

      <div class="dashboard-grid">
        <div class="metric"><b>${myJobs.length}</b><span>Jobs posted by you</span></div>
        <div class="metric"><b>${totalApplicants}</b><span>Worker applications received</span></div>
        <div class="metric"><b>${shortlistedWorkers.length}</b><span>Shortlisted workers</span></div>
      </div>

      <div class="dashboard-card">
        <h3>My Posted Jobs &amp; Applicant Coordination</h3>
        ${myJobs.length
          ? myJobs.map(job => `
              <div style="border-top:1px solid var(--line);padding:14px 0">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                  <div>
                    <strong style="font-size:14px">${escapeHtml(job.title)}</strong>
                    <div style="font-size:11px;color:var(--muted)">${escapeHtml(job.profession)} · ${escapeHtml(job.location)} · ₹${escapeHtml(job.budget || 'Negotiable')}</div>
                  </div>
                  <span class="status-pill ${job.status === 'Completed' ? 'completed' : ''}">${escapeHtml(job.status)}</span>
                </div>
                ${(job.applications || []).length
                  ? job.applications.map(app => `
                      <div class="applicant-row">
                        <div>
                          <strong style="font-size:12px">${escapeHtml(app.workerName)}</strong>
                          <span class="worker-id-chip" style="margin-left:6px">${escapeHtml(app.workerId)}</span>
                          <span class="status-pill ${app.status.toLowerCase()}" style="margin-left:6px">${escapeHtml(app.status)}</span>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <button class="btn btn-light btn-small" data-open-profile="${escapeHtml(app.workerId)}">Profile</button>
                          <button class="btn btn-outline btn-small" data-app-action="Shortlisted" data-job-id="${escapeHtml(job.id)}" data-worker-id="${escapeHtml(app.workerId)}">Shortlist</button>
                          <button class="btn btn-primary btn-small" data-app-action="Hired" data-job-id="${escapeHtml(job.id)}" data-worker-id="${escapeHtml(app.workerId)}">Hire</button>
                          <button class="btn btn-outline btn-small" data-complete-job="${escapeHtml(job.id)}" data-worker-id="${escapeHtml(app.workerId)}">Mark Done &amp; Rate</button>
                        </div>
                      </div>
                    `).join('')
                  : `<p style="font-size:11px;color:var(--muted);margin:8px 0 0">No applicants yet. Recommended matches in ${escapeHtml(job.profession)}: ${
                      state.workers.filter(w => w.profession === job.profession).slice(0, 2).map(w =>
                        `<button class="text-button" style="margin:0 6px 0 0" data-open-profile="${escapeHtml(w.id)}">${escapeHtml(w.name)}</button>`
                      ).join('') || 'Browse Find Workers'
                    }</p>`
                }
              </div>
            `).join('')
          : `<p style="font-size:12px;color:var(--muted)">You haven't posted any jobs yet.</p>`
        }
      </div>

      <div class="dashboard-card">
        <h3>Shortlisted Workers (${shortlistedWorkers.length})</h3>
        ${shortlistedWorkers.length
          ? shortlistedWorkers.map(w => `
              <div class="applicant-row">
                <div>
                  <strong style="font-size:13px">${escapeHtml(w.name)}</strong>
                  <span style="font-size:11px;color:var(--muted)"> · ${escapeHtml(w.profession)} · ${escapeHtml(w.location)}</span>
                </div>
                <div style="display:flex;gap:8px">
                  <button class="btn btn-outline btn-small" data-open-profile="${escapeHtml(w.id)}">View Portfolio</button>
                  <button class="btn btn-primary btn-small" data-open-enquiry="${escapeHtml(w.id)}">Enquire</button>
                </div>
              </div>
            `).join('')
          : `<p style="font-size:12px;color:var(--muted)">Shortlist trusted workers from their profile page to save them here.</p>`
        }
      </div>
    `;
  }

  // === Image Compression Helper ===
  function compressImageFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 640;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.onerror = () => resolve('');
        img.src = reader.result;
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  // === Voice Input (Web Speech API) ===
  function startVoiceCapture(targetInput, triggerBtn, onResult) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Voice input requires Chrome/Edge speech support. Please type your details.');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = state.lang === 'hi' ? 'hi-IN' : state.lang === 'mr' ? 'mr-IN' : 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    triggerBtn.classList.add('listening');
    showToast(`Listening (${rec.lang})... speak now`);

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (targetInput && transcript) {
        targetInput.value = targetInput.value ? `${targetInput.value} ${transcript}` : transcript;
      }
      if (onResult) onResult(transcript);
    };
    rec.onerror = () => showToast('Could not capture voice. Please try typing.');
    rec.onend = () => triggerBtn.classList.remove('listening');
    rec.start();
  }

  // === Auth UI ===
  function updateAuthUI() {
    const label = document.getElementById('userLabel');
    const authBtn = document.getElementById('authButton');
    const logoutBtn = document.getElementById('logoutButton');
    if (state.user) {
      label.textContent = `${state.user.name} (${state.user.role})`;
      authBtn.textContent = 'Switch User';
      if (logoutBtn) logoutBtn.classList.remove('hidden');
    } else {
      label.textContent = 'Guest';
      authBtn.textContent = I18N[state.lang]?.btn_login || 'Login / Join';
      if (logoutBtn) logoutBtn.classList.add('hidden');
    }
  }

  // === Event Listeners ===
  function bindEvents() {
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    if (menuToggle && mainNav) {
      menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
    }

    // Language switcher
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
      langSelect.addEventListener('change', () => {
        state.lang = langSelect.value;
        saveState();
        applyTranslations();
        updateAuthUI();
        showToast('Language updated.');
      });
    }

    // Global click delegation
    document.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        e.preventDefault();
        switchView(viewBtn.getAttribute('data-view'));
        return;
      }

      const profBtn = e.target.closest('[data-open-profile]');
      if (profBtn) {
        switchView('profile', profBtn.getAttribute('data-open-profile'));
        return;
      }

      const qrBtn = e.target.closest('[data-open-qr]');
      if (qrBtn) {
        openQrModal(qrBtn.getAttribute('data-open-qr'));
        return;
      }

      const applyBtn = e.target.closest('[data-apply-job]');
      if (applyBtn) {
        handleApplyJob(applyBtn.getAttribute('data-apply-job'));
        return;
      }

      const shortlistBtn = e.target.closest('[data-toggle-shortlist]');
      if (shortlistBtn) {
        const wid = shortlistBtn.getAttribute('data-toggle-shortlist');
        if (state.shortlisted.includes(wid)) {
          state.shortlisted = state.shortlisted.filter(id => id !== wid);
          showToast('Removed from shortlisted workers.');
        } else {
          state.shortlisted.push(wid);
          showToast('Added to shortlisted workers!');
        }
        saveState();
        renderProfile(wid);
        return;
      }

      const enqBtn = e.target.closest('[data-open-enquiry]');
      if (enqBtn) {
        const wid = enqBtn.getAttribute('data-open-enquiry');
        const worker = state.workers.find(w => w.id === wid);
        if (!worker) return;
        const form = document.getElementById('enquiryForm');
        form.elements.workerId.value = wid;
        if (state.user) form.elements.senderName.value = state.user.name;
        document.getElementById('enquiryTitle').textContent = `Contact ${worker.name}`;
        document.getElementById('enquirySubtitle').textContent = `${worker.profession} · ${worker.location} · ID: ${worker.id}`;
        document.getElementById('enquiryDialog').showModal();
        return;
      }

      const rateBtn = e.target.closest('[data-open-rating]');
      if (rateBtn) {
        const wid = rateBtn.getAttribute('data-open-rating');
        const form = document.getElementById('ratingForm');
        form.elements.workerId.value = wid;
        form.elements.jobId.value = '';
        document.getElementById('ratingTitle').textContent = 'Verify Work & Add Rating';
        document.getElementById('ratingDialog').showModal();
        return;
      }

      const completeBtn = e.target.closest('[data-complete-job]');
      if (completeBtn) {
        const jid = completeBtn.getAttribute('data-complete-job');
        const wid = completeBtn.getAttribute('data-worker-id');
        const form = document.getElementById('ratingForm');
        form.elements.workerId.value = wid;
        form.elements.jobId.value = jid;
        document.getElementById('ratingTitle').textContent = 'Confirm Completion & Rate Worker';
        document.getElementById('ratingDialog').showModal();
        return;
      }

      const appActionBtn = e.target.closest('[data-app-action]');
      if (appActionBtn) {
        const jid = appActionBtn.getAttribute('data-job-id');
        const wid = appActionBtn.getAttribute('data-worker-id');
        const nextStatus = appActionBtn.getAttribute('data-app-action');
        const job = state.jobs.find(j => j.id === jid);
        const app = job?.applications?.find(a => a.workerId === wid);
        if (app) {
          app.status = nextStatus;
          saveState();
          renderDashboard();
          showToast(`Applicant ${app.workerName} marked as ${nextStatus}.`);
        }
        return;
      }

      const personaBtn = e.target.closest('[data-persona-name]');
      if (personaBtn) {
        state.user = {
          name: personaBtn.getAttribute('data-persona-name'),
          role: personaBtn.getAttribute('data-persona-role'),
          workerId: personaBtn.getAttribute('data-persona-id') || null
        };
        saveState();
        updateAuthUI();
        document.getElementById('authDialog').close();
        showToast(`Signed in as ${state.user.name} (${state.user.role}).`);
        if (currentView === 'dashboard') renderDashboard();
        if (currentView === 'jobs') renderJobs();
        return;
      }

      const quickLogin = e.target.closest('[data-quick-login]');
      if (quickLogin) {
        const role = quickLogin.getAttribute('data-quick-login');
        state.user = role === 'worker'
          ? { name: 'Ramesh Patil', role: 'worker', workerId: 'KS-MH-1042' }
          : { name: 'Ananya Deshmukh', role: 'customer', workerId: null };
        saveState();
        updateAuthUI();
        renderDashboard();
        showToast(`Signed in as ${state.user.name}.`);
      }
    });

    // Before/After Slider input delegation
    document.addEventListener('input', (e) => {
      if (e.target.classList.contains('ba-range')) {
        const wrap = e.target.closest('.ba-slider-wrap');
        const pct = Number(e.target.value);
        const clip = wrap?.querySelector('.ba-after-clip');
        const div = wrap?.querySelector('.ba-divider');
        if (clip) clip.style.clipPath = `inset(0 0 0 ${pct}%)`;
        if (div) div.style.left = `${pct}%`;
      }
    });

    // Compare checkboxes
    document.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-compare-id]');
      if (!cb) return;
      const wid = cb.getAttribute('data-compare-id');
      if (cb.checked) {
        if (compareSelection.length >= 3) {
          cb.checked = false;
          showToast('You can compare up to 3 workers at once.');
          return;
        }
        if (!compareSelection.includes(wid)) compareSelection.push(wid);
      } else {
        compareSelection = compareSelection.filter(id => id !== wid);
      }
      updateCompareBar();
    });

    document.getElementById('openCompareBtn')?.addEventListener('click', openCompareModal);
    document.getElementById('clearCompareBtn')?.addEventListener('click', () => {
      compareSelection = [];
      renderWorkers();
    });

    // Worker Filters & Smart Match
    ['workerSearch', 'workerProfession', 'workerLocation', 'workerAvailability', 'workerMinExp'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', renderWorkers);
      document.getElementById(id)?.addEventListener('change', renderWorkers);
    });
    document.getElementById('workerSearchBtn')?.addEventListener('click', renderWorkers);

    const runSmartMatch = () => {
      const q = document.getElementById('smartMatchInput')?.value || '';
      const summary = document.getElementById('smartMatchSummary');
      const clearBtn = document.getElementById('clearSmartMatchBtn');
      if (!q.trim()) {
        smartMatchResults = null;
        summary.classList.add('hidden');
        clearBtn.classList.add('hidden');
        renderWorkers();
        return;
      }
      smartMatchResults = computeSmartMatches(q);
      summary.classList.remove('hidden');
      clearBtn.classList.remove('hidden');
      const profText = smartMatchResults.detectedProfessions.length
        ? smartMatchResults.detectedProfessions.join(', ')
        : 'General skills';
      summary.innerHTML = `<strong>Detected requirement:</strong> ${escapeHtml(profText)} · <strong>${smartMatchResults.matches.size}</strong> matching local worker(s) ranked below.`;
      renderWorkers();
    };

    document.getElementById('smartMatchBtn')?.addEventListener('click', runSmartMatch);
    document.getElementById('smartMatchInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); runSmartMatch(); }
    });
    document.getElementById('clearSmartMatchBtn')?.addEventListener('click', () => {
      document.getElementById('smartMatchInput').value = '';
      smartMatchResults = null;
      document.getElementById('smartMatchSummary').classList.add('hidden');
      document.getElementById('clearSmartMatchBtn').classList.add('hidden');
      renderWorkers();
    });

    // Job Filters
    ['jobSearch', 'jobProfession', 'jobLocation'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', renderJobs);
      document.getElementById(id)?.addEventListener('change', renderJobs);
    });
    document.getElementById('jobSearchBtn')?.addEventListener('click', renderJobs);

    // Voice Buttons
    document.getElementById('voiceSmartBtn')?.addEventListener('click', (e) => {
      startVoiceCapture(document.getElementById('smartMatchInput'), e.currentTarget, runSmartMatch);
    });
    document.getElementById('voiceJobBtn')?.addEventListener('click', (e) => {
      startVoiceCapture(document.querySelector('#jobForm textarea[name="description"]'), e.currentTarget);
    });
    document.getElementById('voiceAboutBtn')?.addEventListener('click', (e) => {
      startVoiceCapture(document.querySelector('#workerForm textarea[name="about"]'), e.currentTarget);
    });

    // Auth Dialog
    document.getElementById('authButton')?.addEventListener('click', () => {
      document.getElementById('authDialog').showModal();
    });
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get('name')).trim();
      const role = String(fd.get('role'));
      const existingWorker = role === 'worker'
        ? state.workers.find(w => w.name.toLowerCase() === name.toLowerCase())
        : null;
      state.user = { name, role, workerId: existingWorker?.id || null };
      saveState();
      updateAuthUI();
      document.getElementById('authDialog').close();
      showToast(`Welcome, ${name}!`);
      if (currentView === 'dashboard') renderDashboard();
      if (currentView === 'jobs') renderJobs();
    });
    document.getElementById('logoutButton')?.addEventListener('click', () => {
      state.user = null;
      saveState();
      updateAuthUI();
      document.getElementById('authDialog').close();
      showToast('Logged out of demo session.');
      if (currentView === 'dashboard') renderDashboard();
    });

    // Print ID Card
    document.getElementById('printIdCard')?.addEventListener('click', () => {
      window.print();
    });

    // Post Job Form
    document.getElementById('jobForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const skills = String(fd.get('skills') || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
      const newJob = {
        id: `J-${Math.floor(300 + Math.random() * 699)}`,
        title: String(fd.get('title')).trim(),
        profession: String(fd.get('profession')),
        location: String(fd.get('location')).trim(),
        budget: Number(fd.get('budget')) || 0,
        duration: String(fd.get('duration') || 'Flexible').trim(),
        workType: String(fd.get('workType') || 'Project Contract'),
        skills,
        description: String(fd.get('description')).trim(),
        postedBy: state.user?.name || 'Local Customer',
        createdAt: 'Just now',
        status: 'Open',
        applications: []
      };
      state.jobs.unshift(newJob);
      saveState();
      e.target.reset();
      showToast('Job published! Workers can now discover and apply.');
      switchView('jobs');
    });

    // Worker Registration Form
    document.getElementById('workerForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;
      const fd = new FormData(form);
      const id = `KS-IN-${Math.floor(2000 + Math.random() * 7999)}`;
      const skills = String(fd.get('skills') || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      const fileInput = document.getElementById('regPhotoFile');
      let portfolioImg = String(fd.get('photo') || '').trim();
      if (fileInput?.files?.[0]) {
        portfolioImg = await compressImageFile(fileInput.files[0]);
      }

      const projectTitle = String(fd.get('projectTitle') || '').trim();
      const portfolio = [];
      if (projectTitle || portfolioImg) {
        portfolio.push({
          id: `p-${Date.now()}`,
          title: projectTitle || `${fd.get('profession')} Completed Project`,
          category: String(fd.get('projectCategory') || fd.get('profession')).trim(),
          description: 'Uploaded during worker profile onboarding.',
          beforeImg: '',
          afterImg: portfolioImg || makeSvgPhoto('#f0edff', '#dff5ed', 'PORTFOLIO', projectTitle || 'Completed Work', '#6548d9')
        });
      }

      const worker = {
        id,
        name: String(fd.get('name')).trim(),
        phone: String(fd.get('phone')).trim(),
        profession: String(fd.get('profession')),
        experience: Number(fd.get('experience')) || 0,
        skills,
        location: String(fd.get('location')).trim(),
        availability: String(fd.get('availability') || 'Available'),
        workType: String(fd.get('workType') || 'Daily Wage & Contracts'),
        rate: Number(fd.get('rate')) || 0,
        verified: false,
        completedJobs: 0,
        about: String(fd.get('about') || '').trim(),
        portfolio,
        reviews: []
      };

      state.workers.unshift(worker);
      state.user = { name: worker.name, role: 'worker', workerId: worker.id };
      saveState();
      updateAuthUI();
      form.reset();
      showToast(`Digital Worker ID ${worker.id} created!`);
      switchView('profile', worker.id);
    });

    // Direct Enquiry Form
    document.getElementById('enquiryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const wid = String(fd.get('workerId'));
      const worker = state.workers.find(w => w.id === wid);
      state.enquiries.unshift({
        id: `ENQ-${Date.now()}`,
        workerId: wid,
        workerName: worker?.name || 'Worker',
        senderName: String(fd.get('senderName')).trim(),
        senderPhone: String(fd.get('senderPhone')).trim(),
        message: String(fd.get('message')).trim(),
        createdAt: 'Just now'
      });
      saveState();
      e.target.reset();
      document.getElementById('enquiryDialog').close();
      showToast(`Enquiry sent to ${worker?.name || 'worker'}!`);
    });

    // Rating & Verification Form
    document.getElementById('ratingForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const wid = String(fd.get('workerId'));
      const jid = String(fd.get('jobId'));
      const worker = state.workers.find(w => w.id === wid);
      if (!worker) return;

      worker.reviews = worker.reviews || [];
      worker.reviews.unshift({
        author: state.user?.name || 'Verified Customer',
        stars: Number(fd.get('stars') || 5),
        date: 'Dec 2026',
        comment: String(fd.get('comment')).trim(),
        verified: true
      });
      worker.completedJobs = (worker.completedJobs || 0) + 1;
      worker.verified = true;

      if (jid) {
        const job = state.jobs.find(j => j.id === jid);
        if (job) {
          job.status = 'Completed';
          const app = job.applications?.find(a => a.workerId === wid);
          if (app) app.status = 'Completed';
        }
      }

      saveState();
      e.target.reset();
      document.getElementById('ratingDialog').close();
      showToast('Thank you! Work verified and review added to worker profile.');
      if (currentView === 'profile') renderProfile(wid);
      if (currentView === 'dashboard') renderDashboard();
    });
  }

  // === Bootstrap ===
  function init() {
    applyTranslations();
    updateAuthUI();
    bindEvents();

    const hash = window.location.hash || '';
    if (hash.startsWith('#worker=')) {
      const wid = decodeURIComponent(hash.replace('#worker=', ''));
      if (state.workers.some(w => w.id === wid)) {
        switchView('profile', wid);
        return;
      }
    }
    switchView('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
