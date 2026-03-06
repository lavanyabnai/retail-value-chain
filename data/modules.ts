export interface Company {
  name: string;
  description: string;
}

export interface ImpactMetric {
  label: string;
  value: string;
  color: "green" | "blue" | "amber";
}

export interface AnalyticsTechnique {
  name: string;
  description: string;
}

export interface Module {
  id: number;
  text: string;
  isNew: boolean;
  domainLabel: string;
  subColLabel: string;
  description: string;
  analytics: AnalyticsTechnique[];
  companies: Company[];
  impact: ImpactMetric[];
  additionalContext?: string;
}

export interface SubCol {
  label: string;
}

export interface Domain {
  label: string;
  color: string;
  lightBg: string;
  borderColor: string;
  textColor: string;
  span: number;
  subCols: SubCol[];
}

export const DOMAINS: Domain[] = [
  {
    label: "Intelligent Merchandising",
    color: "#0369a1",
    lightBg: "#e0f2fe",
    borderColor: "#7dd3fc",
    textColor: "#0c4a6e",
    span: 2,
    subCols: [
      { label: "Assortment & Space Planning" },
      { label: "Merchandise Financial Planning" },
    ],
  },
  {
    label: "Dynamic Pricing & Promotions",
    color: "#0e7490",
    lightBg: "#cffafe",
    borderColor: "#67e8f9",
    textColor: "#164e63",
    span: 1,
    subCols: [{ label: "Pricing, Promotions & Markdowns" }],
  },
  {
    label: "Customer Engagement & Retail Media",
    color: "#1d4ed8",
    lightBg: "#dbeafe",
    borderColor: "#93c5fd",
    textColor: "#1e3a8a",
    span: 2,
    subCols: [
      { label: "Personalization & Loyalty" },
      { label: "Retail Media & Campaigns" },
    ],
  },
  {
    label: "Intelligent Store Operations",
    color: "#1e40af",
    lightBg: "#eff6ff",
    borderColor: "#bfdbfe",
    textColor: "#1e3a8a",
    span: 2,
    subCols: [
      { label: "Shelf Intelligence & Loss Prevention" },
      { label: "Workforce & Associate AI" },
    ],
  },
  {
    label: "Supply Chain & Fulfillment",
    color: "#1e3a8a",
    lightBg: "#eef2ff",
    borderColor: "#a5b4fc",
    textColor: "#312e81",
    span: 2,
    subCols: [
      { label: "Demand Sensing & Inventory" },
      { label: "Replenishment & Logistics" },
    ],
  },
  {
    label: "Unified Commerce",
    color: "#4338ca",
    lightBg: "#f5f3ff",
    borderColor: "#c4b5fd",
    textColor: "#3730a3",
    span: 1,
    subCols: [{ label: "Digital Commerce & Agentic AI" }],
  },
];

