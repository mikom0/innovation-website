const FRAMEWORKS = [
  {
    id: 1,
    front: "What is disruptive innovation and why do incumbents fail to respond?",
    back: "Technologies often improve faster than customer requirements. Low-end or new-market entrants start where incumbents don't compete. Incumbents fail because: underserved markets look unattractive, existing customers don't demand the new tech, it doesn't fit current competencies (core rigidity), and sunk investment in incumbent technology. As incumbents overshoot customer needs chasing margins, 'segment zero' opens as entry point for disruptors."
  },
  {
    id: 2,
    front: "What is a technology trajectory and what pattern does it follow?",
    back: "The path a technology follows through time. Technologies typically follow an S-curve: slow early improvement, rapid middle-phase improvement, then plateau as physical limits are approached. Importantly, technology often improves faster than customer requirements demand — this gap is what enables low-end disruption."
  },
  {
    id: 3,
    front: "Distinguish product innovation from process innovation. Can they be the same thing?",
    back: "Product innovation: embodied in outputs — new goods or services. Process innovation: how the organisation conducts business, e.g. production or marketing techniques. They enable each other bidirectionally. What is a product innovation for one firm may be a process innovation for another (e.g. UPS's new distribution service = product innovation for UPS, process innovation for its customers)."
  },
  {
    id: 4,
    front: "What determines whether an innovation is radical or incremental?",
    back: "Radicalness = degree to which an innovation is new and different from prior products/processes. Incremental: minor adjustment to existing practices. Radical: fundamentally new. Radicalness is RELATIVE — it depends on the observer and changes over time. Digital photography was more radical for Kodak (competence-destroying) than for Sony (competence-enhancing)."
  },
  {
    id: 5,
    front: "What is the difference between competence-enhancing and competence-destroying innovation?",
    back: "Competence-enhancing: builds on the firm's existing knowledge base (e.g. Intel Pentium 4 building on Pentium III). Competence-destroying: renders existing competencies obsolete (e.g. electronic calculators destroying slide rule expertise). Whether an innovation is one or the other DEPENDS ON THE FIRM'S PERSPECTIVE — the same innovation can be enhancing for one firm and destroying for another."
  },
  {
    id: 6,
    front: "Distinguish architectural from component (modular) innovation.",
    back: "Component (modular): changes to one or more components without significantly affecting overall system design (e.g. gel-filled bicycle seat). Architectural: changes the overall design of the system or how components interact (e.g. high-wheel bicycle to safety bicycle). Most architectural innovations require component changes too. Architectural innovations are dangerous for incumbents because their knowledge of component interactions becomes a liability."
  },
  {
    id: 7,
    front: "What is appropriability and what determines it?",
    back: "Appropriability = the degree to which a firm can capture the profits from its innovation. Determined by: (1) how easily competitors can copy the innovation — tacit/complex innovations are harder to copy; (2) formal IP protection — patents, trademarks, copyrights, trade secrets. A tight appropriability regime = hard to copy. A loose regime = easy to copy."
  },
  {
    id: 8,
    front: "Distinguish the four main forms of formal IP protection.",
    back: "Patents: government-granted right excluding others from making/using/selling an invention. Must be useful, novel, non-obvious. Trademarks: distinguish source of goods (e.g. Nike swoosh). Rights established through legitimate use; must register before suing. Copyright: protects works of authorship. Established on first use. Fair use doctrine applies. Life + 70 years post-1978. Trade secrets: proprietary info kept secret without disclosure. Must not be generally known, must give competitive advantage contingent on secrecy, holder must actively protect it."
  },
  {
    id: 9,
    front: "What are complementary assets and what are the three types?",
    back: "Assets/capabilities needed to successfully commercialise an innovation beyond the innovation itself. Three types: (1) Generic — useful across many innovations, freely available (e.g. standard manufacturing equipment). (2) Specialized — only useful in conjunction with THIS specific innovation (e.g. double-sided printing add-on for a specific printer). (3) Co-specialized — mutual dependence; assets only valuable together (e.g. containerisation required co-specialised ocean shipping terminals AND port infrastructure)."
  },
  {
    id: 10,
    front: "When should an innovator use integration mode vs contractual mode (Teece Model)?",
    back: "Use the 2x2 matrix: axes are (1) Appropriability regime tight/loose and (2) Complementary assets freely available/scarce+specialized. Box 1 (loose, generic CAs): innovator unlikely to profit regardless — e.g. most software. Box 2 (loose, specialized CAs): integration mode essential — e.g. online grocery. Box 3 (tight, generic CAs): contractual mode — patent protects you, CAs available in competitive supply — e.g. electronic components. Box 4 (tight, specialized CAs): most complex — e.g. pharmaceuticals."
  },
  {
    id: 11,
    front: "What are the risks of using contractual mode to access complementary assets?",
    back: "Partner may not perform per contract, especially if they must make costly irreversible capital investments to comply. The partner may copy the technology and become a competitor, especially if they own the required complementary assets. Bargaining power shifts to the partner if CAs are scarce and only they hold them. Contractual mode is only safe when the appropriability regime is tight AND CAs are available from multiple competing suppliers."
  },
  {
    id: 12,
    front: "Why is innovation strategically important to firms?",
    back: "Innovation is often the main driver of competitive success. In fast-moving industries, a large share of revenue comes from products launched in the last three to five years. Product innovation helps firms differentiate and protect margins, while process innovation lowers costs and improves efficiency. This makes innovation central to growth, profitability, and survival."
  },
  {
    id: 13,
    front: "How can innovation create competitive advantage?",
    back: "Innovation creates competitive advantage by enabling firms to offer new or differentiated products, improve quality and cost efficiency, shorten development cycles, and respond faster to markets. It can also reshape industry structure. Globalisation and information technology make this more important because firms can no longer rely only on low cost strategies."
  },
  {
    id: 14,
    front: "How does innovation affect economic growth and welfare?",
    back: "At the macro level, innovation is a major source of GDP growth because technological change raises output beyond what labour and capital alone can explain. It also improves healthcare, food supply, mobility, and access to information. However, innovation can create negative externalities, such as pollution, erosion, or antibiotic resistance."
  },
  {
    id: 15,
    front: "How has information technology accelerated innovation?",
    back: "Advances in information technology have shortened product life cycles, increased the speed of product launches, and enabled greater market segmentation. IT also supports faster experimentation, modular design, and mass customisation, so firms can test, adapt, and target offerings more quickly."
  },
  {
    id: 16,
    front: "Why do incumbents often fail when new technologies emerge?",
    back: "Incumbents often fail because early returns from new segments look unattractive, current customers may not demand the new technology, and the innovation may not fit existing capabilities. Sunk investments in the old technology create inertia. Firms may also overshoot customer needs by chasing high performance and margins, leaving room for challengers."
  },
  {
    id: 17,
    front: "What is the technology S-curve?",
    back: "The technology S-curve shows that both technological improvement and market diffusion often follow an S-shaped pattern. Progress is slow at first, then accelerates as learning and adoption build, and finally slows as limits or market saturation are reached. It helps explain why technological change is uneven rather than linear."
  },
  {
    id: 18,
    front: "What is a discontinuous technology?",
    back: "A discontinuous technology is a new technology that meets a similar need using a very different knowledge base. It can replace the incumbent technology even if it initially performs worse. Examples include photocopying replacing carbon copying and CDs replacing vinyl. Early automobiles were slower than horse-drawn carriages, showing that initial inferiority does not prevent eventual displacement."
  },
  {
    id: 19,
    front: "What is the relationship between diffusion and adoption?",
    back: "Diffusion and adoption are two sides of the same process. Adoption refers to the decision of individual users or firms to start using an innovation. Diffusion refers to how that adoption spreads across the wider market over time. In effect, aggregate adoption creates diffusion."
  },
  {
    id: 20,
    front: "How does the S-curve apply to technology diffusion?",
    back: "In diffusion, adoption is slow at first because the technology is unfamiliar and users are uncertain. It then accelerates as knowledge, trust, and usage spread. Finally, diffusion slows as the market becomes saturated. This produces an S-shaped adoption path."
  },
  {
    id: 21,
    front: "Why is the diffusion of technology often slower than the diffusion of information?",
    back: "Information can spread quickly, but technology adoption often requires users to gain skills, change routines, or access complementary assets. A product may also be less useful without supporting goods or systems, such as cameras without film. This makes technology diffusion slower than simple awareness."
  },
  {
    id: 22,
    front: "What are the limits of using S-curves as a strategic tool?",
    back: "S-curves can guide managers by linking performance and investment over time, but they are imperfect. The true limits of a technology may be unknown, the curve may shift if components or markets change, and firms can switch too early or too late if they interpret the model too mechanically. It is a useful heuristic, not a precise forecasting tool."
  },
  {
    id: 23,
    front: "How are technological improvement and diffusion linked?",
    back: "Diffusion often speeds up when technological improvement raises performance and lowers price. As firms learn and move down the learning curve, products become better and cheaper, which encourages wider adoption. Improvement and diffusion therefore reinforce each other."
  },
  {
    id: 24,
    front: "What are Rogers' adopter categories?",
    back: "Rogers divides adopters into five groups: innovators (2.5%), early adopters (13.5%), early majority (34%), late majority (34%), and laggards (16%). Innovators are adventurous and tolerate uncertainty. Early adopters are influential opinion leaders. The early and late majority are more cautious mass-market users, while laggards adopt last and rely heavily on past experience."
  },
  {
    id: 25,
    front: "What does relative advantage mean in Rogers' model?",
    back: "Relative advantage is the degree to which an innovation is perceived as better than the product, service, or method it replaces. The greater the perceived improvement in performance, cost, convenience, or status, the faster adoption is likely to be."
  },
  {
    id: 26,
    front: "What does compatibility mean in Rogers' model?",
    back: "Compatibility is the extent to which an innovation fits users' existing values, experiences, needs, and sometimes technical systems. High compatibility reduces adjustment costs and uncertainty, making adoption more likely."
  },
  {
    id: 27,
    front: "What does complexity mean in Rogers' model?",
    back: "Complexity is the degree to which an innovation is perceived as difficult to understand or use. The more complex it seems, the slower adoption tends to be, because users face higher learning costs and more uncertainty."
  },
  {
    id: 28,
    front: "What does trialability mean in Rogers' model?",
    back: "Trialability is the extent to which users can experiment with an innovation on a limited basis before fully committing. High trialability reduces risk and uncertainty, so it tends to speed up adoption."
  },
  {
    id: 29,
    front: "What does observability mean in Rogers' model?",
    back: "Observability is the extent to which the results of an innovation are visible to others. When benefits can be easily seen, users learn socially from others' experiences, which tends to accelerate diffusion."
  },
  {
    id: 30,
    front: "What is the Utterback and Abernathy model of technology cycles?",
    back: "Utterback and Abernathy argue that technological change moves through two main phases. In the fluid phase, uncertainty is high and firms experiment with alternative product designs. In the specific phase, a dominant design has emerged, so firms focus more on efficiency, process improvement, and incremental refinement."
  },
  {
    id: 31,
    front: "What is the Anderson and Tushman model of technological change?",
    back: "Anderson and Tushman describe technological change as a cycle: a technological discontinuity triggers an era of ferment, then a dominant design emerges, followed by an era of incremental change. This model explains why industries alternate between experimentation and standardisation."
  },
  {
    id: 32,
    front: "What is a dominant design?",
    back: "A dominant design is the version of a product architecture that becomes the industry standard after a period of experimentation. It usually captures the features that best fit the mainstream market, but it is not always identical to the original breakthrough. Once it emerges, firms shift from exploring alternatives to refining the accepted design."
  },
  {
    id: 33,
    front: "What factors determine optimal entry timing into a new technology or market?",
    back: "Key factors include certainty about customer preferences, how much better the new technology is than the incumbent, availability of enabling technologies and complementary products, threat of competitive entry, potential for increasing returns, ability to absorb early losses, resources for accelerating adoption, and whether firm reputation reduces uncertainty."
  },
  {
    id: 34,
    front: "What are the main entry timing categories?",
    back: "Entry timing is commonly divided into first movers, early followers, and late entrants. First movers pioneer a new category. Early followers enter soon after, without being first. Late entrants arrive around or after mass-market penetration. The best position depends on market and technological conditions, not on being first by default."
  },
  {
    id: 35,
    front: "What are the main advantages of being a first mover?",
    back: "First movers may gain brand loyalty, technological leadership, preemption of scarce assets, buyer switching costs, and increasing returns advantages. These can create durable barriers if early entry helps the firm lock in customers, standards, distribution, or scale effects."
  },
  {
    id: 36,
    front: "What are the main disadvantages of being a first mover?",
    back: "First movers face high R&D costs, immature supply and distribution channels, missing complements and enabling technologies, and strong uncertainty about customer preferences. They also risk educating the market for later entrants that imitate at lower cost."
  },
  {
    id: 37,
    front: "What does the Suarez and Lanzolla framework analyse?",
    back: "Suarez and Lanzolla analyse entry timing by combining two variables: the pace of market evolution and the pace of technological evolution. Their framework shows that the value of moving first depends on whether markets and technologies are changing slowly or quickly."
  },
  {
    id: 38,
    front: "What does 'calm waters' mean in the Suarez and Lanzolla framework?",
    back: "Calm waters refers to slow market evolution and slow technological evolution. Early entrants have time to build production, distribution, and entry barriers. Late entrants find it harder to differentiate. This is the setting in which first-mover advantages are usually most durable."
  },
  {
    id: 39,
    front: "What does 'when the market leads' mean in the Suarez and Lanzolla framework?",
    back: "This quadrant describes fast market growth but slow technological change. Demand rises quickly, but followers can imitate with similar products, especially if patents are weak. First-mover advantages survive mainly if the pioneer invests heavily in marketing and brand-building."
  },
  {
    id: 40,
    front: "What does 'when the technology leads' mean in the Suarez and Lanzolla framework?",
    back: "This quadrant describes slow market uptake but fast technological change. Followers can improve on the pioneer's technology before demand fully develops. As a result, pioneers may earn little unless they keep investing strongly in R&D."
  },
  {
    id: 41,
    front: "What does 'rough waters' mean in the Suarez and Lanzolla framework?",
    back: "Rough waters refers to fast market evolution and fast technological change. Pioneers struggle because demand rises quickly while followers can leapfrog technologically. First-mover advantages are hard to sustain unless the pioneer invests heavily in both marketing and R&D."
  },
  {
    id: 42,
    front: "Why do increasing returns to adoption matter for entry timing?",
    back: "When increasing returns are strong, early adoption can create self-reinforcing advantages through scale, learning, network effects, or standards. In such markets, letting rivals move ahead can be dangerous because their lead may grow rather than shrink."
  },
  {
    id: 43,
    front: "Why does organisational structure matter for innovation?",
    back: "Structure shapes both the amount of innovation a firm can generate and how well it coordinates development. Some structures encourage creativity, experimentation, and flexibility, while others favour efficiency, control, and coherence. The key issue is balancing exploration with coordination."
  },
  {
    id: 44,
    front: "Why did Schumpeter argue that large firms may innovate more effectively?",
    back: "Schumpeter argued that large firms can access finance more easily, spread R&D costs over larger output, exploit economies of scale and learning, and undertake large or risky projects. This gives them resources that smaller firms may lack."
  },
  {
    id: 45,
    front: "Why might large firms struggle to innovate?",
    back: "Large firms may suffer from weaker managerial control over R&D, more bureaucracy, and stronger commitments to existing technologies. These factors can reduce flexibility and make the organisation less willing to back novel or disruptive ideas."
  },
  {
    id: 46,
    front: "Why can small firms be better at innovation?",
    back: "Small firms are often more flexible, entrepreneurial, and less constrained by bureaucracy. They can adapt faster and take risks more easily. However, they may lack the scale and resources needed for very costly or long-term innovation projects."
  },
  {
    id: 47,
    front: "What is formalisation, and how does it affect innovation?",
    back: "Formalisation is the use of rules and procedures to structure behaviour. It can improve oversight and consistency, but it may reduce flexibility and experimentation. High formalisation often supports control, while low formalisation tends to support creativity."
  },
  {
    id: 48,
    front: "What is standardisation, and how does it affect innovation?",
    back: "Standardisation means performing activities in a uniform way. It improves reliability and smooth execution, which can help efficiency. However, it may suppress novelty by narrowing how people work and think."
  },
  {
    id: 49,
    front: "What is centralisation, and what are its pros and cons for innovation?",
    back: "Centralisation means concentrating decision-making authority or activities in one place. It can improve alignment, reduce duplication, create economies of scale, and make firm-wide change easier. But it may ignore local knowledge, reduce responsiveness, and produce weaker fit with divisional or market needs."
  },
  {
    id: 50,
    front: "How is firm size different from firm structure in explaining innovation performance?",
    back: "Many effects blamed on large size are actually caused by structure. Large firms often use more formalisation and standardisation because they face oversight challenges. This means weak innovation performance may reflect organisational design rather than sheer scale."
  },
  {
    id: 51,
    front: "What is a loosely coupled organisational structure?",
    back: "A loosely coupled structure is one in which activities are not tightly integrated and coordination relies more on shared standards and objectives. It is often enabled by modular products. This structure supports flexibility, specialisation, and outsourcing, but it performs poorly when close coordination is essential."
  },
  {
    id: 52,
    front: "What are the main advantages and disadvantages of centralised R&D?",
    back: "Centralised R&D can create economies of scale and scope, reduce duplication, build a strong research culture, and attract top scientists. Its drawbacks include less internal competition, less variety of perspectives, distance from product-line responsibility, and a risk of becoming disconnected from business needs."
  },
  {
    id: 53,
    front: "What are common sources of innovation?",
    back: "Common sources include recombination, iterative search, analogy, inspiration, applying an idea in a new context, serendipity, and science. The key idea is that innovation does not come only from formal R&D; it can emerge from combining, adapting, or discovering ideas in different ways."
  },
  {
    id: 54,
    front: "What is organisational creativity?",
    back: "Organisational creativity depends not only on the creativity of individuals, but also on the social and contextual processes that shape how they interact. In other words, creative outcomes are influenced by structure, culture, incentives, and collaboration, not just talent."
  },
  {
    id: 55,
    front: "How can firms encourage creativity?",
    back: "Firms can encourage creativity through idea collection systems, suggestion schemes, creativity training, and cultures that support experimentation. The aim is to make idea generation easier without necessarily paying directly for every idea."
  },
  {
    id: 56,
    front: "How do firms typically choose innovation projects?",
    back: "Project selection can be informal or highly structured, and qualitative or quantitative. Most firms use multiple methods together because innovation projects differ in uncertainty, risk, and strategic value. No single method works best in all cases."
  },
  {
    id: 57,
    front: "What is capital rationing in innovation management?",
    back: "Capital rationing means firms face limited funds and resources, so they cannot support every project. They often set a fixed R&D budget and rank projects for funding. Budgets are commonly based on a percentage of last year's sales or on industry benchmarks."
  },
  {
    id: 58,
    front: "What is a stage-gate process?",
    back: "A stage-gate process is a structured product development system in which projects move through stages separated by go or kill decisions. Because time and cost increase at later stages, projects proceed only if they continue to look promising. The process can be tailored to firm needs."
  },
  {
    id: 59,
    front: "What is the typical flow of a stage-gate system?",
    back: "A typical stage-gate system runs from discovery and idea generation to idea screening, scoping, business case development, product development, testing and validation, launch, and post-launch review. Gates are checkpoints where managers decide whether the project should continue."
  },
  {
    id: 60,
    front: "Why should firms measure the new product development process?",
    back: "Measurement helps firms identify why projects succeed or fail, benchmark performance against rivals or past results, improve resource allocation, design compensation systems, and refine strategy. Using several metrics is important because any single measure can distort behaviour."
  },
  {
    id: 61,
    front: "What metrics are used to evaluate the NPD process?",
    back: "Common NPD process metrics include average cycle time, time to market, differences in cycle time across breakthrough, platform, and derivative projects, percentage of projects meeting deadlines, percentage staying within budget, and percentage resulting in completed products."
  },
  {
    id: 62,
    front: "What metrics are used to evaluate overall innovation performance?",
    back: "Common innovation performance metrics include return on innovation, percentage of projects achieving sales goals, percentage of revenue from products launched in the last five years, and the ratio of successful projects to the total project portfolio."
  },
  {
    id: 63,
    front: "What is the difference between closed and open innovation?",
    back: "Closed innovation assumes the firm generates, develops, and commercialises ideas internally. Open innovation rejects this self-contained model and allows ideas and technologies to move across the firm boundary, both inward and outward."
  },
  {
    id: 64,
    front: "What is Chesbrough's open innovation model?",
    back: "Chesbrough argues that firms should use external as well as internal ideas, collaborate with a wider set of actors, and use outside routes to commercialise internal technologies when appropriate. The boundary between the firm and its environment becomes porous rather than sealed."
  },
  {
    id: 65,
    front: "What are the main characteristics of open innovation?",
    back: "Open innovation involves two-way flows of ideas and technology. Firms can acquire knowledge from outside, and they can also sell, license, or spin out knowledge developed inside. The key feature is permeability of the firm boundary."
  },
  {
    id: 66,
    front: "What are the main advantages of open innovation?",
    back: "Open innovation can create value at more stages than just final product sales, for example through licensing or spin-outs. It also expands the pool of creative input by drawing on outside perspectives, reducing the limits of in-house thinking."
  },
  {
    id: 67,
    front: "What are the main forms of open innovation?",
    back: "Open innovation can be internal or external, competition-based or community-based. Examples include idea contests, open portals, and internal knowledge-sharing systems. The form chosen depends on where knowledge sits and how the firm wants to access it."
  },
  {
    id: 68,
    front: "Why might firms choose not to protect an innovation fully in an open system?",
    back: "Protection helps firms retain control and capture rents, but sometimes weaker protection can encourage wider adoption, external support, and eventual dominance. The strategic choice depends on whether exclusivity or diffusion creates more value."
  },
  {
    id: 69,
    front: "What is crowdsourcing in innovation management?",
    back: "Crowdsourcing means opening an innovation task to the public so that people voluntarily contribute ideas, solutions, or effort. Firms often use broker platforms such as InnoCentive, yet2.com, or TopCoder to access external problem-solvers."
  },
  {
    id: 70,
    front: "What is meant by 'markets for products' as a startup strategy?",
    back: "In markets for products, the startup commercialises the innovation itself. This usually requires strong appropriability, a clear value proposition, and complementary assets or the ability to build them. Profitability depends on imitation speed, incumbent response, and whether incumbents can cut prices aggressively."
  },
  {
    id: 71,
    front: "What is meant by 'markets for ideas' as a startup strategy?",
    back: "In markets for ideas, the startup collaborates with incumbents or others that can commercialise the technology. The main problem is negotiating the value of the idea, and the main risk is disclosing enough to prove value without losing control."
  },
  {
    id: 72,
    front: "What is the paradox of disclosure?",
    back: "The paradox of disclosure is that innovators must reveal enough information to convince buyers or partners of an idea's value, but that same disclosure may let others imitate, commercialise, or appropriate the idea without paying. The problem is most severe when intellectual property protection is weak."
  },
  {
    id: 73,
    front: "How can customers contribute to innovation?",
    back: "Customers can contribute because they often understand performance needs and minimum service requirements better than the firm. They may be involved directly on the NPD team, through beta testing, or as lead users."
  },
  {
    id: 74,
    front: "What are lead users, and why are they valuable?",
    back: "Lead users are customers who experience market needs earlier than the general market and benefit disproportionately from solutions. They are valuable because they often provide more forward-looking and useful input than average customers."
  },
  {
    id: 75,
    front: "How can suppliers contribute to innovation?",
    back: "Suppliers can improve design, cost, functionality, and development efficiency. They may participate on the NPD team or work as alliance partners. Their knowledge is especially useful when they control key components or production capabilities."
  }
];
