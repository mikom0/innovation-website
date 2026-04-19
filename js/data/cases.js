const CASES = [
  {
    id: 1,
    title: "Netflix: The Disruptor Faces Disruption",
    company: "Netflix Inc.",
    oneLiner: "Netflix disrupted Blockbuster with DVD-by-mail, then faced its own disruption as streaming shifted competitive advantage to content ownership and complementary assets.",
    examTrap: "Don't just write about Netflix vs Blockbuster — the real exam issue is how Netflix's competitive position changed when content, complementary assets, and financing mattered more than logistics.",
    frameworks: ["Disruptive Innovation", "Teece Model", "Architectural Innovation", "Competence-Destroying Innovation"],
    keyFacts: [
      "Offered Blockbuster 49% stake for $50m in 2000 — Blockbuster declined",
      "Qwikster 2011: 60% effective price rise, lost 800k subscribers, stock fell 77%",
      "Watch Instantly launched 2008 — Hastings initially bet on downloading, not streaming",
      "$6bn content budget in 2017, $3.4bn long-term debt",
      "93m subscribers by end of 2016, up from 23.5m in 2011",
      "DVD robots processed 3,400 envelopes/hr vs 680 previously; 92% next-day delivery",
      "Hulu engagement 2.9 hrs/day vs Netflix 2.2; Amazon spent $100m+ on content in Q3 2014 alone",
      "Early originals: House of Cards, Orange Is the New Black. Failures: Sense8, The Get Down"
    ],
    frameworkApplications: [
      {
        framework: "Disruptive Innovation",
        application: "Netflix attacked Blockbuster with a different value proposition (mail convenience, subscriptions, no late fees, broader variety) that Blockbuster undervalued. Netflix then had to avoid the same trap itself as streaming changed the basis of competition."
      },
      {
        framework: "Teece Model",
        application: "In streaming, value shifted to complementary assets Netflix didn't fully control: content libraries, production capability, devices, broadband distribution, financing. Starz refused to renew; studios became hostile; rivals like Amazon and Apple had far greater financial slack. This is why Netflix moved into originals despite the debt risk."
      },
      {
        framework: "Architectural Innovation",
        application: "The shift to streaming was architectural — Netflix had to reconfigure the entire system linking content owners, licensing contracts, devices, broadband providers, recommendation systems, pricing and customer experience. Success in DVDs did not automatically transfer."
      },
      {
        framework: "Competence-Destroying Innovation",
        application: "Streaming destroyed competencies tied to physical media logistics and postal integration. The 2011 separation attempt shows the organizational difficulty of managing old and new architectures simultaneously."
      }
    ],
    examAngles: [
      "Why did Netflix's competitive advantage change from logistics to content and CAs?",
      "Was the Qwikster failure a strategy error or an organizational design error?",
      "Should Netflix have remained a neutral platform or integrated into content production?",
      "How does the Teece model explain Netflix's vulnerability despite strong subscriber growth?"
    ]
  },
  {
    id: 2,
    title: "Tesla, Inc.",
    company: "Tesla",
    oneLiner: "Tesla used radical EV, software, and business-model innovation to challenge incumbents, but by 2020 the core question was whether it could scale production, service, and demand profitably before larger rivals caught up.",
    examTrap: "Don't describe Tesla as just a cool EV product company — the stronger answer shows system-level innovation: complementary assets, vertical integration, process scale-up, and whether radical innovation can be industrialised profitably.",
    frameworks: ["Disruptive Innovation", "Teece Model", "Architectural Innovation", "Competence-Destroying Innovation", "Open Innovation"],
    keyFacts: [
      "Market cap crossed $150bn in early 2020, having fallen to $32bn in summer 2019",
      "367,500 vehicles delivered in 2019; promised 500,000+ in 2020",
      "Still losing money annually: $860m net loss in 2019 on $24.5bn revenue",
      "Early Roadster: lost ~$50,000 per car; parts alone cost $140,000 vs $92,000 sticker",
      "Model 3 generated 500,000 preorders and $500m in deposits before first delivery",
      "Acquired SolarCity for $2.6bn in 2016; mission changed to 'sustainable energy'",
      "Gigafactory Shanghai built in under 12 months; estimated 30% lower production cost than US",
      "Opened patents in 2014 — argued real competition was gasoline cars, not other EVs",
      "Tesla fleet: 18bn real-world driving miles for autonomy vs Waymo's 20m"
    ],
    frameworkApplications: [
      {
        framework: "Disruptive Innovation",
        application: "Tesla attacked incumbents from a position they initially underweighted: EVs were a tiny share of total auto markets and legacy firms earned most profits from ICE SUVs and pickups, devoting no more than 10% of R&D to electrification. Tesla entered with a different performance package then moved across segments."
      },
      {
        framework: "Teece Model",
        application: "Tesla built or controlled critical complementary assets: battery production, software, AI chips, supercharging, direct sales, service. Gigafactories, Panasonic collaboration, proprietary charging, and in-house autonomy show Tesla capturing value by owning the surrounding system, not just the vehicle."
      },
      {
        framework: "Architectural Innovation",
        application: "Tesla's innovation was architectural — it reconfigured how the car, energy system, software, charging network, sales channel, and service model fit together. Tesla explicitly learned it was better to build an EV from scratch rather than retrofit an ICE platform."
      },
      {
        framework: "Competence-Destroying Innovation",
        application: "For legacy automakers, electrification and autonomy were largely competence-destroying: strengths in ICE engineering, dealer economics, and existing architectures became less valuable. For Tesla, the same shifts were competence-enhancing."
      },
      {
        framework: "Open Innovation",
        application: "Tesla used openness selectively: alliances with Daimler, Toyota, Panasonic; acquired SolarCity and DeepScale; opened patents in 2014. This sat alongside strong internal control over manufacturing, software, and data — open at ecosystem level, closed on execution-critical assets."
      }
    ],
    examAngles: [
      "Was Tesla's main innovation the electric car itself or the business system around it?",
      "Why does vertical integration matter so much in Tesla's ability to capture value?",
      "Why is the shift from ICE to EVs architectural rather than merely modular?",
      "To what extent are electrification and autonomy competence-destroying for incumbents?"
    ]
  },
  {
    id: 3,
    title: "Apple: Watch, TV, or Car?",
    company: "Apple Inc.",
    oneLiner: "Apple had to choose its next major growth platform after transforming music, smartphones, and tablets — a portfolio-choice problem about adjacency, transferable capabilities, and whether to own the whole system or just the interface layer.",
    examTrap: "Don't treat the case as three unrelated product ideas — analyse it as one portfolio-choice problem about adjacency, transferable capabilities, complementary assets, and whether Apple should own the whole system or just the interface layer.",
    frameworks: ["Teece Model", "Architectural Innovation", "Competence-Destroying Innovation", "Disruptive Innovation"],
    keyFacts: [
      "Apple Watch launched April 2015: Sport from $349, Watch from $549, Edition from $10,000–$17,000",
      "Bill of materials for Watch Sport: under $84 (~24% of $349 selling price)",
      "Sold 1.7m watches in first two weeks but delivered only ~1/5 due to supply constraints",
      "Global watch business: $64bn in 2014; smartwatch revenues under $1.2bn in 2014",
      "Apple had sold ~25m Apple TV boxes by early 2015 but still called it 'a hobby'",
      "Average TV household received 189 channels in 2013 but watched only ~17",
      "Annual vehicle sales ~$1.6 trillion worldwide in 2014 vs ~$400bn for smartphones",
      "Automotive EBITDA margins ~8%, top performers ~13–15% — far below Apple economics",
      "Project Titan employed hundreds of workers led by Steve Zadesky",
      "25 US states banned direct car sales — a barrier Apple would face like Tesla"
    ],
    frameworkApplications: [
      {
        framework: "Teece Model",
        application: "Apple's success in any of the three spaces depends less on the core device than on control of complementary assets. For Watch, Apple can leverage iPhone, iOS, retail, brand, and App Store. For TV, it lacks direct control over content licensing. For cars, powerful complements are controlled by automakers, dealers, suppliers, and regulators. The question is where Apple's existing complements transfer."
      },
      {
        framework: "Architectural Innovation",
        application: "Apple Watch is closer to a modular adjacency extending the iPhone ecosystem onto the wrist. TV and cars are more architectural because they require Apple to reconfigure whole systems of content, interfaces, distribution, regulation, and hardware. CarPlay represents a modular insertion into car architecture rather than Apple owning the whole system."
      },
      {
        framework: "Competence-Destroying Innovation",
        application: "For Apple, Watch is competence-enhancing (design, miniaturized hardware, software, ecosystem). A full car would be closer to competence-destroying because many Apple routines don't transfer to automotive development with its multiyear cycles, safety systems, manufacturing scale, and dealer regulation."
      },
      {
        framework: "Disruptive Innovation",
        application: "The framework applies most directly to TV — cord-cutting and streaming threatened incumbent cable economics. Apple saw TV as stuck. For cars, this is less about low-end disruption and more about whether Apple can reconfigure the industry architecture as Tesla had begun to do."
      }
    ],
    examAngles: [
      "Which of the three options best fits Apple's innovation capabilities and why?",
      "Why is TV attractive in theory but difficult in practice for Apple?",
      "Should Apple pursue cars through CarPlay, a software platform, or a full Apple-branded vehicle?",
      "Where does Apple have transferable capabilities, and where would it face competence destruction?"
    ]
  },
  {
    id: 4,
    title: "Amazon Go",
    company: "Amazon",
    oneLiner: "Amazon launched cashierless convenience retail in 2016 to test whether its digital capabilities in data, logistics, and customer experience could be transferred into physical retail against experienced incumbents.",
    examTrap: "Don't describe Amazon Go as just a flashy store format — analyse it as a capability-transfer problem: whether Amazon's digital strengths and Prime ecosystem are sufficient to overcome its weak experience in physical retail operations.",
    frameworks: ["Teece Model", "Architectural Innovation", "Disruptive Innovation", "Competence-Destroying Innovation"],
    keyFacts: [
      "Amazon Go launched December 2016 in Seattle — 1,800 sq ft convenience format",
      "Technology used: sensors, computer vision, machine learning, mobile e-commerce linked to Prime accounts",
      "Amazon had been working on the Go technology for four years before launch",
      "Amazon's 2015 online retail sales: $71.8bn vs Walmart's $13.2bn online",
      "Amazon accounted for half of all US online retail sales in 2016",
      "Amazon Prime had over 63m users by 2016",
      "Private labels launched 2016: Happy Belly, Wickedly Prime, Mama Bear",
      "Workforce reached 268,900 in 2016, up 47% in one year",
      "Prior private-label failure: Amazon Elements diapers removed in 2014 after defects"
    ],
    frameworkApplications: [
      {
        framework: "Teece Model",
        application: "Amazon Go relied on complementary assets Amazon already controlled: Prime accounts, payment relationships, customer data, machine learning, supply chain, brand trust. The question is whether those online complements could be redeployed offline strongly enough to offset Amazon's lack of experience in physical-store operations, labor management, and brick-and-mortar merchandising."
      },
      {
        framework: "Architectural Innovation",
        application: "Amazon Go was architectural — it reconfigured the entire shopping system: store entry, product selection, payment, checkout, labor, and data capture were redesigned as one integrated experience. Not a simple addition of one new technology to a standard store."
      },
      {
        framework: "Disruptive Innovation",
        application: "Amazon Go targeted a major consumer pain point (checkout friction) using a more convenient model. However, it did not enter from the low end in price terms, so force-fitting a pure Christensen low-end narrative is inaccurate — the disruption was on convenience and technology, not price."
      },
      {
        framework: "Competence-Destroying Innovation",
        application: "For traditional retailers, Amazon Go technology could be competence-destroying because it reduces the value of cashier-based store routines and shifts advantage toward digital integration and data-intensive operations. For Amazon, the same move was competence-enhancing, building on data analytics, ML, logistics, and digital accounts."
      }
    ],
    examAngles: [
      "Could Amazon transfer its online competitive advantages into offline retail?",
      "Is Amazon Go primarily a retail innovation or a payments and process innovation?",
      "How does Teece's complementary-assets framework explain Amazon's chances of success?",
      "Was Amazon Go disruptive innovation, and if so, in what precise sense?"
    ]
  },
  {
    id: 5,
    title: "GSK Drug Discovery Reorganization",
    company: "GlaxoSmithKline",
    oneLiner: "GSK used the Glaxo–SmithKline merger to replace centralized drug discovery with six semi-autonomous CEDDs, trying to inject biotech-style speed and accountability into big-pharma R&D — with mixed early results.",
    examTrap: "Don't frame this as just a merger-integration case — the real issue is whether GSK's new organizational architecture could improve innovation productivity by changing decision rights, incentives, and accountability across the drug-discovery pipeline.",
    frameworks: ["Organisational Structure", "Architectural Innovation", "Process Innovation", "Teece Model"],
    keyFacts: [
      "Merger announced January 17, 2000; closed December 27, 2000",
      "Combined: ~108,000 employees, operations in 75+ countries, 1999 revenue $27.3bn",
      "Six CEDDs: Neurology; Psychiatry; Antibacterials; Respiratory; Cardiovascular/Cancer/Urogenital; Metabolic/Bone/Antivirals",
      "CEDD size: ~250–380 FTEs each; 1,930 scientists in total",
      "CEDDs controlled lead optimization through Phase IIa; early discovery and late development stayed centralized",
      "First 18 months: no compounds achieved proof of concept, no Phase III starts",
      "By June 2002: two of six original CEDD heads had left, one retired",
      "R&D Executive Committee vote June 2002: only 1 of 13 strongly agreed R&D was heading right direction",
      "Median time from candidate selection to Phase I: worsened from 14.0 to 19.0 months in 2001, then improved to 12.7 months in 2002",
      "Typical drug: 10–15 years, $240m out-of-pocket, $800m+ including failures and cost of capital"
    ],
    frameworkApplications: [
      {
        framework: "Organisational Structure",
        application: "Yamada replaced a centralized matrix with six focused units controlling their own budgets and owning projects from lead optimization through Phase IIa. This was designed to create biotech-like focus, speed, and accountability inside a global pharma company. The early results show how hard it is to redesign innovation architecture without disrupting the pipeline."
      },
      {
        framework: "Architectural Innovation",
        application: "The CEDD model changed how existing components of the R&D system fit together rather than simply upgrading one component. The conflicts over lead quality, priorities, and responsibility are exactly what architectural change predicts when interdependencies are poorly resolved."
      },
      {
        framework: "Process Innovation",
        application: "The CEDD initiative was a process innovation in R&D — redesigning how compounds moved from lead optimization to proof of concept, how progression decisions were made, how scientists were rewarded, and how centralized and decentralized groups interacted."
      },
      {
        framework: "Teece Model",
        application: "Discovery science alone doesn't create value without complementary assets: high-throughput screening, genetics capabilities, late-stage clinical development, regulatory expertise, and commercialization. Yamada kept scale-dependent assets centralized while decentralizing the middle pipeline. Conflict over shared resource governance is the core tension."
      }
    ],
    examAngles: [
      "Why did Yamada believe large pharma needed biotech-style structures?",
      "Did the CEDDs fail, or were poor early numbers a predictable transition cost?",
      "How did unclear ownership of centralized resources undermine the CEDD model?",
      "What does the case show about architectural innovation in organizations?"
    ]
  },
  {
    id: 6,
    title: "Applied Research Technologies (ART)",
    company: "ART / Filtration Unit",
    oneLiner: "ART's struggling Filtration Unit sought $2m to relaunch a mini water-oxidation product after two failures, testing how a decentralized innovation company should balance entrepreneurship with commercialization discipline.",
    examTrap: "Don't treat this as a simple go/no-go launch decision — the stronger analysis shows it is about whether ART's innovation culture, global collaboration model, and complementary assets are sufficient to commercialize a promising technology in a disciplined way.",
    frameworks: ["Organisational Structure", "Open Innovation", "Teece Model", "Architectural Innovation"],
    keyFacts: [
      "ART: $11bn revenue, ~60 business units run as profit centers",
      "Filtration Unit: $38m sales, ~$6m annual losses, no profitable new product in five years",
      "ART performance targets: '10/15/20' — 10% sales growth, 15% pretax margins, 20% ROIC",
      "Also required 30% of each division's sales from products developed in last four years",
      "Technology came from ART's India Technical Center, originally licensed from a Delhi startup",
      "Original system: 26-inch cube, battery-powered, chemical-free, 2,000 liters/day capacity",
      "First launch failed: output water had detectable odor",
      "Second launch failed: battery replacement too frequent",
      "Third launch: repositioned as residential irrigation mini-oxidation system (RIMOS) for US market",
      "US water industry: $106.98bn total; 70m single-family detached homes",
      "26% of contiguous US in moderate-to-extreme drought at time of case",
      "Proposed retail price: $2,000; wholesale: $1,000",
      "Funding request: $2m for beta batch production and launch marketing"
    ],
    frameworkApplications: [
      {
        framework: "Organisational Structure",
        application: "ART's decentralized profit-center model with 'tinker time' encouraged idea generation, but the Filtration Unit's repeated failures led Jackson to impose a formal three-phase gate process — showing the tension between entrepreneurial freedom and managerial control in innovation."
      },
      {
        framework: "Open Innovation",
        application: "The technology came from ART's India Technical Center (licensed from a Delhi startup) and later drew on HVAC and Healthcare divisions. ART's culture of sharing experts across units is a strong example of internal open innovation. Breakthrough opportunities often emerged at organizational boundaries."
      },
      {
        framework: "Teece Model",
        application: "RIMOS depended on complementary assets beyond the core technology: HVAC distribution channels, ART's brand, cross-unit engineering, manufacturing capability, and marketing resources. Wagner's plan assumed access to the HVAC Residential Market Division — which hadn't formally committed. Classic example of how commercialization depends on controlling assets beyond the invention."
      },
      {
        framework: "Architectural Innovation",
        application: "The product required architectural reconfiguration — the technology had to be redesigned from potable-water treatment in remote developing regions to residential wastewater irrigation in the US market. Changing not just one component but target customer, performance requirements, energy profile, price logic, and marketing channel."
      }
    ],
    examAngles: [
      "Should Vyas support the $2m funding request for RIMOS?",
      "Was Jackson right to impose a formal stage-gate process on the Filtration Unit?",
      "Why did the mini-oxidation technology fail twice before the third attempt?",
      "How important are complementary assets like distribution channels to RIMOS success?"
    ]
  },
  {
    id: 7,
    title: "Valve: From Software to Hardware",
    company: "Valve Software",
    oneLiner: "Valve built a radically boss-free software company around talent autonomy, then faced a major test when moving into hardware exposed the limits of its organizational model under real constraints.",
    examTrap: "Don't treat this as just a hardware-entry decision — the real issue is the fit between Valve's unconventional organizational design and the very different coordination, specialization, and ecosystem demands of hardware innovation.",
    frameworks: ["Organisational Structure", "Open Innovation", "Teece Model", "Architectural Innovation", "Competence-Destroying Innovation"],
    keyFacts: [
      "Founded 1996 by Gabe Newell and Mike Harrington after leaving Microsoft",
      "~400 employees by 2013; no formal managers, no meaningful titles, fully self-allocated time",
      "Every desk on wheels — employees could physically move to new projects",
      "Half-Life sold 9.3m copies; Half-Life 2 sold 12m+ by 2011",
      "Steam launched 2002 as patch tool; opened to other publishers 2005",
      "By 2013: Steam had 2,000+ games, 75m active users, 6m+ concurrent users",
      "50–70% of PC digital distribution estimated to run through Steam in 2012",
      "September 2013: SteamOS (free, Linux-based), Steam Machines (third-party OEM), Steam Controller (Valve-made) announced",
      "Only 300 prototype Steam Machines made by Valve — rest made by 14 OEMs",
      "Steam Controller replaced joysticks with two circular trackpads to support full Steam catalog",
      "First 14 Steam Machines shown at CES January 6, 2014",
      "Employees described as 'T-shaped': broad collaborators with deep expertise in one area"
    ],
    frameworkApplications: [
      {
        framework: "Organisational Structure",
        application: "Valve's boss-free model — no formal managers, self-selected projects, peer evaluation — worked for fluid software creation but exposed its limits in hardware, which required longer planning horizons, more fixed commitments, and stable specialist teams. Hardware cabal members were less mobile than software engineers because fewer hardware projects existed."
      },
      {
        framework: "Open Innovation",
        application: "Valve repeatedly used openness strategically: embraced mods, hired successful modders, made SteamOS free, allowed OEMs to build Steam Machines without license fees. The hardware strategy extended the same logic — pushing innovation outward into the ecosystem rather than vertically capturing every layer."
      },
      {
        framework: "Teece Model",
        application: "Valve controlled valuable complements (Steam distribution, user access, community) even without owning the hardware stack. In hardware, Valve kept control of the controller (where it had unique customer knowledge) but relied on OEM partners for Steam Machines (where incumbents had stronger manufacturing knowledge and market access)."
      },
      {
        framework: "Architectural Innovation",
        application: "The move was architectural — Valve aimed to reconfigure the whole system of PC gaming in the living room. SteamOS, Steam Machines, Big Picture, and Steam Controller were all interdependent pieces designed to shift how PC games were accessed and experienced on TVs."
      },
      {
        framework: "Competence-Destroying Innovation",
        application: "Hardware was partly competence-destroying for Valve because its routines were optimized for flexible software creation, not for regulatory requirements, manufacturing schedules, and locked specifications. Valve selectively internalized what transferred (interface design, customer understanding) and externalized what didn't (high-volume PC manufacturing)."
      }
    ],
    examAngles: [
      "Can Valve's boss-free structure scale from software into hardware?",
      "Why did Valve keep control of the Steam Controller but not Steam Machine production?",
      "How does Valve use openness strategically, and what are its limits?",
      "What does the case show about matching organizational design to the nature of the innovation task?"
    ]
  },
  {
    id: 8,
    title: "NASA and Open Innovation",
    company: "NASA Space Life Sciences Directorate",
    oneLiner: "After severe budget cuts, NASA's SLSD tried to use open innovation challenges to solve research problems more cheaply — but the real challenge became overcoming expert resistance, identity threat, and process misfit inside a deeply specialized organization.",
    examTrap: "Don't write this as a straightforward crowdsourcing success story — the harder lesson is that open innovation created an identity and process threat inside NASA, so the real challenge was organizational adoption, not technical proof of concept.",
    frameworks: ["Open Innovation", "Organisational Structure", "Process Innovation", "Competence-Destroying Innovation"],
    keyFacts: [
      "2005 budget cut: ~45% reduction from ~$330m to ~$175m; 13 FTEs and ~80 contract positions eliminated",
      "~1,000 professionals in SLSD; ~80% were contractors from Wyle",
      "InnoCentive: 300,000-solver network; TopCoder: 300,000 registered solvers",
      "2,800+ solvers from 80+ countries participated in InnoCentive/yet2.com pilots",
      "Solar flare challenge: needed 4–24hr prediction at 50% accuracy; winner (retired RF engineer, New Hampshire) achieved 8hr prediction at 85% accuracy, 3-sigma confidence",
      "yet2.com pilot: 5,621 hits, 234 replies, 30 active leads",
      "TopCoder lunar medical kit challenge: 3,500 lines of code, 1,800+ entrants",
      "NASA@work ran 20 pilot challenges June–October 2010 across all 10 NASA centers",
      "After relaunch, NASA@work: 11,000+ members (~15% of NASA population)",
      "CoECI launched November 2011; Solution Mechanism Guide developed from 2012",
      "SLSD reorganized into HH&P Directorate September 2012; Office for Collaborative Innovation created",
      "ISS Longeron Shadowing Optimization Challenge 2013: $30,000 prize pool"
    ],
    frameworkApplications: [
      {
        framework: "Open Innovation",
        application: "SLSD used InnoCentive, yet2.com, TopCoder, and NASA@work to reach solvers beyond normal boundaries. The case shows both the performance upside and the organizational barriers when a specialized expert community is asked to routinely use external problem-solving."
      },
      {
        framework: "Organisational Structure",
        application: "Davis and Richard had to build organizational support around open innovation: creating SEIO, NHHPC, NASA@work, CoECI, training programs, and communications structures. Successful innovation adoption in expert organizations depends on changing structures, routines, and language — not just proving technical value."
      },
      {
        framework: "Process Innovation",
        application: "The real innovation was process innovation — redesigning how NASA searched for solutions, defined challenges, engaged collaborators, and integrated outside knowledge. The Solution Mechanism Guide made this explicit by positioning open innovation as one process tool alongside grants and contracts."
      },
      {
        framework: "Competence-Destroying Innovation",
        application: "At organizational level, open innovation was competence-enhancing — it expanded NASA's problem-solving capacity under budget pressure. At individual level, it felt competence-destroying because it threatened the expert identity built around personally solving hard problems. This split explains why successful pilot outcomes didn't automatically generate adoption."
      }
    ],
    examAngles: [
      "Why did successful open innovation pilots fail to persuade NASA scientists and engineers?",
      "How did professional identity shape resistance to open innovation?",
      "Why was reframing open innovation as part of a toolkit more effective than promoting it as a new model?",
      "Is this case better understood as open innovation adoption or as process innovation in R&D?"
    ]
  }
];