export const MODULES: Module[][] = [
  // ─── Col 0: Assortment & Space Planning ─────────────────────────────────
  [
    {
      id: 1,
      text: "AI-Driven Assortment Optimization",
      isNew: false,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Assortment & Space Planning",
      description:
        "AI-driven assortment optimization uses machine learning to determine the ideal product mix at the store, cluster, or channel level — balancing breadth vs. depth, minimizing redundancy within a category, and maximizing sales and margin per square foot. The system models demand transference (what shoppers substitute when a product is absent), loyalty to individual SKUs, and the incremental revenue each product adds to the assortment. At scale, it replaces manual rule-based ranging with localized, data-driven decisions updated continuously.",
      analytics: [
        { name: "Multinomial Logit (MNL) Demand Modelling", description: "Models substitution behaviour between products — the probability a shopper selects product A given the full assortment — enabling accurate demand transfer estimation when SKUs are added or removed." },
        { name: "Market Basket Analysis / Association Rules", description: "Mines transaction data to find products frequently purchased together, supporting assortment decisions that maximise basket size and cross-category pull." },
        { name: "Store Clustering (k-means / hierarchical)", description: "Groups stores by demographic profile, sales velocity, and shopper behaviour so assortment decisions are localised without requiring individual store-level models." },
        { name: "Mixed-Integer Linear Programming (MILP)", description: "Formulates assortment selection as a combinatorial optimisation problem with capacity, range size, and margin constraints, finding the globally optimal SKU set within those bounds." },
        { name: "Gradient Boosted Trees (LightGBM / XGBoost)", description: "Predicts product-level demand at store/cluster level, incorporating hundreds of features including seasonality, price position, competitor range, and regional demographics." },
      ],
      companies: [
        { name: "Oracle Retail", description: "Named a Leader in the IDC MarketScape 2025 for AI-Driven Retail Assortment Planning. Oracle Retail Assortment Planning Cloud Service uses ML to generate localised recommendations across thousands of stores." },
        { name: "Blue Yonder", description: "Offers Merchandise Financial Planning with embedded ML assortment analytics, used by Morrisons and H&M to reduce slow movers by 18–22%." },
        { name: "SymphonyAI Retail CPG", description: "CINDE AI platform uses advanced analytics for assortment, space, and promotion decisions. Deployed at Wm. Morrison and Southeastern Grocers." },
        { name: "RELEX Solutions", description: "Unified supply chain and retail planning platform combining demand forecasting with assortment-level inventory positioning, widely deployed across European grocery." },
        { name: "Celect (Nike acquisition)", description: "Pioneered probabilistic demand modelling for assortment; now powers Nike's assortment decisions across 1,000+ stores globally." },
      ],
      impact: [
        { label: "Sales lift from localised assortment", value: "4–8%", color: "green" },
        { label: "Reduction in slow-moving SKUs", value: "15–25%", color: "green" },
        { label: "Gross margin improvement", value: "2–4 pp", color: "blue" },
        { label: "Range productivity increase", value: "10–18%", color: "green" },
      ],
      additionalContext:
        "Gartner's 2024 Hype Cycle places AI Assortment Optimisation in the 'Slope of Enlightenment' — meaning adoption is accelerating and ROI is proven. The key frontier is moving from cluster-level to true store-individual recommendations updated weekly rather than seasonally.",
    },
    {
      id: 2,
      text: "AI Micro Space & Planogram Optimization",
      isNew: false,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Assortment & Space Planning",
      description:
        "Micro space optimisation uses AI to determine the precise shelf allocation, facings, and positioning for each product within a store fixture — translating strategic assortment decisions into executable planograms. Modern systems generate store-specific planograms at scale (thousands of stores simultaneously), incorporating demand data, physical constraints (shelf height, bay width), in-store logistics (replenishment frequency), and consumer decision-tree insights. The goal is maximising shelf productivity while ensuring on-shelf availability.",
      analytics: [
        { name: "Space Elasticity Modelling", description: "Quantifies the incremental sales generated by adding one additional facing to each product, enabling optimal reallocation of limited shelf space to highest-ROI SKUs." },
        { name: "Category Decision Tree (CDT) Analysis", description: "Structures shopper decision logic (e.g., Flavor → Size → Brand) to ensure planogram sequencing reflects how shoppers navigate the category." },
        { name: "Heuristic & Metaheuristic Optimisation (Genetic Algorithms, Simulated Annealing)", description: "Solves the NP-hard planogram generation problem for large categories by searching the solution space efficiently for near-optimal fixture layouts." },
        { name: "Computer Vision (fixture audit)", description: "Used in conjunction with shelf cameras or robot-captured images to audit compliance between the AI-generated planogram and the actual shelf reality." },
        { name: "Linear Programming for Facing Allocation", description: "Allocates facings across products subject to space, velocity, and service-level constraints, maximising projected category revenue per linear metre." },
      ],
      companies: [
        { name: "Blue Yonder", description: "ML-driven planogram generation launched in 2024. Automates planogram creation at scale, reducing the manual effort of category management teams by up to 70%." },
        { name: "RELEX Solutions", description: "Floor Planning module integrates demand forecasts directly into space allocation, ensuring planograms reflect forward-looking velocity rather than historical sales alone." },
        { name: "Symphony Gold (now SymphonyAI)", description: "Space Planning solution used by over 100 retailers globally, with AI-recommended facings and fixture-level optimisation." },
        { name: "Dematic (KION)", description: "Integrates planogram data with picking and replenishment systems to align back-of-store operations with shelf layout decisions." },
        { name: "Focal Systems", description: "Combines shelf cameras with AI to generate real-time planogram compliance scores, automatically triggering re-merchandising tasks for associates." },
      ],
      impact: [
        { label: "On-shelf availability improvement", value: "3–6%", color: "green" },
        { label: "Category revenue per linear metre", value: "+8–14%", color: "green" },
        { label: "Planogram creation time reduction", value: "60–75%", color: "blue" },
        { label: "Out-of-stock reduction", value: "15–30%", color: "green" },
      ],
    },
    {
      id: 3,
      text: "GenAI Trend Sensing & Product Design",
      isNew: true,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Assortment & Space Planning",
      description:
        "GenAI trend sensing uses large language models and multimodal AI to continuously scan social media, runway shows, search trends, micro-influencer content, and consumer review data to detect emerging trends weeks or months before they appear in sales data. The insights feed directly into product design tools, enabling designers and merchants to create AI-assisted concepts, colourways, and silhouettes grounded in real-time consumer demand signals. This collapses the traditional 12–18 month design-to-shelf cycle.",
      analytics: [
        { name: "Large Language Models (LLMs) for Social Listening", description: "GPT-class models process millions of social posts, blog articles, and influencer content to extract emerging aesthetic, ingredient, or style signals not yet reflected in sales data." },
        { name: "Multimodal Vision-Language Models (VLMs)", description: "Analyse images and video at scale — TikTok clips, Instagram posts, Pinterest boards — to identify visual trend signals and translate them into product design briefs." },
        { name: "Time-Series Trend Forecasting (Signal Decomposition)", description: "Separates genuine long-cycle trends from short-cycle fads using Fourier decomposition and wavelet analysis, preventing over-investment in transient micro-trends." },
        { name: "NLP Topic Modelling (BERTopic / LDA)", description: "Clusters consumer language around specific product attributes (texture, format, occasion) to identify the vocabulary of emerging demand." },
        { name: "Generative Diffusion Models (product concept generation)", description: "Stable Diffusion and custom fine-tuned models generate initial product concept visuals, colourway variants, and mood boards for design team review." },
      ],
      companies: [
        { name: "Zara / Inditex", description: "Proprietary 'Style Genesis' AI system cuts design-to-store cycle to 2–3 weeks. AI analyses social signals and customer feedback at 2,000+ stores nightly to update design priorities." },
        { name: "Heuritech", description: "B2B AI platform that forecasts fashion trends 12 months ahead by analysing 3M+ social images daily. Clients include LVMH, Lacoste, and Adidas." },
        { name: "EDITED", description: "Retail intelligence platform combining trend sensing with competitor product and pricing data. Used by 800+ brands including H&M and Target." },
        { name: "Browzwear", description: "3D fashion design platform integrating AI-generated trend insights with digital prototyping, enabling zero-sample design-to-production workflows." },
        { name: "Amazon (Project Hazel)", description: "Using GenAI to generate product design briefs for Amazon Basics and private label ranges based on customer review sentiment and search trend analysis." },
      ],
      impact: [
        { label: "Design-to-shelf cycle reduction", value: "50–75%", color: "green" },
        { label: "Trend hit rate improvement", value: "20–35%", color: "green" },
        { label: "Markdown reduction on seasonal ranges", value: "8–15%", color: "blue" },
        { label: "Sample development cost reduction", value: "30–50%", color: "amber" },
      ],
      additionalContext:
        "Forrester's APAC NRF 2025 report identified GenAI in product design as the single highest-potential emerging use case in fashion retail. The convergence of VLMs, generative image AI, and 3D digital prototyping tools is making 'design by data' commercially viable for the first time.",
    },
    {
      id: 4,
      text: "Category Decision Tree (CDT) Analysis",
      isNew: false,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Assortment & Space Planning",
      description:
        "A Category Decision Tree (CDT) maps the sequential hierarchy of attributes shoppers use when navigating a category — for example in a snacks aisle: Format → Occasion → Flavour → Brand → Size. Accurate CDTs ensure that planogram adjacencies and shelf architecture reflect how shoppers actually shop, not just how retailers traditionally segment product. AI-driven CDT analysis uses transaction data, loyalty card data, and eye-tracking research to build empirically validated decision trees at category and sub-category level.",
      analytics: [
        { name: "Association Rule Mining (Apriori / FP-Growth)", description: "Mines the sequential product selection patterns in transaction data to infer attribute priority order in shoppers' decision-making process." },
        { name: "Conjoint Analysis", description: "Survey-based preference measurement technique that decomposes consumer utility by attribute to validate and weight CDT nodes empirically." },
        { name: "Decision Tree Classification (CART)", description: "Builds predictive models of product selection from shopper panel data, providing statistically grounded CDT hierarchies that can be validated against holdout data." },
        { name: "Shopper Journey Analytics (eye-tracking + path analysis)", description: "Physical in-store research combined with heatmapping to validate CDT assumptions with observed shopper behaviour." },
      ],
      companies: [
        { name: "dunnhumby", description: "Shopper science leader (Tesco spin-out) pioneering data-driven CDT development using loyalty card transaction data across 100M+ shoppers." },
        { name: "Nielsen IQ", description: "Category management consulting and software incorporating CDT analysis into store layout and assortment recommendations for FMCG manufacturers and retailers." },
        { name: "Circana (IRI + NPD)", description: "Category intelligence platform with CDT modeling across food, drug, and mass channels. Used by 95 of the top 100 CPG manufacturers." },
        { name: "Kantar", description: "FMCG insights and analytics business offering shopper-validated CDT development as part of category management consultancy." },
      ],
      impact: [
        { label: "Category conversion rate improvement", value: "5–12%", color: "green" },
        { label: "Basket size increase", value: "3–7%", color: "green" },
        { label: "Shopper satisfaction scores", value: "+15–20%", color: "blue" },
        { label: "Category review cycle time", value: "-40%", color: "amber" },
      ],
    },
  ],

  // ─── Col 1: Merchandise Financial Planning ────────────────────────────────
  [
    {
      id: 5,
      text: "AI-Enhanced Merchandise Financial Planning",
      isNew: false,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Merchandise Financial Planning",
      description:
        "Merchandise Financial Planning (MFP) sets the financial framework for buying — translating strategic plans into budgets for open-to-buy, GMROI targets, and markdown allowances at department, category, and season level. AI enhances MFP by continuously reconciling top-down financial plans with bottom-up demand forecasts, identifying variance risks before they materialise, and recommending corrective actions. Modern AI-driven MFP eliminates the manual reconciliation that historically consumed 60–70% of planners' time.",
      analytics: [
        { name: "Hierarchical Demand Forecasting (bottom-up / top-down reconciliation)", description: "Forecasts are generated at the SKU level and aggregated upward to department/category, then reconciled with top-down financial targets using constraint-based optimisation." },
        { name: "Bayesian Updating", description: "Updates financial plan forecasts as in-season actuals arrive, continuously recalibrating open-to-buy and markdown projections without requiring full model retraining." },
        { name: "Scenario Planning (Monte Carlo Simulation)", description: "Simulates thousands of possible season outcomes under different demand, markdown, and logistics scenarios to quantify financial risk and set contingency budgets." },
        { name: "AI Agent-Based Plan Execution", description: "AI agents embedded in planning platforms monitor KPI drift in real-time and surface prioritised corrective actions to planners, reducing response lag from weeks to hours." },
      ],
      companies: [
        { name: "Oracle Retail", description: "Oracle Retail Merchandise Financial Planning Cloud Service is used by over 500 retailers globally. Added embedded AI agents for anomaly detection and corrective action recommendation in 2024." },
        { name: "Blue Yonder", description: "MFP platform with ML-driven forecasting integration, enabling in-season plan updates triggered by demand signals rather than manual planner reviews." },
        { name: "Anaplan", description: "Enterprise planning platform widely adopted for retail MFP due to its connected planning model, linking financial plans with supply chain and operational plans." },
        { name: "SAP Retail", description: "SAP S/4HANA for Retail integrates MFP with ERP financials, enabling near-real-time reconciliation of financial plans with operational data." },
      ],
      impact: [
        { label: "Planner productivity improvement", value: "35–50%", color: "green" },
        { label: "Markdown rate reduction", value: "2–5 pp", color: "green" },
        { label: "Inventory turn improvement", value: "10–20%", color: "blue" },
        { label: "GMROI improvement", value: "8–15%", color: "green" },
      ],
    },
    {
      id: 6,
      text: "Open-to-Buy Optimization",
      isNew: false,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Merchandise Financial Planning",
      description:
        "Open-to-Buy (OTB) is the inventory purchase budget available in a given period — the financial headroom to procure new stock without over-investing in inventory. AI-driven OTB optimisation dynamically updates purchase budgets based on real-time sell-through rates, inventory cover projections, and forward demand forecasts, replacing the static spreadsheet-driven process that historically locked buyers into decisions made months in advance.",
      analytics: [
        { name: "Inventory Cover Modelling", description: "Projects weeks-of-cover for each category/department based on current stock, on-order quantities, and ML demand forecasts, identifying OTB headroom dynamically." },
        { name: "MILP for Budget Allocation", description: "Formulates OTB allocation as a constrained optimisation problem: maximise expected contribution margin subject to inventory, cash flow, and supplier constraints." },
        { name: "Rolling Forecast (exponential smoothing / ARIMA)", description: "Generates rolling 12-week demand forecasts updated weekly, providing the demand signal that OTB calculations are anchored to." },
        { name: "Sensitivity Analysis", description: "Quantifies the financial impact of OTB decisions under optimistic, base, and pessimistic demand scenarios to guide buyer risk management." },
      ],
      companies: [
        { name: "Island Pacific", description: "Specialised retail MFP and OTB platform used by specialty apparel and footwear retailers. Strong in fashion with open-to-buy linked to trend analytics." },
        { name: "Aptos (formerly Epicor Retail)", description: "End-to-end retail technology including OTB planning modules integrated with POS, inventory, and ERP data." },
        { name: "Manthan Systems", description: "AI-first retail analytics platform offering dynamic OTB recommendations for specialty and value retailers across South and Southeast Asia." },
        { name: "Toolio", description: "Modern cloud-native MFP platform built for D2C and omnichannel brands, with OTB tools designed for non-enterprise retailers moving off spreadsheets." },
      ],
      impact: [
        { label: "Overstock reduction", value: "12–22%", color: "green" },
        { label: "In-season buy accuracy", value: "+18–30%", color: "green" },
        { label: "Cash flow improvement", value: "5–10%", color: "blue" },
        { label: "End-of-season clearance rate", value: "-15–25%", color: "amber" },
      ],
    },
    {
      id: 7,
      text: "In-Season Trading & Allocation AI",
      isNew: false,
      domainLabel: "Intelligent Merchandising",
      subColLabel: "Merchandise Financial Planning",
      description:
        "In-season trading analytics continuously monitors sell-through performance against plan and recommends real-time inventory reallocation — moving stock from under-performing stores to over-performing ones before the margin opportunity is lost. AI-driven allocation replaces the weekly manual review cycle with continuous monitoring and automated reallocation recommendations, allowing retailers to act on emerging demand signals in hours rather than weeks.",
      analytics: [
        { name: "Sell-Through Forecasting (LightGBM / Random Forest)", description: "Predicts end-of-season sell-through probability for each SKU-location combination, flagging at-risk inventory before markdown thresholds are breached." },
        { name: "Network Flow Optimisation", description: "Models inter-store and DC-to-store stock transfer decisions as a minimum-cost flow problem, balancing transfer costs against inventory cover improvement." },
        { name: "Reinforcement Learning for Markdown Timing", description: "Trains agents to determine the optimal markdown timing and depth to maximise total margin across the remaining selling period, accounting for the sell-through acceleration effect of promotions." },
        { name: "Anomaly Detection (statistical process control)", description: "Flags stores or SKUs deviating significantly from plan sell-through, triggering allocation reviews before problems compound." },
      ],
      companies: [
        { name: "Allocate (now part of JustEnough / RELEX)", description: "Specialised allocation optimisation engine for fashion and specialty retail. Acquired by RELEX to integrate with their unified planning platform." },
        { name: "o9 Solutions", description: "AI-powered integrated business planning platform with in-season trading dashboards and exception-based trading alerts deployed at Nike, Adidas, and H&M." },
        { name: "SAS Retail Analytics", description: "In-season inventory optimisation capability combining markdown timing, allocation, and promotional planning in a single ML-driven platform." },
        { name: "7thonline", description: "Specialised AI allocation platform for fashion retail with real-time sell-through monitoring and automated inter-store transfer recommendations." },
      ],
      impact: [
        { label: "Full-price sell-through improvement", value: "4–9%", color: "green" },
        { label: "Inter-season markdown reduction", value: "10–20%", color: "green" },
        { label: "Stock transfer decision speed", value: "10x faster", color: "blue" },
        { label: "Lost sales from stock-outs", value: "-20–35%", color: "green" },
      ],
    },
  ],

  // ─── Col 2: Pricing, Promotions & Markdowns ───────────────────────────────
  [
    {
      id: 8,
      text: "AI Lifecycle Price Optimization (UPPMO)",
      isNew: false,
      domainLabel: "Dynamic Pricing & Promotions",
      subColLabel: "Pricing, Promotions & Markdowns",
      description:
        "Unified Price, Promotion & Markdown Optimisation (UPPMO) — Gartner's formal market category — uses AI to manage the full price lifecycle of a product: base price setting, promotional pricing, and end-of-season markdowns, within a single integrated system. Deep learning models estimate price elasticity at the SKU-store level, competitive price sensitivity, and cross-item price effects, enabling retailers to set prices that maximise category margin rather than relying on static cost-plus rules or manual comp-shopping.",
      analytics: [
        { name: "Deep Learning Price Elasticity (product-level)", description: "Neural networks trained on billions of transactions estimate own-price, cross-price, and promotional elasticity for each SKU-store combination, capturing non-linear demand responses unavailable to traditional regression." },
        { name: "Reinforcement Learning for Dynamic Pricing", description: "RL agents learn pricing policies that maximise long-term margin, accounting for competitive response, demand seasonality, and customer price perception across thousands of price-change decisions daily." },
        { name: "Competitive Price Intelligence (web scraping + NLP)", description: "Automated competitive price monitoring from competitor websites and marketplaces, feeding real-time relative price position data into pricing models." },
        { name: "Price Corridor & Rule Constraint Engine", description: "Implements business rules (zone pricing, legal constraints, vendor agreements) as hard constraints within the optimisation, ensuring AI recommendations remain commercially executable." },
      ],
      companies: [
        { name: "Revionics (Aptos)", description: "IDC MarketScape Leader for Retail Price Optimisation. Their deep learning platform trains on 10B+ transactions and 20+ contextual variables. Deployed at Southeastern Grocers and Loblaw." },
        { name: "Competera", description: "Named a Representative Vendor in Gartner's 2024 Market Guide for UPPMO. AI pricing platform claiming 6% average profit recovery and 90% reduction in repricing time." },
        { name: "RELEX Solutions", description: "Launched AI-driven price optimisation capabilities in December 2023, integrating pricing with demand forecasting and promotional planning in a unified platform." },
        { name: "Invent Analytics (invent.ai)", description: "AI-native price, promotion, and markdown optimisation. Claims average 2.4% revenue increase and 1.8% margin improvement for grocery clients." },
        { name: "Pricer", description: "Electronic Shelf Label leader enabling instant price execution at scale. Gartner recognised Pricer in their 2024 Market Guide for Retail Unified Price Optimisation." },
      ],
      impact: [
        { label: "Revenue improvement", value: "2–5%", color: "green" },
        { label: "Gross margin improvement", value: "1–3 pp", color: "green" },
        { label: "Repricing decision time", value: "90% faster", color: "blue" },
        { label: "Average profit recovery", value: "4–8%", color: "green" },
      ],
      additionalContext:
        "Gartner's UPPMO framework formally recognises that managing base, promotional, and markdown pricing as three separate systems creates suboptimal outcomes. The integrated approach prevents scenarios where promotional pricing destroys the base price architecture or where markdown timing conflicts with upcoming promotions.",
    },
    {
      id: 9,
      text: "AI Promotion Planning & ROI Simulation",
      isNew: false,
      domainLabel: "Dynamic Pricing & Promotions",
      subColLabel: "Pricing, Promotions & Markdowns",
      description:
        "AI promotion planning optimises the promotional calendar — which products to promote, at what depth, in which vehicles (TPR, FSI, display, digital coupon), at what frequency, and in which stores. It models the full P&L impact of each promotion: baseline uplift, cannibalisation of other SKUs, pantry-loading (customer stock-up behaviour suppressing post-promo demand), and competitor promotional response, enabling planners to select only promotions with positive net ROI.",
      analytics: [
        { name: "Promotion Uplift Modelling (causal inference / DiD)", description: "Difference-in-differences and synthetic control methods isolate the true incremental sales caused by a promotion from baseline trend and seasonal effects." },
        { name: "Cannibalisation & Halo Effect Modelling", description: "Quantifies how a promoted item steals sales from other products in the category (cannibalisation) and drives sales of complementary items (halo), providing a net category P&L view." },
        { name: "Pantry Loading / Post-Promo Dip Correction", description: "ARIMA and state-space models identify the post-promotion demand dip caused by shoppers stocking up during events, adjusting forward forecasts accordingly." },
        { name: "Multi-Touch Attribution Modelling", description: "Attributes sales outcomes to specific promotional vehicles (email, circulars, digital display, in-store) using machine learning on customer journey data." },
        { name: "Linear Programming for Calendar Optimisation", description: "Optimises the promotional calendar under vendor funding, frequency, and margin constraints to maximise total promotional ROI across the season." },
      ],
      companies: [
        { name: "Oracle Retail", description: "IDC MarketScape Leader for Worldwide Retail Promotions Management 2024–2025. Promotion Optimisation and Planning integrates with assortment, pricing, and space planning." },
        { name: "Revionics (Aptos)", description: "IDC MarketScape Leader for Promotions Management. Provides AI-driven promotion effectiveness scoring and calendar simulation." },
        { name: "Periscope by McKinsey", description: "Advanced analytics for commercial excellence including promotional ROI simulation, deployed at major European grocery retailers." },
        { name: "Nielsen IQ (Byzzer)", description: "Promotion measurement and simulation tools for FMCG manufacturers and retailers. Industry standard for promotional effectiveness measurement." },
        { name: "Kantar", description: "Prism promotions optimisation platform combining shopper research with transaction data modelling for net ROI simulation." },
      ],
      impact: [
        { label: "Promotional ROI improvement", value: "15–30%", color: "green" },
        { label: "Unprofitable promotions eliminated", value: "20–40%", color: "green" },
        { label: "Vendor negotiation leverage", value: "+25–35%", color: "blue" },
        { label: "Volume accuracy of promo forecasts", value: "+30%", color: "blue" },
      ],
    },
    {
      id: 10,
      text: "AI Markdown Optimization",
      isNew: true,
      domainLabel: "Dynamic Pricing & Promotions",
      subColLabel: "Pricing, Promotions & Markdowns",
      description:
        "AI markdown optimisation determines the optimal timing, depth, and sequence of price reductions for end-of-life, seasonal, or excess inventory — maximising recovered revenue while clearing stock by the target date. Traditional markdown management relies on calendar-driven rules (50% off 4 weeks before season end). AI systems model the demand-price relationship dynamically, learning how aggressively to markdown based on current sell-through trajectory, remaining weeks, and the risk of not clearing.",
      analytics: [
        { name: "Reinforcement Learning (RL) Markdown Agents", description: "RL agents learn markdown policies through simulation, discovering pricing sequences that maximise total revenue given a clearance deadline. Each markdown decision considers remaining inventory, price sensitivity, and time horizon." },
        { name: "Survival Analysis (time-to-zero-inventory modelling)", description: "Estimates the probability that current inventory clears by the target date under different markdown trajectories, enabling risk-adjusted pricing decisions." },
        { name: "Price-Response Function Estimation", description: "Regression and neural network models estimate the demand uplift from each incremental markdown, enabling calibrated price reductions that avoid unnecessary margin sacrifice." },
        { name: "Multi-SKU Portfolio Markdown Optimisation", description: "Optimises markdown decisions across an entire category simultaneously, accounting for cross-price elasticity so that aggressively marking down one item doesn't cannibalise full-price items." },
      ],
      companies: [
        { name: "Invent Analytics", description: "AI-native markdown optimisation claiming average 6% improvement in markdown recovery and 90% reduction in human intervention. Live with major US and European grocery and apparel retailers." },
        { name: "Heuritech", description: "Integrates trend sensing into markdown timing, allowing fashion retailers to accelerate markdowns on styles showing social signal decay." },
        { name: "Impact Analytics (formerly ThinkAnalytics Retail)", description: "Markdown optimisation within their AI platform suite, targeting specialty and department store retailers." },
        { name: "Synaptic AI (now part of RELEX)", description: "Clearance and markdown optimisation for grocery perishables and fashion, optimising markdown sequences within RELEX's unified planning platform." },
      ],
      impact: [
        { label: "Markdown recovery improvement", value: "5–10%", color: "green" },
        { label: "End-of-season stock residual reduction", value: "20–35%", color: "green" },
        { label: "Gross margin recovery on clearance", value: "2–4 pp", color: "blue" },
        { label: "Markdown decision automation", value: "80–90%", color: "amber" },
      ],
    },
    {
      id: 11,
      text: "Electronic Shelf Label (ESL) Integration",
      isNew: true,
      domainLabel: "Dynamic Pricing & Promotions",
      subColLabel: "Pricing, Promotions & Markdowns",
      description:
        "Electronic Shelf Labels (ESLs) are digital price displays replacing paper shelf edge labels, enabling instant, centralised price changes across all shelves simultaneously via wireless communication. Integrated with AI pricing and promotion systems, ESLs turn pricing decisions into executable actions within seconds rather than days — enabling dynamic intraday pricing, instant promotional activation, and real-time markdown execution. The combination of AI pricing optimisation with ESL execution closes the loop between pricing decision and retail reality.",
      analytics: [
        { name: "Real-Time Price Propagation Algorithms", description: "Distributed update protocols pushing price changes from the AI pricing engine to thousands of ESL devices simultaneously, ensuring price consistency across all touchpoints within minutes." },
        { name: "Time-of-Day Demand Elasticity Modelling", description: "Models how price sensitivity varies by hour of day (e.g., peak lunch demand in grocery), enabling AI-driven intraday pricing where legally permitted." },
        { name: "ESL Fleet Management Analytics", description: "Monitoring algorithms tracking battery life, signal strength, and update success rates across ESL fleets of 100,000+ devices, predictively identifying maintenance needs." },
      ],
      companies: [
        { name: "Pricer", description: "Global ESL market leader with 500M+ ESL units deployed. Pricer Plaza platform enables AI-driven price updates from promotion/pricing engines in real-time." },
        { name: "SES-imagotag (VusionGroup)", description: "Largest ESL vendor globally, with VUSION platform integrating with Oracle, SAP, and Blue Yonder pricing systems. Deployed at 25,000+ stores worldwide." },
        { name: "Hanshow", description: "Fast-growing ESL vendor with AI-native integration, strong in Asia-Pacific. Integrates with JD Retail and Alibaba New Retail ecosystems." },
        { name: "Displaydata", description: "Premium ESL solution with full-colour displays, used by UK and European grocery retailers for promotional theatre at shelf edge." },
      ],
      impact: [
        { label: "Price change execution time", value: "Days → Minutes", color: "blue" },
        { label: "Pricing labour cost reduction", value: "60–80%", color: "green" },
        { label: "Price accuracy improvement", value: "99.9%+", color: "green" },
        { label: "Dynamic pricing revenue uplift", value: "1–3%", color: "amber" },
      ],
    },
  ],

  // ─── Col 3: Personalization & Loyalty ─────────────────────────────────────
  [
    {
      id: 12,
      text: "AI Hyper-Personalization Engine",
      isNew: false,
      domainLabel: "Customer Engagement & Retail Media",
      subColLabel: "Personalization & Loyalty",
      description:
        "AI hyper-personalisation moves beyond segment-of-one marketing to real-time, context-aware offer and content decisioning triggered at every touchpoint — email, app push, web, in-store, and at checkout. A unified customer profile combining transaction history, browsing behaviour, loyalty data, and real-time context signals feeds a next-best-action engine that selects the optimal message, product recommendation, and offer for each individual at the moment of highest propensity to act.",
      analytics: [
        { name: "Collaborative Filtering & Matrix Factorisation", description: "Product recommendation models (like Amazon's item-item CF) identify 'customers like you also bought' patterns from billions of transactions to personalise product discovery." },
        { name: "Contextual Multi-Armed Bandits (Exploration-Exploitation)", description: "Real-time ML decisioning framework that learns which offer/message works best for each customer segment while continuously exploring new personalisation strategies." },
        { name: "Customer Lifetime Value (CLV) Modelling", description: "Predicts each customer's future revenue and profit potential, enabling personalisation investments to be prioritised toward highest-CLV segments." },
        { name: "Propensity Scoring (XGBoost / Neural Networks)", description: "Estimates each customer's probability of purchasing, churning, or responding to a specific offer, enabling triggered communications at optimal moments." },
        { name: "LLMs for Personalised Content Generation", description: "GPT-class models generate personalised email subject lines, push notifications, and product descriptions in each customer's preferred language and tone." },
      ],
      companies: [
        { name: "Salesforce Einstein Personalization", description: "AI-powered personalisation engine integrated with Commerce Cloud, Marketing Cloud, and CDP. Used by 150,000+ businesses. GenAI personalised content reached GA in 2024." },
        { name: "Dynamic Yield (Mastercard acquisition)", description: "Real-time personalisation platform used by McDonald's, IKEA, and Sephora. Powers product recommendations, A/B testing, and triggered offers across 400+ enterprise clients." },
        { name: "Adobe Real-Time CDP + Journey Optimizer", description: "Enterprise CDP and personalisation suite combining real-time customer profiles with AI-driven journey orchestration. Used by major fashion and grocery retailers." },
        { name: "Bloomreach", description: "Commerce Experience Platform with AI search and personalisation. Used by Bosch, Puma, and Marks & Spencer for category-level personalised merchandising." },
        { name: "Insider", description: "Customer experience and personalisation platform strongest in fashion and beauty ecommerce. Claims 45% average conversion rate improvement across client base." },
      ],
      impact: [
        { label: "Email click-through rate improvement", value: "40–60%", color: "green" },
        { label: "Conversion rate uplift", value: "15–45%", color: "green" },
        { label: "Average order value increase", value: "10–25%", color: "blue" },
        { label: "Customer churn reduction", value: "10–20%", color: "green" },
      ],
    },
    {
      id: 13,
      text: "AI-Powered Loyalty Management",
      isNew: false,
      domainLabel: "Customer Engagement & Retail Media",
      subColLabel: "Personalization & Loyalty",
      description:
        "Modern AI-driven loyalty platforms move beyond points-and-tiers to predictive, personalised engagement programmes that anticipate each customer's preferred reward type, redemption timing, and engagement channel. AI models identify early churn signals, trigger win-back journeys before customers defect, and optimise reward economics — ensuring programme profitability while maximising perceived value for members.",
      analytics: [
        { name: "Churn Prediction (survival models / gradient boosting)", description: "Identifies customers at risk of lapsing 30–90 days before defection occurs, enabling proactive re-engagement offers while customers are still engaged." },
        { name: "RFM (Recency-Frequency-Monetary) Segmentation with ML Extension", description: "Extends traditional RFM segmentation with ML clustering to identify micro-segments with distinct engagement and reward preferences for hyper-targeted loyalty mechanics." },
        { name: "Reward Sensitivity Modelling", description: "Models each customer's incremental purchase behaviour in response to different reward types (instant discount, points, exclusive access), enabling cost-effective reward personalisation." },
        { name: "Gamification Optimisation (engagement science)", description: "A/B and multi-armed bandit testing of gamification mechanics (challenges, streaks, badges) to identify what drives engagement without reducing programme profitability." },
      ],
      companies: [
        { name: "SAP Loyalty Management Cloud", description: "AI-enhanced loyalty platform launched at NRF 2025 with ML-driven churn prediction, personalised reward offers, and loyalty economics dashboards." },
        { name: "Epsilon", description: "Data-driven loyalty and CRM platform used by Walgreens (myWalgreens), ExxonMobil, and 7-Eleven. Processes 2.5B+ transactions monthly." },
        { name: "Annex Cloud", description: "Enterprise loyalty platform with AI-powered segmentation and personalised reward recommendations. Strong in specialty retail and B2B2C." },
        { name: "Punchh (Par Technology)", description: "Restaurant and convenience retail loyalty AI platform. Uses ML to optimise offer targeting and programme mechanics across 200+ brands." },
        { name: "Brierley (Capgemini)", description: "Loyalty strategy and technology consultancy that delivered Marriott Bonvoy and Taco Bell Rewards, integrating predictive analytics into programme design." },
      ],
      impact: [
        { label: "Member retention improvement", value: "10–25%", color: "green" },
        { label: "Loyal customer spend uplift", value: "15–35%", color: "green" },
        { label: "Programme liability reduction", value: "8–15%", color: "blue" },
        { label: "Churn detection lead time", value: "30–90 days", color: "amber" },
      ],
    },
    {
      id: 14,
      text: "Next-Best-Action & Offer Engine",
      isNew: false,
      domainLabel: "Customer Engagement & Retail Media",
      subColLabel: "Personalization & Loyalty",
      description:
        "A Next-Best-Action (NBA) engine is the real-time decisioning hub that determines the single most commercially and experientially optimal action to take for each customer at each moment across all channels. Unlike batch-campaign marketing, NBA engines operate in milliseconds, evaluating hundreds of possible actions (recommend, upsell, retain, reward, educate) and selecting the one that maximises a defined objective — typically long-term CLV — subject to channel and frequency constraints.",
      analytics: [
        { name: "Decision Optimisation (Markov Decision Processes)", description: "Models the customer interaction as a sequential decision problem, selecting actions that maximise expected long-term customer value rather than immediate conversion." },
        { name: "Multi-Objective Optimisation", description: "Balances competing objectives (short-term revenue vs. CLV vs. programme costs vs. customer experience) within a Pareto-optimal action selection framework." },
        { name: "Real-Time Feature Engineering (stream processing)", description: "Apache Kafka / Flink pipelines process clickstream, in-store, and transaction data in real-time to update customer context features within sub-second latency for NBA decisioning." },
        { name: "Propensity Model Ensemble", description: "Combines outputs from multiple ML models (purchase propensity, churn risk, category affinity, brand preference) in a weighted scoring framework to rank available actions." },
      ],
      companies: [
        { name: "Pega Customer Decision Hub", description: "Market-leading NBA platform with real-time AI decisioning across all channels. Deployed at Vodafone, American Express, and several major grocery retailers." },
        { name: "Salesforce Einstein Next Best Action", description: "Integrated NBA capability within Salesforce platform, enabling real-time offer and recommendation triggers within existing CRM and commerce workflows." },
        { name: "SAS Real-Time Decision Manager", description: "Enterprise decisioning platform with sophisticated multi-objective optimisation. Strong in financial services and retail banking, increasingly adopted by grocery retailers." },
        { name: "Braze", description: "Customer engagement platform combining NBA logic with cross-channel message orchestration. Widely used in DTC fashion and beauty retail." },
      ],
      impact: [
        { label: "Marketing ROI improvement", value: "20–40%", color: "green" },
        { label: "Customer response rate uplift", value: "25–50%", color: "green" },
        { label: "Marketing spend efficiency", value: "+30%", color: "blue" },
        { label: "Customer experience score (NPS)", value: "+10–20 pts", color: "amber" },
      ],
    },
  ],

  // ─── Col 4: Retail Media & Campaigns ─────────────────────────────────────
  [
    {
      id: 15,
      text: "Retail Media Network (RMN) Platform",
      isNew: true,
      domainLabel: "Customer Engagement & Retail Media",
      subColLabel: "Retail Media & Campaigns",
      description:
        "Retail Media Networks (RMNs) allow retailers to monetise their owned digital and physical touchpoints — website, app, in-store screens, and loyalty data — by selling advertising inventory to brand and CPG partners. RMNs are the fastest-growing segment in digital advertising: US retail media ad spend is projected at $60B+ in 2025, with in-store digital media growing at 45.5% YoY. The business model transforms the retailer from a product distributor to an advertising platform, creating a high-margin revenue stream from first-party shopper data.",
      analytics: [
        { name: "Audience Segmentation & Targeting (propensity + lookalike modelling)", description: "First-party shopper data is used to build purchase-intent segments and lookalike audiences for CPG advertisers, enabling targeting far more accurate than cookie-based digital advertising." },
        { name: "Attribution Modelling (closed-loop measurement)", description: "Closed-loop attribution links ad exposure directly to in-store and online purchase, providing CPG advertisers with provable ROAS that outperforms external digital channels." },
        { name: "Real-Time Bidding (RTB) Algorithms", description: "Auction-based media inventory pricing that maximises yield across on-site, off-site, and in-store placements, dynamically adjusting floor prices by audience value and campaign objectives." },
        { name: "Incrementality Testing (randomised control trials)", description: "Scientific measurement of the true incremental sales uplift from retail media exposure, beyond the baseline sales that would have occurred without the ad." },
      ],
      companies: [
        { name: "Amazon Advertising / Amazon Retail Ad Service", description: "Dominant RMN platform with $46.9B in 2023 ad revenue. Amazon Retail Ad Service now enables external retailers to source Amazon demand-side ads for their own properties." },
        { name: "Walmart Connect", description: "Second-largest US RMN, leveraging Walmart's 90% US consumer reach. Expanding off-site programmatic and in-store digital media at 4,600+ US locations." },
        { name: "Criteo Commerce Media", description: "Open internet retail media platform connecting 225+ retailer networks with demand-side buyers. Processes $900B+ in annual e-commerce transactions." },
        { name: "Citrus Ad (Publicis Groupe)", description: "White-label retail media platform enabling 300+ retailers to launch own branded RMNs without building technology from scratch." },
        { name: "Kroger Precision Marketing", description: "CPG-focused RMN using 60M+ Kroger loyalty member profiles for closed-loop in-store attribution. Claims 5x more effective than standard digital targeting." },
      ],
      impact: [
        { label: "RMN operating margin", value: "70–90%", color: "green" },
        { label: "US retail media ad spend (2025)", value: "$60B+", color: "blue" },
        { label: "CPG advertising ROAS on RMN vs. programmatic", value: "3–5x higher", color: "green" },
        { label: "In-store retail media growth (2025)", value: "+45.5% YoY", color: "amber" },
      ],
      additionalContext:
        "RMNs are arguably the highest-value capability a retailer can build right now. The combination of first-party data scarcity (post-cookie), proven closed-loop attribution, and high CPG partner willingness to pay creates exceptional unit economics — operating margins of 70–90% compare favourably to core grocery retail margins of 3–5%.",
    },
    {
      id: 16,
      text: "GenAI Creative Production & Automation",
      isNew: true,
      domainLabel: "Customer Engagement & Retail Media",
      subColLabel: "Retail Media & Campaigns",
      description:
        "GenAI creative production uses large language and image generation models to produce personalised marketing content at scale — email copy, ad creative, product descriptions, social posts, and localised campaign variants — at a fraction of traditional agency cost and production time. Estée Lauder deployed Adobe's GenAI platform across 30+ brands for production use; CarMax used GenAI to generate product content that would have required 11 years of manual copywriting effort.",
      analytics: [
        { name: "Large Language Models (GPT-4o, Claude, Gemini)", description: "Generate personalised email subject lines, body copy, social captions, and ad scripts grounded in brand guidelines, product data, and customer segment briefs." },
        { name: "Multimodal Generative Models (DALL-E 3, Stable Diffusion, Firefly)", description: "Generate on-brand product imagery, lifestyle visuals, and social content at scale. Adobe Firefly is trained on licensed content, addressing IP concerns for commercial use." },
        { name: "A/B and Multi-Variant Testing at Scale", description: "AI generates hundreds of creative variants, and bandit algorithms identify the highest-performing combinations faster than traditional A/B testing cycles." },
        { name: "Brand Voice & Consistency Models", description: "Fine-tuned LLMs on brand guidelines and past creative assets maintain tone-of-voice consistency across thousands of AI-generated assets without manual review." },
      ],
      companies: [
        { name: "Adobe (Firefly & Sensei GenAI)", description: "GenAI creative platform used by Estée Lauder across 30+ brands for production-ready marketing content. Firefly trained on licensed Creative Cloud assets for safe commercial use." },
        { name: "Persado", description: "AI-generated marketing language platform that optimises emotional resonance and conversion. Clients include JPMorgan, Verizon, and major retailers." },
        { name: "Jasper AI", description: "AI marketing content platform used by 100,000+ businesses for blog, social, email, and ad copy generation at scale." },
        { name: "Typeface", description: "Enterprise GenAI content platform built for brand-consistent creative production at scale. Used by Unilever, Peloton, and Pfizer." },
        { name: "Smartly.io", description: "Social advertising automation platform with AI creative generation and multi-variant testing for paid social campaigns at scale." },
      ],
      impact: [
        { label: "Creative production cost reduction", value: "50–70%", color: "green" },
        { label: "Campaign variant production speed", value: "100x faster", color: "green" },
        { label: "Email personalisation lift in revenue", value: "15–25%", color: "blue" },
        { label: "Manual content production eliminated", value: "60–80%", color: "amber" },
      ],
    },
    {
      id: 17,
      text: "In-Store Digital Media Monetisation",
      isNew: true,
      domainLabel: "Customer Engagement & Retail Media",
      subColLabel: "Retail Media & Campaigns",
      description:
        "In-store digital media monetisation extends RMN capabilities to physical store environments — digital screens at shelf edge, end-caps, deli counters, and checkout — programmatically serving CPG-funded content targeted to in-store shopper intent signals. The combination of ESL screens, overhead digital displays, and loyalty-authenticated shoppers creates a new advertising medium with uniquely strong purchase proximity and first-party targeting.",
      analytics: [
        { name: "Audience Reach & Frequency Measurement (computer vision traffic counting)", description: "Camera-based shopper counting and dwell-time analytics measure audience reach for in-store media placements, enabling CPM-based pricing for brand partners." },
        { name: "Purchase Proximity Attribution", description: "Links in-store media exposure to basket scan data at checkout, providing near-instant closed-loop attribution that outperforms any external digital channel." },
        { name: "Programmatic In-Store Bidding", description: "RTB infrastructure enabling CPG brands to bid for in-store digital media placements based on audience and context signals (store, time of day, nearby product category)." },
        { name: "Footfall & Journey Analytics", description: "Computer vision and Wi-Fi analytics mapping shopper paths through stores to optimise media placement and measure exposure for each brand impression." },
      ],
      companies: [
        { name: "VusionGroup (SES-imagotag)", description: "VUSION Retail Media Network integrates ESL displays and in-store digital media with programmatic ad serving. Deployed at 25,000 stores in 50+ countries." },
        { name: "Alfi", description: "AI-powered digital out-of-home (DOOH) platform using computer vision audience analytics for in-store media targeting and measurement." },
        { name: "Publicis/CitrusAd", description: "Extending Citrus Ad white-label RMN platform to in-store digital media across grocery and pharmacy retail networks." },
        { name: "Mood Media", description: "In-store experience and digital media platform deployed in 500,000+ business locations globally, with analytics-driven media scheduling." },
      ],
      impact: [
        { label: "In-store media revenue potential (top-100 retailers)", value: "$30–50B", color: "green" },
        { label: "CPG ad spend shift to in-store (projected 2026)", value: "12–18%", color: "blue" },
        { label: "In-store ROAS vs. standard digital", value: "4–8x", color: "green" },
        { label: "Incremental category lift from contextual in-store media", value: "5–12%", color: "amber" },
      ],
    },
  ],

  // ─── Col 5: Shelf Intelligence & Loss Prevention ─────────────────────────
  [
    {
      id: 18,
      text: "Computer Vision Shelf Intelligence",
      isNew: false,
      domainLabel: "Intelligent Store Operations",
      subColLabel: "Shelf Intelligence & Loss Prevention",
      description:
        "Computer vision shelf intelligence uses AI-powered cameras — fixed overhead cameras, autonomous robots, or associate-held devices — to continuously audit shelf conditions in real-time, detecting out-of-stocks, planogram non-compliance, misplaced products, and pricing errors. The system automatically prioritises and routes shelf replenishment tasks to associates, eliminating the need for manual shelf walks and reducing the response time from out-of-stock detection to replenishment from hours to minutes.",
      analytics: [
        { name: "Object Detection & Classification (YOLO v9 / DETR)", description: "Real-time deep learning models detect individual products at shelf level, classify them by SKU, and count facings with centimetre-level accuracy even under varying lighting and occlusion conditions." },
        { name: "Planogram Compliance Scoring", description: "Compares shelf image to planogram blueprint using semantic image segmentation, generating compliance scores and deviation alerts for each bay." },
        { name: "Out-of-Stock Prediction (predictive vs. reactive)", description: "Time-series models predict which SKUs will stock out within the next 2–4 hours based on current stock levels and sales velocity, enabling proactive replenishment before the shelf gap occurs." },
        { name: "Edge AI Inference", description: "On-device neural network inference running directly on shelf cameras or robots, reducing latency and bandwidth requirements for real-time shelf monitoring across thousands of bays." },
      ],
      companies: [
        { name: "Simbe Robotics (Tally)", description: "Autonomous shelf-scanning robot with dual camera + RFID detection. Tally 3.0 covers 100% of store shelves 3x daily. Deployed at Schnucks, Big Y, and Bristol Farms." },
        { name: "Brain Corp (ShelfOptix)", description: "Computer vision shelf intelligence platform. ShelfOptix combines fixed cameras with autonomous robot integration for continuous shelf auditing." },
        { name: "Focal Systems", description: "AI shelf camera platform generating real-time out-of-stock alerts and task routing for associates. Used by Wakefern, Loblaw, and Carrefour." },
        { name: "VusionGroup (Captana)", description: "Shelf intelligence using the existing ESL infrastructure's cameras, minimising incremental hardware investment for retailers already deployed on VusionGroup platforms." },
        { name: "Trigo Vision", description: "Computer vision for shelf monitoring and inventory tracking, used by Albert Heijn and Woolworths. Also powers autonomous store checkout." },
      ],
      impact: [
        { label: "Out-of-stock reduction", value: "30–50%", color: "green" },
        { label: "Shelf replenishment response time", value: "Hours → Minutes", color: "blue" },
        { label: "Planogram compliance improvement", value: "20–35 pp", color: "green" },
        { label: "Lost sales from OOS", value: "-4–8% of revenue", color: "green" },
      ],
    },
    {
      id: 19,
      text: "RFID-Based Inventory Visibility",
      isNew: false,
      domainLabel: "Intelligent Store Operations",
      subColLabel: "Shelf Intelligence & Loss Prevention",
      description:
        "Item-level RFID provides near-real-time, item-level inventory accuracy across stores — replacing perpetual inventory records that typically have 60–80% accuracy with near-perfect visibility updated continuously throughout the day. High accuracy enables automated replenishment, dramatically reduces phantom inventory (products system says are available but actually aren't on shelf), and provides the foundation for unified commerce fulfilment where stores become mini DCs for online orders.",
      analytics: [
        { name: "RFID Read Rate Optimisation (signal processing)", description: "Statistical filtering algorithms distinguish actual inventory movements from multi-path signal interference, improving read accuracy in complex retail environments." },
        { name: "Inventory Reconciliation & Exception Management (ML)", description: "ML models identify systematic inventory inaccuracies (systematic shrink, receiving errors, misrouted stock) by analysing patterns in RFID vs. system-of-record discrepancies." },
        { name: "Perpetual Inventory Accuracy Modelling", description: "Probabilistic models estimate the confidence interval around inventory counts, flagging items requiring physical audit based on uncertainty rather than arbitrary cycle count schedules." },
        { name: "Anomaly Detection for Shrinkage", description: "Statistical anomaly detection on RFID read patterns identifies unusual inventory movements (e.g., items moving to exit zones without a POS scan) that indicate theft or operational error." },
      ],
      companies: [
        { name: "Avery Dennison", description: "Largest RFID inlay manufacturer globally. Partnership with retailers to embed RFID in product packaging at source. Enables RFID adoption at scale through supply chain-wide tagging programmes." },
        { name: "Zebra Technologies", description: "RFID hardware (handheld scanners, fixed readers) and analytics. Used by 93% of North American retailers according to their 2024 research. SmartCount product uses AI to prioritise cycle counting." },
        { name: "Sensormatic (Johnson Controls)", description: "Retail RFID and EAS (Electronic Article Surveillance) solutions. RFID inventory platform used by major fashion and apparel retailers including Lululemon and PVH." },
        { name: "Impinj", description: "RAIN RFID semiconductor and platform provider. GTIN-based item-level tracking foundation used by Amazon, Walmart, and major apparel brands." },
        { name: "Kroger", description: "Extended RFID tracking to perishable items including produce and fresh meat in 2024 — a significant milestone for grocery RFID adoption beyond apparel." },
      ],
      impact: [
        { label: "Inventory accuracy improvement", value: "60–80% → 98–99%", color: "green" },
        { label: "On-shelf availability improvement", value: "5–10%", color: "green" },
        { label: "Receiving labour reduction", value: "30–50%", color: "blue" },
        { label: "Shrink reduction through RFID", value: "20–30%", color: "green" },
      ],
    },
    {
      id: 20,
      text: "AI Prescriptive Loss Prevention Analytics",
      isNew: false,
      domainLabel: "Intelligent Store Operations",
      subColLabel: "Shelf Intelligence & Loss Prevention",
      description:
        "AI loss prevention uses machine learning to detect theft, discount abuse, administrative error, and supplier fraud in real-time, then generates prescriptive corrective actions rather than just flagging anomalies. Unlike traditional exception-based reporting (which surfaces what happened), prescriptive LP analytics determines what should happen next — which store to audit, which employee transaction to review, which supplier delivery to re-verify — prioritised by estimated financial recovery.",
      analytics: [
        { name: "Anomaly Detection (Isolation Forest / DBSCAN)", description: "Unsupervised ML models identify transactions, operational patterns, or employee behaviours statistically inconsistent with normal operations, without requiring predefined fraud rules." },
        { name: "Computer Vision for Self-Checkout Theft Detection", description: "AI monitoring of self-checkout cameras identifies non-scan events, item substitution, and weighing fraud in real-time, reducing SCO shrink by 30–60%." },
        { name: "Graph Neural Networks for Organised Retail Crime", description: "GNN models map relationships between transactions, loyalty accounts, return events, and device fingerprints to detect organised theft rings operating across multiple stores." },
        { name: "Prescriptive Analytics (decision trees + LP)", description: "Translates anomaly scores into ranked investigative actions with estimated financial recovery, enabling loss prevention teams to focus effort on highest-ROI investigations." },
        { name: "Natural Language Processing (receipt & return anomaly)", description: "NLP models analyse return reason texts, refund comments, and purchase patterns to identify fraudulent return schemes and coupon abuse." },
      ],
      companies: [
        { name: "Zebra Technologies (Profitect)", description: "Prescriptive analytics platform now integrated into Zebra's retail portfolio. Deployed at 50+ retailers with documented ROI averaging 5:1 on investigation activities." },
        { name: "Everseen", description: "Computer vision AI for self-checkout and customer experience. Deployed in Tesco and multiple US grocers to reduce SCO shrink through real-time non-scan detection." },
        { name: "Sensormatic Analytics", description: "LP analytics combining RFID, EAS, and camera data with ML exception reporting. Deployed at major specialty and department store retailers." },
        { name: "Agilence", description: "Cloud analytics platform specialised in retail and restaurant loss prevention. Uses ML to surface patterns in POS, loyalty, and operational data indicating shrink or fraud." },
        { name: "StopLift (NCR Voyix)", description: "Computer vision AI monitoring SCO and cashier lanes for non-scan detection. Deployed at 15,000+ lanes globally." },
      ],
      impact: [
        { label: "Shrink as % of sales (industry average)", value: "1.4–2.2%", color: "amber" },
        { label: "Shrink reduction from AI LP", value: "20–40%", color: "green" },
        { label: "LP investigation ROI", value: "5:1 average", color: "green" },
        { label: "Self-checkout shrink reduction (CV AI)", value: "30–60%", color: "green" },
      ],
    },
  ],

  // ─── Col 6: Workforce & Associate AI ─────────────────────────────────────
  [
    {
      id: 21,
      text: "AI Workforce Management & Scheduling",
      isNew: false,
      domainLabel: "Intelligent Store Operations",
      subColLabel: "Workforce & Associate AI",
      description:
        "AI-driven workforce management uses demand forecasting and ML-based scheduling optimisation to match labour to customer traffic patterns at 15-minute intervals, replacing static roster templates that over-staff slow periods and under-staff peak ones. Labour typically represents 15–20% of retail revenue — AI scheduling systems deliver 3–8% labour cost reduction while simultaneously improving service quality by ensuring staff are present when and where customers need them.",
      analytics: [
        { name: "Footfall / Transaction Demand Forecasting (LSTM / Prophet)", description: "Hourly and 15-minute customer traffic forecasts combining historical transaction data, weather, events, and local demographic signals to predict staffing requirements." },
        { name: "Constraint-Based Scheduling Optimisation (CP-SAT / MILP)", description: "Schedule generation formulated as a constraint satisfaction or integer programming problem, honouring labour law requirements, employee preferences, skill requirements, and budget constraints simultaneously." },
        { name: "Stochastic Optimisation for Labour Buffer Planning", description: "Accounts for uncertainty in demand forecasts by adding statistically calibrated labour buffers at peak periods, reducing the probability of service failures during demand spikes." },
        { name: "Task Complexity Modelling", description: "Estimates the time required for individual retail tasks (facing, receiving, customer service) enabling accurate labour requirement translation from workload to hours." },
      ],
      companies: [
        { name: "Blue Yonder Workforce Management", description: "Enterprise WFM platform with ML-driven demand forecasting and scheduling optimisation. Used by major grocery and specialty retailers globally." },
        { name: "Zebra Reflexis / Workcloud", description: "Store operations and workforce management platform. Reflexis WFM is used by 35 of the top 50 US retailers including Dollar General and Walgreens." },
        { name: "UKG (Kronos)", description: "Market-leading workforce management platform with AI-powered scheduling. Used by 80,000+ organisations including Walmart and TJX Companies." },
        { name: "Quinyx", description: "AI-native WFM platform strong in European retail with continuous learning algorithms that improve schedule accuracy over time." },
        { name: "RELEX Mobile Pro", description: "Extends demand-driven scheduling with task orchestration, enabling stores to assign replenishment and operational tasks dynamically based on real-time needs." },
      ],
      impact: [
        { label: "Labour cost reduction", value: "3–8%", color: "green" },
        { label: "Employee scheduling satisfaction", value: "+20–35%", color: "blue" },
        { label: "Service level improvement", value: "5–15%", color: "green" },
        { label: "Schedule generation time", value: "Days → Minutes", color: "amber" },
      ],
    },
    {
      id: 22,
      text: "AI Frontline Associate Companion",
      isNew: true,
      domainLabel: "Intelligent Store Operations",
      subColLabel: "Workforce & Associate AI",
      description:
        "AI frontline companion apps provide store associates with multimodal GenAI assistance via handheld devices — answering product questions, providing inventory lookups, supporting cross-sell recommendations, troubleshooting equipment, and guiding merchandising execution. Zebra's Companion suite (launched Q2 2025) includes a Knowledge Agent, Sales Agent, Merchandising Agent, and Device Agent. Home Depot's 'Magic Apron' synthesises product information, installation guidance, and inventory data for 500,000+ associate queries daily.",
      analytics: [
        { name: "Retrieval-Augmented Generation (RAG)", description: "LLMs grounded on live product catalogues, inventory databases, training materials, and operational procedures, enabling accurate, real-time answers without model hallucination." },
        { name: "Multimodal AI (Vision + Language)", description: "Associates can photograph a shelf or product and receive instant AI analysis — planogram compliance, product identification, damage assessment — without manual lookup." },
        { name: "Agentic Workflow Automation", description: "AI agents execute multi-step workflows on the associate's behalf — checking stock across DCs, placing inter-store transfer requests, escalating maintenance tickets — reducing cognitive load on frontline workers." },
        { name: "Personalised Recommendation Models", description: "In-context product recommendation models that suggest complementary items based on the customer's stated need, visible basket, and purchase history (where accessible)." },
      ],
      companies: [
        { name: "Zebra Technologies (Zebra Companion)", description: "Launched Q2 2025. Four-agent suite: Knowledge, Sales, Merchandising, Device agents. Powered by their AI platform integrating WFM, inventory, and operational data." },
        { name: "Home Depot (Magic Apron)", description: "Proprietary GenAI associate assistant synthesising product specs, installation guides, inventory data, and customer history. Handles 500,000+ queries daily across 500,000 associates." },
        { name: "Microsoft Azure OpenAI + Teams", description: "Microsoft's retail-specific Copilot implementations enabling associate-facing AI assistants integrated with Teams, SharePoint knowledge bases, and ERP data." },
        { name: "Theatro", description: "Voice-powered AI communication and task management platform for frontline retail workers, integrating with inventory and WFM systems." },
        { name: "YOOBIC", description: "Frontline operations platform with AI task management and learning, used by Lacoste, Boots, and Halfords for associate guidance and compliance management." },
      ],
      impact: [
        { label: "Associate product query resolution time", value: "-60–80%", color: "green" },
        { label: "Customer service satisfaction (CSAT)", value: "+15–25 pts", color: "green" },
        { label: "Associate onboarding time", value: "-30–50%", color: "blue" },
        { label: "Cross-sell conversion from AI recommendations", value: "+10–20%", color: "green" },
      ],
    },
    {
      id: 23,
      text: "Frictionless / Autonomous Checkout",
      isNew: false,
      domainLabel: "Intelligent Store Operations",
      subColLabel: "Workforce & Associate AI",
      description:
        "Frictionless checkout uses computer vision, weight sensors, and RFID to enable customers to pick products and leave without manual scanning or cashier interaction. Amazon's Just Walk Out technology uses overhead cameras and edge AI to identify products and customers, charging them automatically on exit. While fully autonomous grocery checkout faced challenges (Amazon removed Just Walk Out from Fresh stores in 2024 following adoption issues), the technology thrives in high-frequency, limited-SKU environments — 80+ stadiums, campus stores, and convenience formats.",
      analytics: [
        { name: "Real-Time Object Detection (fine-tuned YOLO / custom CNNs)", description: "High-speed object detection models identify product pickups and put-backs from overhead cameras at 30+ frames per second with sufficient accuracy to handle the full SKU range of a convenience store." },
        { name: "Multi-Person Tracking (DeepSORT / ByteTrack)", description: "Multi-object tracking algorithms maintain consistent person identities across camera handoffs in complex store environments with dozens of simultaneous shoppers." },
        { name: "Weight Sensor Fusion (computer vision + scale data)", description: "Combines shelf-edge weight sensors with camera-based product identification to improve detection accuracy and resolve ambiguous pick events." },
        { name: "Transaction Reconciliation (receipt audit ML)", description: "Post-session ML models review the assembled transaction for anomalies before charging the customer, reducing erroneous charges that damage customer trust." },
      ],
      companies: [
        { name: "Amazon Just Walk Out", description: "The pioneer of autonomous checkout. Now deployed in 80+ third-party venues (stadiums, airports, campus stores). Amazon Retail Ad Service extends its technology to external retailers." },
        { name: "AiFi", description: "Autonomous store technology platform enabling any retailer to deploy Just Walk Out-style checkout. Used by Aldi in Germany and various university and corporate campus stores." },
        { name: "Standard AI (Standard Cognition)", description: "Computer-vision-only autonomous checkout (no floor sensors) with installations at Circle K and Alimentation Couche-Tard." },
        { name: "Trigo Vision", description: "Computer vision checkout and inventory intelligence deployed at Albert Heijn (Netherlands) and Woolworths (Australia)." },
        { name: "Grabango", description: "Frictionless checkout technology for large-format grocery with high-SKU-count environments, addressing the core limitation of smaller autonomous checkout providers." },
      ],
      impact: [
        { label: "Checkout labour reduction", value: "60–80%", color: "green" },
        { label: "Transaction time reduction", value: "70–85%", color: "green" },
        { label: "Customer throughput increase", value: "2–4x", color: "blue" },
        { label: "Shrink rate in autonomous stores", value: "Higher than staffed", color: "amber" },
      ],
      additionalContext:
        "The key lesson from Amazon's Fresh store retreats is that autonomous checkout works best in limited-SKU, high-frequency environments (convenience, campus, stadium). Full-format grocery with 30,000+ SKUs, loose produce, and complex customer behaviour remains technically challenging and economically unproven at scale.",
    },
  ],

  // ─── Col 7: Demand Sensing & Inventory ────────────────────────────────────
  [
    {
      id: 24,
      text: "AI Demand Sensing & Unified Forecasting",
      isNew: false,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Demand Sensing & Inventory",
      description:
        "AI demand sensing extends traditional statistical demand forecasting by incorporating real-time signals — POS data, e-commerce orders, social trends, weather, search queries, and supply chain events — to generate highly accurate short-horizon (0–14 day) forecasts that reflect what is actually happening in the market rather than what historical patterns suggest should be happening. Unified demand forecasting creates a single version of demand truth shared across merchandising, supply chain, and finance to eliminate the conflicting forecast silos that cause costly overproduction or stockouts.",
      analytics: [
        { name: "Gradient Boosted Trees (LightGBM / XGBoost)", description: "State-of-the-art demand forecasting models handling thousands of features (price, promotions, weather, events, seasonality) simultaneously. Industry standard for week-level store/SKU forecasting." },
        { name: "Temporal Fusion Transformers (TFT)", description: "Deep learning architecture combining self-attention and temporal convolutions for multi-horizon forecasting with built-in uncertainty quantification. Outperforms classical models on sparse and intermittent demand." },
        { name: "Amazon Chronos (Foundation Model for Time Series)", description: "Pretrained foundation model for time-series forecasting, achieving competitive accuracy on retail demand data with minimal fine-tuning. Reduces model development effort for new clients." },
        { name: "Causal AI (Bayesian Structural Time Series)", description: "Separates true demand signals from spurious correlations, ensuring AI models forecast actual demand rather than supply-constrained historical sales (demand censoring)." },
        { name: "Real-Time Signal Ingestion (streaming feature stores)", description: "Apache Kafka + Flink pipelines update demand features in real-time as POS transactions, weather updates, and social signals arrive, enabling sub-hourly forecast refreshes." },
      ],
      companies: [
        { name: "Blue Yonder", description: "ML-based demand forecasting at the core of their Integrated Demand and Supply Planning platform. Used by Tesco, Walmart, and Marks & Spencer." },
        { name: "RELEX Solutions", description: "Unified platform combining demand forecasting, space planning, and replenishment. Their ML-driven forecast accuracy consistently outperforms statistical baseline by 20–35% on sparse data." },
        { name: "o9 Solutions", description: "AI-native integrated business planning platform combining demand sensing with supply and financial planning. Deployed at Nike, General Mills, and Bridgestone." },
        { name: "Zebra / antuit.ai", description: "AI demand forecasting and merchandising analytics SaaS acquired by Zebra in 2021. Specialist in CPG and grocery demand sensing with proprietary AI models." },
        { name: "ToolsGroup", description: "Demand sensing and inventory optimisation platform with probabilistic forecasting. Strong in pharmaceutical and FMCG retail with service-level-driven inventory positioning." },
      ],
      impact: [
        { label: "Demand forecast accuracy improvement (MAPE)", value: "20–40%", color: "green" },
        { label: "Inventory reduction", value: "10–25%", color: "green" },
        { label: "Service level improvement", value: "3–8 pp", color: "blue" },
        { label: "Out-of-stock reduction", value: "15–30%", color: "green" },
      ],
    },
    {
      id: 25,
      text: "Cognitive Supply Chain Planning",
      isNew: true,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Demand Sensing & Inventory",
      description:
        "Cognitive supply chain planning, coined by Blue Yonder in their 2025 product roadmap, represents the AI-native evolution of integrated business planning (IBP) — where AI agents continuously reconcile demand signals, supply constraints, inventory positions, and financial targets across the entire supply chain without requiring manual handoffs between planning teams. Rather than human planners running weekly consensus cycles, cognitive planning uses AI orchestrators to detect exceptions, simulate scenarios, and execute routine planning decisions autonomously.",
      analytics: [
        { name: "Multi-Agent Systems (AI orchestrator + specialist agents)", description: "Hierarchical AI agent architecture where an orchestrating agent coordinates specialist demand, supply, inventory, and logistics agents — each optimising their domain while respecting cross-functional constraints." },
        { name: "Large-Scale MILP / Stochastic Programming", description: "Solves the joint demand-supply-inventory optimisation problem across hundreds of SKUs, locations, and time periods simultaneously under demand and supply uncertainty." },
        { name: "Reinforcement Learning for Supply Chain Decisions", description: "RL agents learn policies for replenishment order timing and quantities, warehouse routing, and carrier selection through simulation, discovering non-obvious strategies unavailable to human planners." },
        { name: "Scenario Simulation & What-If Analysis (digital twin)", description: "Monte Carlo simulations and agent-based models test the impact of supply disruptions, demand shocks, and policy changes on supply chain KPIs before committing to real-world actions." },
        { name: "Graph Neural Networks for Network Disruption Prediction", description: "GNNs model the supply chain as a network graph, predicting cascading disruption effects (e.g., a port closure impacting 12 downstream SKUs across 400 stores) from early warning signals." },
      ],
      companies: [
        { name: "Blue Yonder", description: "Pioneer of 'Cognitive Solutions' terminology. Their 2025 release includes AI agents for demand sensing, supply planning, replenishment, and fulfillment that work collaboratively." },
        { name: "o9 Solutions", description: "AI-native IBP platform with autonomous planning capabilities. Deployed at Nike for end-to-end supply chain planning with real-time financial reconciliation." },
        { name: "SAP Integrated Business Planning", description: "SAP IBP with embedded AI for supply planning, inventory optimisation, and demand-supply reconciliation. Dominant in large enterprise retail ERP environments." },
        { name: "Kinaxis (RapidResponse)", description: "Supply chain planning platform with concurrent planning architecture enabling real-time scenario simulation across the full supply chain. Used by major apparel and footwear brands." },
      ],
      impact: [
        { label: "Planning cycle time reduction", value: "70–85%", color: "green" },
        { label: "Supply chain resilience score", value: "+30–50%", color: "blue" },
        { label: "Planner productivity improvement", value: "40–60%", color: "green" },
        { label: "End-to-end supply chain cost", value: "-8–15%", color: "green" },
      ],
    },
    {
      id: 26,
      text: "True Inventory / Predictive Inventory Accuracy",
      isNew: true,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Demand Sensing & Inventory",
      description:
        "True Inventory — a term coined by RELEX Solutions in October 2024 — addresses the industry's chronic 'phantom inventory' problem: inventory management systems frequently show products as available when they are actually lost, damaged, misrouted, or hidden behind other products on shelf. True Inventory uses probabilistic ML to estimate the actual on-hand quantity for each SKU-location combination rather than trusting the system record, and prioritises physical cycle counts to items where the uncertainty is highest and the financial impact of inaccuracy is greatest.",
      analytics: [
        { name: "Probabilistic Inventory Modelling (Bayesian inference)", description: "Treats inventory count as a probability distribution rather than a point estimate, updating confidence intervals continuously as sales, receipts, and operational events provide evidence." },
        { name: "Anomaly Detection for Inventory Discrepancies", description: "ML models detect unusual patterns in inventory movements (e.g., units mysteriously disappearing faster than expected sales rate) that indicate phantom inventory, damage, or theft." },
        { name: "Optimal Cycle Count Scheduling (value-of-information)", description: "Quantifies the financial benefit of resolving inventory uncertainty for each SKU-location, prioritising physical counts where uncertainty × stakes is highest rather than using arbitrary rotation schedules." },
        { name: "Demand Censoring Correction", description: "Adjusts historical demand records to remove the downward bias introduced when stockouts prevented sales from being recorded, enabling more accurate true demand estimation." },
      ],
      companies: [
        { name: "RELEX Solutions", description: "Coined 'True Inventory' as a formal capability in October 2024. AI-powered predictive inventory accuracy integrated into their unified planning platform, enabling smarter cycle count prioritisation." },
        { name: "Zebra Technologies (SmartCount)", description: "AI-directed cycle counting solution that uses ML to identify high-uncertainty inventory items and generate prioritised count lists. Deployed at major food and drug retailers." },
        { name: "Focal Systems", description: "Computer vision continuous shelf monitoring providing ground-truth inventory signals that update perpetual inventory records automatically, reducing phantom inventory without physical counting." },
        { name: "Quant Retail", description: "Space and inventory planning platform with probabilistic inventory accuracy modelling, used by European grocery and FMCG retailers." },
      ],
      impact: [
        { label: "Phantom inventory reduction", value: "40–60%", color: "green" },
        { label: "Inventory record accuracy", value: "+15–25 pp", color: "green" },
        { label: "Cycle count efficiency", value: "+50–70%", color: "blue" },
        { label: "Service level improvement from accuracy", value: "2–5 pp", color: "green" },
      ],
    },
    {
      id: 27,
      text: "Supply Chain Digital Twin",
      isNew: true,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Demand Sensing & Inventory",
      description:
        "A supply chain digital twin is a virtual, continuously-updated replica of the physical supply chain — including supplier lead times, DC throughput capacity, transport routes, and store replenishment constraints — that enables planners to simulate scenarios and test policy changes without disrupting real operations. Walmart has deployed digital twins across 4,200 locations; Lowe's uses NVIDIA Omniverse-based store digital twins for AI-powered layout optimisation and merchandising simulation.",
      analytics: [
        { name: "Agent-Based Simulation (ABS)", description: "Simulates the supply chain as a system of interacting agents (suppliers, DCs, carriers, stores, customers), capturing emergent behaviours from agent interactions unavailable to analytical models." },
        { name: "Discrete Event Simulation (SimPy / AnyLogic)", description: "Models supply chain operations as queuing systems — DC picking, cross-docking, transport — identifying bottlenecks and evaluating capacity investment scenarios." },
        { name: "Real-Time Data Synchronisation (IoT + ERP)", description: "Digital twin accuracy depends on continuous synchronisation with real-world data sources: IoT sensors in DCs, ERP inventory records, carrier tracking feeds, and demand sensing outputs." },
        { name: "Machine Learning for Parameterisation", description: "ML models estimate key digital twin parameters (lead time distributions, demand variability by SKU-location) from historical data, ensuring the simulation accurately reflects real-world uncertainty." },
        { name: "Optimisation Coupling (simulation-based optimisation)", description: "Combines simulation with metaheuristic optimisation (genetic algorithms, simulated annealing) to find network design and policy configurations that optimise KPIs across the simulated supply chain." },
      ],
      companies: [
        { name: "Walmart", description: "Digital twins deployed across 4,200+ stores for scenario planning, demand simulation, and operational optimisation. Used to simulate the impact of store resets and supply changes before execution." },
        { name: "NVIDIA (Omniverse)", description: "NVIDIA Omniverse platform for physically-realistic retail and supply chain digital twins. Used by Lowe's for AI-powered store layout optimisation and Siemens for logistics simulation." },
        { name: "Blue Yonder", description: "Supply chain digital twin capabilities within their Luminate Platform, providing real-time visibility and scenario simulation for their enterprise planning clients." },
        { name: "Anylogistix (AnyLogic)", description: "Commercial supply chain simulation and digital twin platform used by major retailers including Walmart and Target for network design and disruption response simulation." },
        { name: "Aera Technology", description: "Cognitive automation platform building operational digital twins that connect to ERP systems and execute supply chain decisions autonomously based on real-time data." },
      ],
      impact: [
        { label: "Supply disruption response time", value: "Days → Hours", color: "blue" },
        { label: "Network design cost savings", value: "10–20%", color: "green" },
        { label: "DC throughput optimisation", value: "15–25%", color: "green" },
        { label: "New store operational readiness time", value: "-30–40%", color: "amber" },
      ],
    },
  ],

  // ─── Col 8: Replenishment & Logistics ─────────────────────────────────────
  [
    {
      id: 28,
      text: "AI Predictive Replenishment",
      isNew: false,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Replenishment & Logistics",
      description:
        "AI predictive replenishment automatically generates purchase and transfer orders based on ML demand forecasts, real-time inventory positions, supplier lead times, and service level targets — replacing manual buyer intervention in routine replenishment decisions. SAP launched a dedicated AI Predictive Replenishment module in Q3 2024. RELEX's demand-driven replenishment engine is used by over 400 retailers globally, consistently delivering 10–25% inventory reduction with service level maintained or improved.",
      analytics: [
        { name: "Safety Stock Optimisation (stochastic service theory)", description: "Calculates statistically optimal safety stock levels for each SKU-location using demand variability and lead time uncertainty, replacing empirical rules with service-level-driven optimisation." },
        { name: "Economic Order Quantity (EOQ) + AI Enhancements", description: "Classic EOQ extended with ML-estimated demand rates, variable ordering costs, and multi-echelon constraints, enabling dynamic order quantity decisions that balance ordering cost against inventory holding cost." },
        { name: "Multi-Echelon Inventory Optimisation (MEIO)", description: "Simultaneously optimises inventory positioning across DC and store levels, recognising that stock held upstream can serve downstream shortfalls — reducing total system inventory by 15–30% vs. single-echelon optimisation." },
        { name: "Reinforcement Learning for Replenishment Policy", description: "RL agents learn replenishment policies that outperform static (s, S) or (r, Q) inventory policies by adapting to demand patterns, supplier reliability, and seasonal dynamics continuously." },
      ],
      companies: [
        { name: "SAP (Predictive Replenishment)", description: "Dedicated AI Predictive Replenishment module launched Q3 2024 within SAP S/4HANA for Retail, integrating ML demand forecasting with automated PO generation." },
        { name: "RELEX Solutions", description: "Demand-driven replenishment deployed at 400+ retailers globally. Consistently delivers 10–25% inventory reduction with maintained or improved service levels. Clients include Coop, Lidl, and Whole Foods." },
        { name: "Blue Yonder", description: "Replenishment AI within their Luminate Platform, serving global grocery and specialty retailers. Achieved 20% inventory reduction at Tesco's UK convenience network." },
        { name: "SymphonyAI Retail CPG", description: "CINDE AI platform with integrated replenishment optimisation. Strong in US grocery with clients including Southeastern Grocers." },
        { name: "ToolsGroup (SO99+)", description: "Probabilistic replenishment optimisation platform with service-level guarantees. Pioneer of multi-echelon inventory optimisation for retail distribution networks." },
      ],
      impact: [
        { label: "Inventory reduction", value: "10–25%", color: "green" },
        { label: "Service level improvement", value: "2–6 pp", color: "green" },
        { label: "Replenishment order accuracy", value: "+20–35%", color: "blue" },
        { label: "Buyer manual intervention reduction", value: "60–80%", color: "amber" },
      ],
    },
    {
      id: 29,
      text: "Intelligent Order Management & Orchestration",
      isNew: false,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Replenishment & Logistics",
      description:
        "Intelligent order management (OMS) orchestrates the fulfilment of customer orders across an omnichannel network — routing each order to the optimal fulfilment source (DC, store, 3PL, drop-ship) based on inventory availability, proximity, cost, and promised delivery date. Blue Yonder's fulfilment agent processed 1.2 billion SKUs in 10–12 milliseconds during the 2025 Thanksgiving peak, demonstrating the scale requirements of modern OMS. AI additionally manages returns routing and 'Smart Disposition' — determining whether each returned item should be restocked, liquidated, or refurbished.",
      analytics: [
        { name: "Network Flow Optimisation (min-cost flow)", description: "Formulates order-to-fulfilment-source assignment as a minimum-cost flow problem, minimising total fulfilment cost while meeting delivery date commitments across all open orders simultaneously." },
        { name: "Real-Time Promising (Available-to-Promise / CTP)", description: "Capable-to-Promise algorithms provide customers with accurate delivery date commitments based on real-time inventory and capacity positions across the fulfilment network." },
        { name: "ML-Based Carrier Selection & Routing", description: "ML models predict carrier delivery performance (on-time delivery probability, damage rate) by lane and time period, enabling intelligent carrier selection beyond simple rate comparison." },
        { name: "Returns Disposition Scoring (XGBoost / Random Forest)", description: "ML models evaluate returned items and assign optimal disposition actions (re-stock, refurbish, liquidate, discard) based on product condition, remaining season, demand forecast, and refurbishment cost." },
      ],
      companies: [
        { name: "Blue Yonder (Luminate Fulfilment)", description: "Fulfilment AI agent achieving 10–12ms order sourcing decisions across 1.2B SKUs. Used by major US and European omnichannel retailers for peak-season order orchestration." },
        { name: "SAP Order Management for Sourcing & Availability", description: "Enterprise OMS integrating with SAP S/4HANA for unified inventory visibility and order promising across channels." },
        { name: "Salesforce Order Management", description: "Cloud-native OMS with AI-powered fulfilment routing and returns management. Strong integration with Salesforce Commerce Cloud for B2C omnichannel retailers." },
        { name: "Manhattan Associates (OMS)", description: "Market-leading OMS platform with real-time promising, fulfilment optimisation, and returns management. Deployed at major US department stores and specialty retailers." },
        { name: "Fluent Commerce", description: "Cloud-native, composable OMS built for omnichannel retailers. Strong in direct-to-consumer fashion and retail brands scaling omnichannel fulfilment." },
      ],
      impact: [
        { label: "Fulfilment cost reduction", value: "10–20%", color: "green" },
        { label: "Order promising accuracy", value: "+25–40%", color: "green" },
        { label: "Order-to-delivery cycle time", value: "-20–35%", color: "blue" },
        { label: "Return processing cost reduction", value: "15–25%", color: "amber" },
      ],
    },
    {
      id: 30,
      text: "Last-Mile Delivery Optimisation",
      isNew: false,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Replenishment & Logistics",
      description:
        "Last-mile delivery optimisation uses AI to minimise the cost and delivery time of getting orders from the fulfilment point to the customer's door — solving the vehicle routing problem (VRP) at scale under real-world constraints including time windows, vehicle capacity, driver availability, traffic, and dynamic order additions. Last-mile represents 40–53% of total logistics cost and is the primary driver of delivery promise economics for same-day, next-day, and scheduled delivery models.",
      analytics: [
        { name: "Vehicle Routing Problem (VRP) solvers (OR-Tools, LKH-3)", description: "Combinatorial optimisation algorithms solving the NP-hard problem of assigning orders to vehicles and sequencing stops to minimise total distance/time/cost while respecting all constraints." },
        { name: "Reinforcement Learning for Dynamic Routing", description: "RL agents learn routing policies that adapt to real-time events (traffic, new orders, cancellations) faster than static VRP re-solve approaches, maintaining near-optimal routes under continuous disruption." },
        { name: "Predictive ETA Modelling (ML + historical traffic)", description: "ML models trained on historical delivery times, GPS traces, and weather data provide accurate delivery time predictions that reduce customer uncertainty and improve first-attempt delivery rates." },
        { name: "Micro-Fulfilment Location Optimisation", description: "Facility location LP/IP models optimise the placement of micro-fulfilment centres and dark stores within urban delivery zones, minimising average last-mile distance for target delivery speed SLAs." },
      ],
      companies: [
        { name: "Bringg", description: "Last-mile delivery management platform used by Walmart, Home Depot, and IKEA. ML-powered routing and dispatch with real-time tracking and customer communication." },
        { name: "Route4Me", description: "AI route optimisation SaaS used by 35,000+ businesses. Solves complex multi-stop routing problems with live traffic integration and dynamic re-routing." },
        { name: "Onfleet", description: "Modern last-mile delivery management with predictive routing and driver performance analytics. Strong in grocery and restaurant delivery." },
        { name: "DoorDash Drive (white-label)", description: "White-label last-mile fulfilment network enabling retailers to leverage DoorDash's driver network and route optimisation for same-day delivery." },
        { name: "Ocado Technology", description: "Ocado's end-to-end online grocery fulfilment technology — including AI routing and scheduling — licensed to Morrisons, Kroger, and Aeon. Industry benchmark for grocery last-mile efficiency." },
      ],
      impact: [
        { label: "Delivery cost reduction", value: "10–20%", color: "green" },
        { label: "On-time delivery rate improvement", value: "8–15 pp", color: "green" },
        { label: "First-attempt delivery success", value: "+10–20 pp", color: "blue" },
        { label: "Last-mile carbon emissions reduction", value: "10–25%", color: "amber" },
      ],
    },
    {
      id: 31,
      text: "Automated Warehouse & Robotics",
      isNew: false,
      domainLabel: "Supply Chain & Fulfillment",
      subColLabel: "Replenishment & Logistics",
      description:
        "Warehouse automation uses robotics, AI-powered picking systems, and autonomous mobile robots (AMRs) to automate receiving, put-away, picking, packing, and sortation — reducing labour dependence and enabling throughput rates impossible with manual operations. Amazon Robotics operates 750,000+ robots across its fulfilment network. Ocado's Customer Fulfilment Centres use a swarm of robots on a 3D grid, achieving 50-item grocery picks in under 5 minutes.",
      analytics: [
        { name: "Warehouse Management System (WMS) Optimisation (LP/MILP)", description: "Optimises slot allocation (which SKU goes in which location to minimise pick travel time), wave planning (batch sizing and sequencing), and labour deployment within the DC." },
        { name: "Multi-Robot Task Allocation (MRTA) Algorithms", description: "Assigns tasks to autonomous mobile robots in real-time using auction-based or centralised assignment algorithms, preventing deadlocks and maximising throughput." },
        { name: "Computer Vision for Picking & Quality Control", description: "Vision systems verify pick accuracy, detect damaged goods, identify mismatched items, and guide robotic manipulators for unstructured item picking." },
        { name: "Predictive Maintenance (vibration analysis + ML)", description: "ML models on equipment sensor data (motors, conveyors, sorters) predict component failures 2–4 weeks in advance, enabling planned maintenance that avoids costly unplanned downtime." },
      ],
      companies: [
        { name: "Amazon Robotics", description: "750,000+ robots deployed globally. Proteus AMR, Cardinal AI-powered sorting arm, and Sparrow autonomous item-picking system define the frontier of warehouse AI." },
        { name: "Ocado Technology", description: "Swarm-robotics-based Customer Fulfilment Centre technology licensed to Kroger, Morrisons, and others. Benchmark for grocery automation efficiency." },
        { name: "AutoStore", description: "Grid-based automated storage and retrieval system (ASRS) deployed in 1,000+ warehouse installations. Used by Zara, Gucci, and major grocery retailers for dense, fast-access storage." },
        { name: "Locus Robotics", description: "AMR platform for collaborative pick operations, enabling 2–3x productivity improvement for human pickers. Deployed at DHL, Geodis, and 3PL operators." },
        { name: "6 River Systems (Shopify acquisition)", description: "Chuck AMR collaborative picking system deployed at major 3PL and retail DCs. Shopify's acquisition enables direct integration with Shopify Fulfilment Network." },
      ],
      impact: [
        { label: "Pick rate improvement", value: "2–4x vs. manual", color: "green" },
        { label: "Order fulfilment cost reduction", value: "25–40%", color: "green" },
        { label: "Order accuracy improvement", value: "99.9%+", color: "blue" },
        { label: "DC labour cost as % of revenue", value: "-30–50%", color: "green" },
      ],
    },
  ],

  // ─── Col 9: Digital Commerce & Agentic AI ────────────────────────────────
  [
    {
      id: 32,
      text: "AI Semantic Search & Product Discovery",
      isNew: false,
      domainLabel: "Unified Commerce",
      subColLabel: "Digital Commerce & Agentic AI",
      description:
        "AI semantic search replaces keyword-matching search engines with LLM-powered systems that understand natural language queries, shopper intent, and semantic relationships between products. A shopper searching 'something cosy to wear on my morning commute this winter' receives contextually relevant results without any exact keyword match. Google Cloud's Vertex AI Search for Commerce, Algolia NeuralSearch, and Salesforce Einstein Search are the leading enterprise platforms, with LLM-enhanced versions shipping across the market in 2024.",
      analytics: [
        { name: "Dense Retrieval (bi-encoder neural networks)", description: "Encodes queries and product catalogue items as dense vectors in a shared semantic space, enabling similarity search that retrieves relevant products even without keyword overlap." },
        { name: "Large Language Models for Query Understanding", description: "LLMs (GPT-4o, Gemini) decompose complex natural language queries into structured product attribute filters, handling implicit requirements that keyword search engines cannot interpret." },
        { name: "Learning-to-Rank (LambdaRank / XGBoost)", description: "ML models trained on click-through and purchase data to rank search results by predicted conversion probability, personalised by user context and preferences." },
        { name: "Query Expansion & Autocomplete (BERT-based)", description: "Transformer models suggest query completions and expansions that increase findability for products the shopper is struggling to articulate precisely." },
        { name: "Visual Search (CNN embeddings)", description: "Enables shoppers to upload an image and find visually similar products in the catalogue using convolutional neural network feature embeddings." },
      ],
      companies: [
        { name: "Google Cloud (Vertex AI Search for Commerce)", description: "Enterprise search platform using Google's LLM technology for retail product discovery. Deployed at major fashion and electronics retailers." },
        { name: "Algolia", description: "AI search platform used by 17,000+ e-commerce sites. NeuralSearch combines vector search with keyword search for state-of-the-art relevance." },
        { name: "Bloomreach", description: "Commerce search and personalisation platform with GenAI product discovery. Used by Bosch, Puma, and Marks & Spencer." },
        { name: "Coveo", description: "AI relevance platform combining ML ranking with GenAI query understanding. Strong in B2B commerce and complex product catalogues." },
        { name: "Constructor.io", description: "AI-native product discovery platform optimised for retailer revenue goals rather than pure relevance. Used by Sears Home Services, REVOLVE, and Birkenstock." },
      ],
      impact: [
        { label: "Search-to-purchase conversion rate", value: "+15–30%", color: "green" },
        { label: "Zero-result search rate reduction", value: "-40–60%", color: "green" },
        { label: "Revenue per search session", value: "+20–35%", color: "blue" },
        { label: "Search bounce rate reduction", value: "-15–25%", color: "amber" },
      ],
    },
    {
      id: 33,
      text: "Conversational Commerce Assistants",
      isNew: true,
      domainLabel: "Unified Commerce",
      subColLabel: "Digital Commerce & Agentic AI",
      description:
        "GenAI-powered conversational shopping assistants hold multi-turn natural language conversations with shoppers — understanding requirements, asking clarifying questions, making product recommendations, and completing purchases — replicating the experience of a knowledgeable store associate in digital channels. Adobe reported a 1,950% YoY increase in retail site traffic from AI chat interactions during Cyber Monday 2024. Salesforce reports AI influenced 17% of all e-commerce orders in the 2024 holiday season.",
      analytics: [
        { name: "Retrieval-Augmented Generation (RAG) with product catalogue", description: "LLMs grounded on live product catalogues, inventory data, and customer order history provide accurate, non-hallucinating product recommendations in natural conversation." },
        { name: "Multi-Turn Dialogue Management", description: "Conversational state tracking maintains context across multiple turns, enabling the assistant to remember prior requirements (colour preference, budget, size) without the shopper repeating themselves." },
        { name: "Preference Learning from Conversation", description: "ML models extract implicit preference signals from conversation — rejections, hesitations, expressed preferences — to continuously refine recommendations within and across shopping sessions." },
        { name: "Sentiment Analysis & Escalation Detection", description: "NLP models detect frustration, confusion, or purchase intent in shopper messages, triggering graceful handoffs to human agents when the conversation exceeds AI capability." },
      ],
      companies: [
        { name: "Amazon (Rufus)", description: "AI shopping assistant embedded in Amazon's app and website. Handles product questions, comparison requests, and personalised recommendations. Expanding globally in 2024–2025." },
        { name: "Walmart (Conversational AI)", description: "AI-powered grocery and general merchandise shopping assistant integrated into the Walmart app. Handles meal planning, weekly shop building, and product discovery by voice." },
        { name: "Carrefour (Hopla)", description: "GenAI shopping assistant specialised in meal planning and recipe-based grocery shopping. Available on Carrefour's French website, enabling natural language weekly shop building." },
        { name: "Google Shopping (generative search experience)", description: "Google's SGE (Search Generative Experience) surfaces AI-generated product recommendations directly in search results, directing high-intent traffic to retailer PDPs." },
        { name: "Salesforce (Agentforce for Commerce)", description: "AI shopping agent framework built into Salesforce Commerce Cloud, enabling retailers to deploy branded conversational shopping experiences without building LLM infrastructure." },
      ],
      impact: [
        { label: "AI chat retail traffic growth (Cyber Monday 2024)", value: "+1,950% YoY", color: "green" },
        { label: "AI-influenced e-commerce orders (holiday 2024)", value: "17%", color: "blue" },
        { label: "Conversion rate uplift from chat", value: "10–30%", color: "green" },
        { label: "Average order value from AI-assisted sessions", value: "+15–25%", color: "green" },
      ],
    },
    {
      id: 34,
      text: "GenAI Catalog Enrichment",
      isNew: true,
      domainLabel: "Unified Commerce",
      subColLabel: "Digital Commerce & Agentic AI",
      description:
        "GenAI catalogue enrichment automatically generates and enriches product content — descriptions, attributes, specifications, SEO metadata, size guides, and image alt-text — at scale from supplier data sheets, product images, and existing catalogue information. CarMax used GenAI to generate vehicle descriptions that would have required 11 years of manual effort. For large retailers with millions of SKUs across thousands of suppliers, manually maintained catalogue quality is an impossible standard; GenAI makes it achievable.",
      analytics: [
        { name: "Multimodal LLMs (text + image → structured attributes)", description: "Vision-language models (GPT-4V, Gemini Pro Vision) extract structured attributes from product images and unstructured supplier spec sheets simultaneously, populating PIM attribute schemas automatically." },
        { name: "Named Entity Recognition (NER) for attribute extraction", description: "Fine-tuned NLP models extract product attributes (dimensions, materials, compatibility, certifications) from unstructured supplier text with high precision and recall." },
        { name: "SEO Optimisation Models", description: "ML models optimise generated product descriptions for search engine discoverability by incorporating high-value keyword patterns learned from search analytics data." },
        { name: "Quality & Consistency Scoring", description: "Automated scoring models evaluate generated content for completeness, accuracy, brand voice consistency, and SEO quality before publishing, flagging items requiring human review." },
      ],
      companies: [
        { name: "Akeneo (PIM with GenAI)", description: "Leading Product Information Management platform with integrated GenAI content enrichment capabilities. Enables automatic attribute population and description generation at scale." },
        { name: "Salsify", description: "Product Experience Management platform with AI-powered content generation and enrichment. Used by major CPG brands and retailers to maintain catalogue quality across thousands of SKUs." },
        { name: "1WorldSync", description: "Product content network with AI-powered data syndication and enrichment, ensuring consistent product information across retailer, marketplace, and digital shelf touchpoints." },
        { name: "Hypersonix (acquired by o9)", description: "AI-native catalogue intelligence platform with automatic attribute enrichment and competitive intelligence integration." },
        { name: "Jasper / Copy.ai", description: "General-purpose GenAI platforms widely adopted for product description generation at mid-market retailers and brands without enterprise PIM investments." },
      ],
      impact: [
        { label: "Catalogue enrichment throughput", value: "100x vs. manual", color: "green" },
        { label: "Product description quality score", value: "+25–40%", color: "blue" },
        { label: "SEO-driven organic traffic improvement", value: "+15–30%", color: "green" },
        { label: "New SKU time-to-digital-shelf", value: "Days → Hours", color: "amber" },
      ],
    },
    {
      id: 35,
      text: "Agentic Commerce",
      isNew: true,
      domainLabel: "Unified Commerce",
      subColLabel: "Digital Commerce & Agentic AI",
      description:
        "Agentic commerce represents the most significant paradigm shift in retail since e-commerce: AI agents autonomously browse retailers, compare products, negotiate prices, and complete purchases on behalf of consumers — without the human visiting a retailer's website. McKinsey projects AI agents could mediate $3–5 trillion of global consumer commerce by 2030. NRF named 2025 the 'Year of the AI Agent'. SAP launched a Storefront MCP Server enabling AI agents to access product catalogues and checkout programmatically. Currently only 0.82% of e-commerce sessions come from AI agent referrals — but this is growing at 670% YoY.",
      analytics: [
        { name: "Large Language Models as Planning Agents (ReAct / LangGraph)", description: "LLMs with tool-use capabilities (web browsing, API calls, code execution) serve as the reasoning core of shopping agents, planning and executing multi-step purchase workflows autonomously." },
        { name: "Multi-Agent Orchestration (hierarchical agent systems)", description: "Complex shopping tasks decomposed across specialist sub-agents: search agent, comparison agent, price negotiation agent, checkout agent — coordinated by an orchestrating planner." },
        { name: "Model Context Protocol (MCP) Integration", description: "Anthropic's MCP standard enables AI agents to connect to retail APIs, product catalogues, and checkout systems through a standardised interface. SAP and Shopify have published MCP servers for agentic access." },
        { name: "Preference Learning & Shopping Profile Management", description: "Models that learn each user's preferences (brands, price sensitivity, quality thresholds, delivery requirements) to align agent purchasing decisions with demonstrated preferences over time." },
        { name: "Trust & Safety Models (fraud prevention)", description: "Models detecting when agentic purchase patterns deviate from user preferences or exhibit anomalous behaviours, protecting consumers from agent manipulation by retailers." },
      ],
      companies: [
        { name: "OpenAI (Operator)", description: "OpenAI's agentic web browsing system capable of completing retail purchases autonomously. OpenAI has partnered with Target and other major retailers for agentic commerce integration." },
        { name: "Perplexity AI (Buy with Pro)", description: "Agentic shopping feature enabling direct purchases through Perplexity's AI interface. Early indicator of the shift from search-to-retailer to AI-mediated purchase." },
        { name: "SAP (Storefront MCP Server)", description: "SAP Commerce Cloud MCP Server enabling AI agents to query product catalogues, check inventory, and initiate checkout programmatically. Pioneer of agentic commerce infrastructure standards." },
        { name: "Shopify", description: "Shopify's MCP server for Storefront API enables AI agents to browse and purchase across Shopify's 2M+ merchant ecosystem. Building agentic checkout capabilities into their platform." },
        { name: "Amazon (Alexa+ AI Agent)", description: "Amazon's upgraded Alexa with agentic capabilities — browsing, comparing, and purchasing across Amazon's catalogue and third-party integrations autonomously." },
      ],
      impact: [
        { label: "Projected AI-mediated commerce by 2030 (McKinsey)", value: "$3–5T", color: "green" },
        { label: "AI agent referral traffic growth (2024–2025)", value: "+670% YoY", color: "green" },
        { label: "Current AI agent e-commerce session share", value: "0.82%", color: "amber" },
        { label: "Retailer SEO/discovery model disruption risk", value: "Very High", color: "amber" },
      ],
      additionalContext:
        "Agentic commerce fundamentally challenges the retailer's relationship with the customer — when an AI agent makes purchases on a shopper's behalf, the traditional discovery, consideration, and conversion funnel no longer applies. Retailers must build for programmatic access (MCP servers, structured APIs) and agent trust (transparent pricing, no dark patterns) to remain relevant in an agentic world.",
    },
  ],
];
