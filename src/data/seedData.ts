import type { PortfolioState } from '../types/portfolio';

export const STORAGE_KEY = 'chandan_ba_portfolio_v1';

export const HERO_IMAGE = '/src/assets/images/hero_analyst_workspace_1798612503711.jpg';
export const CHURN_IMAGE = '/src/assets/images/project_churn_analytics_1798612505212.jpg';
export const SUPPLY_CHAIN_IMAGE = '/src/assets/images/project_supply_chain_1798612505302.jpg';
export const FINTECH_IMAGE = '/src/assets/images/project_fintech_payments_1798612505312.jpg';
export const RETAIL_IMAGE = '/src/assets/images/project_retail_pricing_1798612505572.jpg';

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  version: 1,
  profile: {
    name: 'Chandan',
    role: 'Business Analyst & Strategy Specialist',
    location: 'Bengaluru, India · Open to Remote',
    headline: 'Turning complex operational data into clear business decisions.',
    subheadline:
      'I bridge executive strategy and hands-on analytics—building SQL models, BI dashboards, and structured case studies that drive measurable revenue and margin growth.',
    bio: 'Over the past five years, I have partnered with product, finance, and operations leaders across SaaS, retail, and fintech teams. My work focuses on isolating root causes behind stalled metrics, writing clear business requirements, and translating fragmented datasets into executive-ready recommendations.',
    approach:
      'Every engagement follows a disciplined four-stage loop: frame the decision before querying the data, validate assumptions with stakeholders early, quantify scenarios rigorously, and deliver dashboards or specs teams genuinely adopt.',
    email: 'chandan.ips.45@gmail.com',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    youtubeChannelUrl: 'https://youtube.com',
    resumeUrl: '',
    customStatValue: '$4.8M',
    customStatLabel: 'Documented annual impact',
    certifications: [
      {
        id: 'cert-1',
        title: 'IIBA Certified Business Analysis Professional (CBAP) Track',
        issuer: 'International Institute of Business Analysis',
        year: '2025',
      },
      {
        id: 'cert-2',
        title: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
        issuer: 'Microsoft',
        year: '2024',
      },
      {
        id: 'cert-3',
        title: 'Google Data Analytics Professional Certificate',
        issuer: 'Google',
        year: '2023',
      },
    ],
  },
  items: [
    {
      id: 'item-saas-churn',
      kind: 'case-study',
      title: 'Reducing Mid-Market SaaS Churn via Cohort Diagnostics',
      subtitle: 'Diagnosing post-onboarding drop-off across 1,400 enterprise accounts',
      category: 'SQL & Analytics',
      client: 'B2B Cloud Platform',
      industry: 'Enterprise SaaS',
      year: '2026',
      duration: '8 Weeks',
      featured: true,
      coverImage: CHURN_IMAGE,
      headlineMetric: '-28%',
      headlineMetricLabel: 'Annual logo churn',
      summary:
        'Unpacked 24 months of product telemetry, CRM notes, and support tickets to identify the exact onboarding milestone predicting 12-month renewal.',
      problemStatement:
        'Net Revenue Retention slipped from 109% to 94% over three consecutive quarters. Sales blamed pricing pressure, while Customer Success cited product complexity. Leadership lacked a unified view connecting early usage behavior to contract renewals.',
      methodology:
        'Merged billing logs, product events, and Zendesk escalations in SQL. Built survival curves by acquisition channel and segment, then ran logistic regression to pinpoint leading churn indicators within the first 45 days of onboarding.',
      findings: [
        'Accounts failing to invite at least 4 active teammates within Day 21 churned at 3.4x the baseline rate.',
        'Billing disputes tied to unclear seat overage alerts accounted for 31% of escalated downgrade tickets.',
        'High-touch implementation calls reduced time-to-value by 19 days for customers migrating from legacy tools.',
      ],
      solution:
        'Redesigned the customer health scorecard inside Power BI, introduced automated Day-14 activation playbooks for CSMs, and authored a concise PRD replacing surprise overage fees with tiered threshold warnings.',
      deliverables: [
        'Executive Churn Root-Cause Deck',
        'SQL Cohort & Survival Model',
        'Live Power BI Retention Health Dashboard',
        'Tiered Billing Alert PRD',
      ],
      tools: ['SQL', 'Power BI', 'Python', 'Salesforce', 'Jira'],
      metrics: [
        { id: 'm1', label: 'Annual Logo Churn', before: '18.4%', after: '13.2%', change: '-28%' },
        { id: 'm2', label: 'Net Revenue Retention', before: '94%', after: '108%', change: '+14 pts' },
        { id: 'm3', label: 'Time to First Value', before: '41 days', after: '22 days', change: '-46%' },
        { id: 'm4', label: 'ARR Protected', before: '$0', after: '$1.9M', change: '+$1.9M' },
      ],
      createdAt: '2026-02-14',
    },
    {
      id: 'item-supply-chain',
      kind: 'case-study',
      title: 'Regional Fulfillment & Safety Stock Optimization',
      subtitle: 'Rebalancing inventory buffers across 6 distribution hubs',
      category: 'Strategy',
      client: 'Multi-Channel Apparel Retailer',
      industry: 'Retail Supply Chain',
      year: '2025',
      duration: '10 Weeks',
      featured: false,
      coverImage: SUPPLY_CHAIN_IMAGE,
      headlineMetric: '$1.6M',
      headlineMetricLabel: 'Working capital freed',
      summary:
        'Eliminated chronic stockouts in high-velocity SKUs while reducing excess warehouse carrying costs through demand variance segmentation.',
      problemStatement:
        'Despite holding 64 days of inventory on average, top-selling SKUs experienced frequent weekend stockouts. Buyers relied on flat percentage buffers that ignored supplier lead-time volatility and regional seasonality.',
      methodology:
        'Performed ABC-XYZ SKU classification across 14,500 items, audited supplier delivery reliability from ERP purchase orders, and constructed a dynamic reorder-point model with sensitivity scenarios in Excel and SQL.',
      findings: [
        '18% of slow-moving SKUs consumed 44% of prime shelf capacity across the two largest regional hubs.',
        'Supplier lead-time variance drove 2.1x more stockouts than forecast error itself.',
        'Consolidating replenishment cycles from weekly to bi-weekly for Class-C items cut freight overhead meaningfully.',
      ],
      solution:
        'Deployed a weekly replenishment exception dashboard highlighting only SKUs breaching dynamic safety thresholds and established SLA scorecards for quarterly supplier reviews.',
      deliverables: [
        'ABC-XYZ Segmentation Workbook',
        'Dynamic Reorder Point SQL View',
        'Supplier Lead-Time SLA Scorecard',
      ],
      tools: ['SQL', 'Excel Modeling', 'Tableau', 'ERP Analytics'],
      metrics: [
        { id: 'm5', label: 'Working Capital Tied Up', before: '$9.4M', after: '$7.8M', change: '-$1.6M' },
        { id: 'm6', label: 'In-Stock Rate (Top SKUs)', before: '89.1%', after: '97.4%', change: '+8.3 pts' },
        { id: 'm7', label: 'Expedited Freight Spend', before: '$420K/yr', after: '$255K/yr', change: '-39%' },
      ],
      createdAt: '2025-11-08',
    },
    {
      id: 'item-fintech-payments',
      kind: 'project',
      title: 'Executive Checkout Funnel & Authorization Walkthrough',
      subtitle: 'Diagnosing silent payment failures across mobile and web wallets',
      category: 'BI & Dashboards',
      client: 'Payments Operations',
      industry: 'FinTech',
      year: '2025',
      duration: '5 Weeks',
      featured: false,
      coverImage: FINTECH_IMAGE,
      headlineMetric: '+4.2%',
      headlineMetricLabel: 'Approval rate lift',
      summary:
        'Built an end-to-end payment gateway diagnostic dashboard mapping issuer decline codes, retry rules, and regional latency bottlenecks.',
      problemStatement:
        'Checkout abandonment spiked among first-time buyers using debit cards and local wallets. Product teams saw raw error counts without knowing whether declines originated from fraud rules, issuer timeouts, or UI validation.',
      methodology:
        'Standardized decline reason codes across three payment processors, mapped soft vs. hard declines, and tracked post-retry recovery across card networks in an interactive BI briefing deck.',
      findings: [
        'Smart routing across backup acquirers recovered 41% of soft issuer timeouts.',
        'Overly strict velocity rules falsely blocked repeat buyers transacting from new mobile networks.',
      ],
      solution:
        'Delivered a unified monitoring cockpit for Payments Ops and partnered with engineering to roll out staged retry logic and clearer customer recovery prompts.',
      deliverables: [
        'Unified Decline Taxonomy',
        'Interactive Power BI Funnel Dashboard',
        'A/B Test Measurement Framework',
      ],
      tools: ['Power BI', 'DAX', 'SQL', 'Figma', 'A/B Testing'],
      metrics: [
        { id: 'm8', label: 'Payment Approval Rate', before: '88.3%', after: '92.5%', change: '+4.2 pts' },
        { id: 'm9', label: 'Recovered GMV (Quarterly)', before: '$0', after: '$1.3M', change: '+$1.3M' },
      ],
      createdAt: '2025-08-22',
    },
    {
      id: 'item-retail-pricing',
      kind: 'case-study',
      title: 'Markdown Timing & Margin Recovery in Omnichannel Retail',
      subtitle: 'Balancing end-of-season sell-through with gross margin protection',
      category: 'Strategy',
      client: 'Home & Lifestyle Brand',
      industry: 'Omnichannel Retail',
      year: '2025',
      duration: '6 Weeks',
      featured: false,
      coverImage: RETAIL_IMAGE,
      headlineMetric: '+310 bps',
      headlineMetricLabel: 'Gross margin gain',
      summary:
        'Replaced blanket seasonal discounts with elasticity-informed markdown tiers tailored by store cluster and remaining inventory weeks.',
      problemStatement:
        'Store managers applied uniform 40% markdowns across all regions at week 8 of each season, unnecessarily eroding full-price margin in flagship stores while still leaving excess stock in secondary markets.',
      methodology:
        'Evaluated historical price-elasticity curves across 42 stores, clustered locations by footfall and full-price sell-through velocity, and modeled phased markdown scenarios before seasonal lock-in.',
      findings: [
        'Flagship stores sold through 78% of seasonal hero items at full price or 15% off—making 40% blanket cuts pure margin leakage.',
        'Shifting excess stock to outlet-adjacent clusters preserved $380K in seasonal gross profit.',
      ],
      solution:
        'Rolled out a tiered markdown decision matrix and weekly sell-through tracker enabling merchandising leads to adjust discounts dynamically by cluster.',
      deliverables: [
        'Store Cluster Elasticity Model',
        'Markdown Playbook & Governance Policy',
        'Merchandising Executive Tracker',
      ],
      tools: ['SQL', 'Excel Solver', 'Looker Studio', 'Pricing Strategy'],
      metrics: [
        { id: 'm10', label: 'Seasonal Gross Margin', before: '51.2%', after: '54.3%', change: '+310 bps' },
        { id: 'm11', label: 'End-of-Season Leftover Stock', before: '21%', after: '12%', change: '-9 pts' },
      ],
      createdAt: '2025-05-19',
    },
  ],
  skills: [
    {
      id: 'sk-sql',
      name: 'SQL (CTEs, Window Functions, Query Tuning)',
      group: 'Data & Querying',
      level: 'Expert',
      proficiency: 95,
      note: 'PostgreSQL, BigQuery, Snowflake',
    },
    {
      id: 'sk-excel',
      name: 'Financial & Scenario Modeling in Excel',
      group: 'Data & Querying',
      level: 'Expert',
      proficiency: 94,
      note: 'Sensitivity analysis, Solver, Power Query',
    },
    {
      id: 'sk-python',
      name: 'Python for Data Analysis',
      group: 'Data & Querying',
      level: 'Advanced',
      proficiency: 80,
      note: 'Pandas, cohort modeling, EDA notebooks',
    },
    {
      id: 'sk-powerbi',
      name: 'Power BI & DAX Data Modeling',
      group: 'BI & Visualization',
      level: 'Expert',
      proficiency: 92,
      note: 'Star schemas, executive scorecards, RLS',
    },
    {
      id: 'sk-tableau',
      name: 'Tableau & Looker Studio',
      group: 'BI & Visualization',
      level: 'Advanced',
      proficiency: 84,
      note: 'Funnel diagnostics, interactive storytelling',
    },
    {
      id: 'sk-story',
      name: 'Executive Storytelling & KPI Design',
      group: 'BI & Visualization',
      level: 'Expert',
      proficiency: 90,
      note: 'Board decks, narrative memos, North Star metrics',
    },
    {
      id: 'sk-req',
      name: 'Requirements Engineering & PRDs',
      group: 'Business Strategy & Process',
      level: 'Expert',
      proficiency: 93,
      note: 'User stories, acceptance criteria, BRDs',
    },
    {
      id: 'sk-bpmn',
      name: 'Process Mapping & Gap Analysis',
      group: 'Business Strategy & Process',
      level: 'Advanced',
      proficiency: 86,
      note: 'BPMN 2.0, As-Is / To-Be workflows',
    },
    {
      id: 'sk-ab',
      name: 'Experimentation & Root-Cause Analysis',
      group: 'Business Strategy & Process',
      level: 'Advanced',
      proficiency: 85,
      note: 'A/B testing, fishbone, cohort retention',
    },
  ],
};
