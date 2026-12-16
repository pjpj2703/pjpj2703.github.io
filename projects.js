// Edit project titles, descriptions, order, images, and sections here.
const projects = [
{
    "title": "SEO & Web Analytics Student Worker",
    "type": "marketing",
    "meta": "University of Nebraska at Omaha · Work experience · Oct–Dec 2025",
    "summary": "Exploring how prospective students find and navigate university webpages, using GA4 reporting and content reviews.",
    "tags": [
      "GA4",
      "GA4 Explore",
      "Cascade CMS"
    ],
    "color": "#e6ebde",
    "art": "bars",
    "sections": [
      [
        "Overview & my role",
        "As an SEO & Web Analytics Student Worker at UNO’s College of Business Administration, I analyzed website performance and prepared reports. I also received Cascade CMS training."
      ],
      [
        "Process & decisions",
        "Reviewed traffic sources, top pages, engagement, and audience patterns. Used GA4 Explore to examine user paths and application funnels, and received Cascade CMS training; live content updates were handled by staff with higher-level access."
      ],
      [
        "Outputs & evidence",
        "Prepared website performance reports and recommendations. Any institutional screenshots or reports need a public-sharing review before they are added here. No confidential institutional data is included in this version."
      ]
    ],
    "image": "assets/uno-campus.png",
    "brand": true
  },
{
  "title": "Customer Purchase Analysis for Retention Marketing",
  "type": "marketing",
  "meta": "ISQA 4010 · Business Intelligence · Academic team project · Fall 2026",
  "summary": "Exploring repeat purchases and market differences to inform a follow-up email recommendation, using 392,692 valid purchase line items from 4,338 customers.",
  "tags": [
    "Customer analytics",
    "Retention marketing",
    "Kaggle",
    "Data validation"
  ],
  "color": "#e6ebde",
  "image": "assets/retention/purchase-value.png",
  "link": {
    "href": "customer-retention.html",
    "label": "View customer analytics case study"
  },
  "sections": [
    [
      "My contribution",
      "Selected the dataset, reviewed data quality, created and updated the ERD, produced country-level charts in Kaggle, performed additional validation, and contributed to recommendations."
    ],
    [
      "Team outcomes & scope",
      "13 checks passed in the team analysis. ChatGPT generated the Python code. Email recommendations were proposed; no campaign uplift was measured."
    ]
  ]
},
{
  "title": "Customer Segmentation for Retention Strategy",
  "type": "marketing",
  "meta": "BSAD 8396 · Marketing Analytics · Individual project · Fall 2026",
  "summary": "Analyzing telecom churn patterns and three customer segments to prioritize retention strategies.",
  "tags": [
    "Customer retention",
    "SPSS",
    "Logistic regression",
    "Segmentation"
  ],
  "color": "#e6ebde",
  "image": "assets/telecom/tenure-contract.png",
  "link": {
    "href": "telecom-retention.html",
    "label": "View analytics case study"
  },
  "sections": [
    [
      "My work",
      "Individual analysis presented with original statistical outputs, visualizations, findings, and managerial implications."
    ],
    [
      "Scope",
      "Historical observational data. Proposed recommendations, with no measured campaign or business uplift."
    ]
  ]
},
{
  "title": "Customer Review Analysis for Product Experience",
  "type": "marketing",
  "meta": "BSAD 8396 · Marketing Analytics · Individual project · Fall 2026",
  "summary": "Screening clothing products and review themes to identify product information and experience improvement opportunities.",
  "tags": [
    "Consumer insights",
    "Product experience",
    "SPSS",
    "Review analysis"
  ],
  "color": "#e6ebde",
  "image": "assets/reviews/product-screen.png",
  "link": {
    "href": "clothing-review-analysis.html",
    "label": "View analytics case study"
  },
  "sections": [
    [
      "My work",
      "Individual analysis presented with original statistical outputs, visualizations, findings, and managerial implications."
    ],
    [
      "Scope",
      "Historical observational data. Proposed recommendations, with no measured campaign or business uplift."
    ]
  ]
},
{"title": "Outdoors For Less — SEO Content & WordPress", "type": "marketing", "meta": "MKT 3360 · Academic team project · Fall 2026", "summary": "Five product-related blog posts, on-page SEO, and a connected WordPress blog experience for an outdoor retailer course project.", "tags": ["WordPress", "SureRank", "SEO content", "Customer journey"], "color": "#e6ebde", "image": "assets/ofl/blog-page.png", "link": {"href": "outdoors-for-less.html", "label": "View Outdoors For Less case study"}, "sections": [["My individual contribution", "Created and published five articles, built the Blog page and homepage Latest Articles section, and created and delivered the content-focused presentation. Other website sections were completed by teammates."], ["Scope & evidence", "Screenshots document publishing, SEO settings and content integration. AI assisted keyword planning; no measured traffic, ranking or conversion improvement is claimed."]]},
  {
    "title": "Dayward — Squarespace E-commerce & SEO",
    "type": "marketing",
    "meta": "Personal portfolio project · Squarespace · November 2026",
    "summary": "A fictional commuter bag brand brought to life through a Squarespace website, product storytelling, two blog articles, and on-page SEO settings.",
    "tags": [
      "Squarespace",
      "On-page SEO",
      "Content creation"
    ],
    "color": "#e6ebde",
    "image": "assets/dayward/product.jpg",
    "link": {
      "href": "dayward.html",
      "label": "View Dayward case study ↗"
    },
    "sections": [
      [
        "Overview & my role",
        "Customized a Squarespace template for a fictional everyday carry brand. Developed brand and product copy with AI assistance, edited content, configured SEO settings, and reviewed desktop and mobile layouts."
      ],
      [
        "Outputs & scope",
        "Created three concept product pages, two blog articles, and supporting brand pages. Screenshots preserve the trial-site project; no traffic, ranking, or sales results were measured."
      ]
    ]
  },
  {
  "title": "Dayward — Klaviyo Email Marketing & Automation",
  "type": "marketing",
  "meta": "Self-directed practice project · Klaviyo · November 2026",
  "summary": "A two-email welcome flow, product campaign, subject line A/B test setup, subscriber segmentation, and UTM tracking for a fictional bag brand.",
  "tags": [
    "Klaviyo",
    "Email marketing",
    "A/B test setup"
  ],
  "color": "#eee0d1",
  "image": "assets/klaviyo/campaign.jpg",
  "link": {
    "href": "klaviyo.html",
    "label": "View Klaviyo case study ↗"
  },
  "sections": [
    [
      "My work",
      "Customized email templates, edited copy, configured a two-day welcome sequence, and built a subscriber segment."
    ],
    [
      "Scope",
      "Draft-only practice project. No campaign was sent, no A/B winner was measured, and no live performance results were collected."
    ]
  ]
},
  {
    "title": "Digital Marketing Simternship",
    "type": "marketing",
    "meta": "Academic simulation · Stukent · Fall 2026",
    "summary": "Practicing campaign decisions across simulated search, display, and remarketing, with performance data guiding adjustments.",
    "tags": [
      "Paid search concepts",
      "Audience targeting",
      "ROAS"
    ],
    "color": "#eee0d1",
    "art": "bars",
    "sections": [
      [
        "Overview & my role",
        "Completed a digital marketing simulation for Buhi Supply, working with simulated advertising budgets and campaign results. This was an academic simulation, not a live client advertising account."
      ],
      [
        "Process & decisions",
        "Adjusted keywords, CPC bids, audience targeting, and budget allocation across simulated search, display, and remarketing campaigns. Reviewed underperforming keywords to inform campaign adjustments."
      ],
      [
        "Results & supporting work",
        "Evaluated clicks, conversions, revenue, profit, and ROAS. Round-specific results and presentation files will be added after matching each figure to its original round and report."
      ]
    ],
    "image": "assets/stukent-logo.jpg",
    "brand": true
  },
  {
    "title": "Marketing Research and Analytics (FoodMaster)",
    "type": "marketing",
    "meta": "Academic project · OpenClassrooms · Completed 2025",
    "summary": "A research project using hypotheses, survey analysis, personas, and competitor comparisons to understand customer needs and support marketing recommendations.",
    "tags": [
      "Customer personas",
      "Competitive analysis",
      "Research"
    ],
    "color": "#e4e8ed",
    "art": "orbit",
    "sections": [
      [
        "Research workflow",
        "Progressed from critique and hypotheses through survey design and analysis, customer personas, a recording deliverable, competitive analysis, and a final sales presentation. The original project ZIP is available below."
      ],
      [
        "Validated competencies",
        "The evaluator validated four competencies: describing an audience using data, identifying customer needs, segmenting customers, and completing a competitive analysis. Feedback highlighted the use of survey analysis and personas, targeted questions to test hypotheses, and comparisons of three meal-kit companies and their unique selling propositions."
      ],
      [
        "Evaluator feedback & learning",
        "The evaluator praised the clear presentation of all required deliverables and my understanding of forming and testing hypotheses. An area for further development was confirming the validity of hypotheses and using the research to make decisions. This is feedback from the evaluation, rather than a claim that these areas were subsequently resolved."
      ],
      [
        "Completion record",
        "All professional projects in the training program were approved, with the final project approved on December 21, 2025. OpenClassrooms issued the Marketing Research and Analytics certificate of completion on December 22, 2025."
      ]
    ],
    "download": {
      "href": "https://github.com/pjpj2703/pjpj2703.github.io/releases/download/portfolio-files-v1/OpenClassrooms-Marketing-Research.zip",
      "label": "Download project files (ZIP · 44 MB)"
    },
    "image": "assets/openclassrooms-logo.png",
    "brand": true
  },
  {
    "title": "The Builder Foundation Logo",
    "type": "design",
    "meta": "UNO course project · Selected as the foundation’s official logo",
    "summary": "A mission-led logo connecting education and construction, selected by The Builder Foundation as its official logo and featured in a UNO news article.",
    "tags": [
      "Logo design",
      "Client-selected design",
      "UNO feature"
    ],
    "color": "#e9e1d5",
    "art": "word",
    "word": "Identity, with purpose.",
    "sections": [
      [
        "Design concept",
        "A bridge connects schools, students, and the construction industry. The graduation cap represents education, the hard hat represents future careers, and the arch suggests a gateway to opportunity. Blue reflects the Foundation’s brand, while orange adds energy and a connection to construction."
      ],
      [
        "Process & reflection",
        "I began by learning about The Builder Foundation’s mission, then translated its purpose into visual elements. Feedback helped me refine the design. This experience showed me that a meaningful logo communicates an organization’s story as well as looking visually appealing."
      ],
      [
        "Selection & recognition",
        "My design was selected as The Builder Foundation’s official logo. An October 5, 2026 UNO College of Business Administration article names me and documents the selection."
      ]
    ],
    "image": "assets/project-4-cover.png",
    "link": {
      "href": "https://www.unomaha.edu/college-of-business-administration/news/2026/10/service-learning.php",
      "label": "Read the UNO article ↗"
    },
    "links": [
      {
        "href": "https://lnkd.in/p/g-HMTgpx",
        "label": "View LinkedIn post ↗"
      }
    ]
  },
  {
    "title": "WFAA Logo",
    "type": "design",
    "meta": "Logo design contest submission · 2026",
    "summary": "A flowing W concept expressing connection, growth, and shared purpose.",
    "tags": [
      "Logo concept",
      "Visual identity",
      "Contest submission"
    ],
    "color": "#fff",
    "art": "image",
    "image": "assets/project-5-cover.png",
    "sections": [
      [
        "Design concept",
        "Five connected sections form a flowing W, representing WFAA’s five pillars: Connect, Grow, Learn, Advocate, and Impact. The green palette connects the concept to the organization’s identity."
      ],
      [
        "Project context",
        "Created and submitted for the WFAA logo design contest. Presented here as a contest submission, not an adopted organizational logo."
      ]
    ]
  },
  {
    "title": "Product Availability Tracker",
    "type": "building",
    "meta": "Personal project · AI-assisted · Oct 2026",
    "summary": "An automated product availability checker, with scheduled checks, status logs, and notification delivery.",
    "tags": [
      "Python",
      "GitHub Actions",
      "ntfy",
      "AI-assisted"
    ],
    "color": "#dce7e2",
    "art": "word",
    "word": "Check. Log. Notify.",
    "sections": [
      [
        "Overview & my role",
        "Used AI assistance to develop a Python-based tracker for product availability across two retailers. My involvement included defining the goal, configuring the workflow, reviewing outputs, and reporting issues."
      ],
      [
        "How it works",
        "GitHub Actions runs scheduled checks. The script checks product availability, records status information, and uses ntfy for notifications. Exact detection rules depend on the retailer page."
      ],
      [
        "Troubleshooting & limits",
        "Worked through availability-detection and HTTP-response issues. A failed request or temporary server error is not reliable evidence of stock status. The project is a learning tool and cannot guarantee that every short restock will be detected."
      ]
    ],
    "image": "assets/github-logo.svg",
    "brand": true
  },
  {
    "title": "Last Call: Space Auction",
    "type": "building",
    "meta": "Personal project · AI-assisted · Oct 2026",
    "summary": "A multiplayer strategy game for 2–8 players. Join by room code on a phone or computer, with no login or download needed.",
    "tags": [
      "Multiplayer",
      "Cross-device testing",
      "AI-assisted"
    ],
    "color": "#e2e1ed",
    "art": "orbit",
    "sections": [
      [
        "Game experience",
        "Compete over eight auction rounds with secret bids and hidden missions. Live chat, emoji reactions, music, and countdown sound effects add to the tension and bluffing."
      ],
      [
        "My role & process",
        "I guided an AI-assisted build, described bugs, and tested the game across devices. The project combined game-rule decisions with usability testing on phone and computer."
      ],
      [
        "Challenges & reflection",
        "Making scoring clear and fixing audio were challenging; designing the bluffing was fun. I learned to guide an AI build, describe bugs, and test across devices."
      ],
      [
        "Project status",
        "The game is complete for now and ready to share. Use the play link to visit the game."
      ]
    ],
    "image": "assets/project-7-cover.png",
    "link": {
      "href": "https://last-call-space-auction.tangyhippo11.chatgpt.site/",
      "label": "Play Last Call ↗"
    }
  },
  {
    "title": "Handshake Halloween Logo Concepts",
    "type": "design",
    "meta": "Creative challenge submissions · 2026",
    "summary": "Two seasonal interpretations of the Handshake H: a playful mummy and a glowing ghost scene.",
    "tags": [
      "Seasonal branding",
      "AI-assisted",
      "Creative challenge"
    ],
    "color": "#eee",
    "art": "image",
    "image": "assets/project-8-cover.png",
    "gallery": [
      {
        "src": "assets/project-8-gallery-1.png",
        "caption": "All Wrapped Up!"
      },
      {
        "src": "assets/project-8-gallery-2.png",
        "caption": "Boo, It’s Handshake!"
      }
    ],
    "sections": [
      [
        "Creative direction",
        "All Wrapped Up! gives the H a mummy treatment with paper-like bandages, bats, and a jack-o’-lantern. Boo, It’s Handshake! pairs the H with a ghost, purple mist, a crescent moon, and glowing pumpkins."
      ],
      [
        "Project context",
        "Created with AI assistance for a Handshake Halloween logo challenge. These are creative submissions, not official Handshake brand identities."
      ]
    ]
  }
];
