/**
 * Anonymized case study data — no client names or client website URLs.
 */
const PortfolioData = {
  base: "https://muhammadhariskhan.com",

  img(path) {
    /* Prefer local assets; live site mirrors under /assets/images */
    if (path.startsWith("/images/")) {
      return `assets${path}`;
    }
    if (path.startsWith("assets/") || path.startsWith("http")) {
      return path;
    }
    return `${this.base}${path}`;
  },

  section(folder, page, title, description, metrics, highlights, useLocal) {
    const screenshot = useLocal
      ? `assets/images/projects/${folder}/${page}`
      : this.img(`/images/projects/${folder}/${page}`);
    return {
      title,
      description,
      screenshot,
      metrics,
      highlights,
    };
  },

  projects: [
    {
      id: "adu-contractor",
      title: "ADU & Home Remodeling",
      subtitle: "Google Ads Management",
      category: "google-ads",
      industry: "Home Remodeling & ADU · San Francisco Bay Area",
      duration: "Mar 2026 – Jul 2026 · Ongoing",
      services: "Google Ads, Lead Gen",
      tags: ["Google Ads", "Lead Gen", "GTM"],
      description:
        "107.99 conversions at $620 cost/conv across 5 restructured campaigns in under 4 months",
      overview:
        "A San Francisco Bay Area ADU and home remodeling contractor needed a full Google Ads turnaround after account takeover on March 18, 2026 — rebuilding campaign structure, conversion tracking, and reporting to generate qualified leads and calls for ADUs, full home remodels, and custom home builds.",
      challenge:
        "The account had fragmented campaign structure, unreliable conversion tracking with no phone or website call data, a paid retargeting campaign converting at 0% despite meaningful spend, and no proactive reporting system for channel, asset, and keyword-level optimization.",
      solution:
        "Restructured into 5 service-line campaigns and 9 intent-based ad groups with Maximize Conversions bidding, rebuilt GTM tracking with 11 tags for phone and website call conversions, built 3 Performance Max asset groups rated Excellent, and deployed 20+ saved reports across daily, weekly, and monthly cadences.",
      resultSummary:
        "In under 4 months of managing this account — restructuring campaigns, rebuilding conversion tracking, and standing up a full reporting system — the account is generating 107.99 conversions against $67K in spend, with clear visibility into what's working at the channel, asset, and keyword level. Engagement is ongoing.",
      pdfUrl: "assets/images/projects/adu-home-remodeling/case-study.pdf",
      image: "assets/images/projects/covers/adu.png",
      metrics: [
        { value: "107.99", label: "Conversions" },
        { value: "$620", label: "Cost / Conv." },
      ],
      modalMetrics: [
        { value: "$67.0K", label: "Total Spend" },
        { value: "107.99", label: "Leads & Calls" },
        { value: "$620", label: "Cost / Conv." },
        { value: "3,926", label: "Total Clicks" },
      ],
      deliverables: [
        "5 focused campaigns: ADUs, Full Home Remodels, Custom Home Build, PMax, Retargeting",
        "9 intent-based ad groups with Maximize Conversions bidding",
        "GTM rebuild — 11 tags, phone & website call tracking",
        "3 PMax asset groups with Excellent ad strength",
        "Custom reporting — 20+ saved daily, weekly & monthly reports",
      ],
      sections: [],
    },
    {
      id: "bay-area-roofing",
      title: "Bay Area Roofing",
      subtitle: "Google Ads Management",
      category: "google-ads",
      industry: "Roofing Contractor · San Francisco Bay Area",
      duration: "Mar 2026 – Jun 2026 · Ongoing",
      services: "Google Ads, Lead Gen",
      tags: ["Google Ads", "Lead Gen", "PMax"],
      description:
        "183 leads and calls at $305 cost/conv on $55.9K spend across Search and Performance Max",
      overview:
        "A San Francisco Bay Area roofing contractor needed Google Ads management to generate high-intent roofing leads — covering repair, install/replacement, commercial, metal roofing, and brand demand — with reliable reporting and continuous creative testing.",
      challenge:
        "Roofing keywords are competitive and expensive. The account needed clearer campaign structure by service line, better exclusion of wasteful placements, stronger PMax creative testing, and a reporting system that supported proactive optimization without manual pulls.",
      solution:
        "Structured 6+ Search campaigns by service intent with Target CPA bidding, continuously refreshed Performance Max image assets (top assets at 2.3–3.0% interaction), excluded zero-converting Search Partners spend, used YouTube as a low-cost awareness layer, and built 15+ saved daily/weekly/monthly reports.",
      resultSummary:
        "From Feb–Jun 2026 the account generated 183 conversions on $55.9K spend at $305 cost/conv with 9,130 clicks. Search drove the highest-quality conversions while reporting infrastructure kept optimization proactive.",
      pdfUrl: "assets/images/projects/bay-area-roofing/case-study.pdf",
      image: "assets/images/projects/covers/bay-area-roofing.png",
      metrics: [
        { value: "183", label: "Leads & Calls" },
        { value: "$305", label: "Cost / Conv." },
      ],
      modalMetrics: [
        { value: "$55.9K", label: "Total Spend" },
        { value: "183", label: "Conversions" },
        { value: "$305", label: "Cost / Conv." },
        { value: "9,130", label: "Total Clicks" },
      ],
      deliverables: [
        "6+ Search campaigns by roofing service line with Target CPA",
        "Performance Max creative testing and asset refresh",
        "Search Partners waste flagged and reallocated",
        "YouTube awareness layer for low-cost reach",
        "15+ saved reports — daily, weekly, and monthly cadence",
      ],
      sections: [],
    },
    {
      id: "apparel-brand",
      title: "Apparel Brand",
      subtitle: "Google Merchant Center Management",
      category: "merchant-center",
      industry: "Apparel & Novelty Goods · United States",
      duration: "Ongoing",
      services: "Merchant Center, eCommerce",
      tags: ["Merchant Center", "eCommerce"],
      description:
        "99.6% product approval across 2.36K SKUs with Great store quality and doubled free listing clicks",
      overview:
        "An apparel and novelty goods brand needed Google Merchant Center management to maintain a high-approval catalog, strong store quality ratings, and growing organic Shopping visibility across a 2.36K-SKU graphic apparel catalog.",
      challenge:
        "The catalog needed steady growth without rising disapprovals, shipping and store quality signals had to meet US apparel benchmarks, and free listing traffic was light with purchase attribution still near zero before optimization.",
      solution:
        "Maintained near-full catalog approval at 99.6%, configured complete US shipping, improved store quality to Great with 99% high-resolution image coverage, verified the account for paid Shopping launch, and grew free listing clicks and purchase rate through ongoing feed and experience optimization.",
      pdfUrl: "assets/images/projects/apparel-brand/case-study.pdf",
      image: "assets/images/projects/covers/red-dog.png",
      metrics: [
        { value: "99.6%", label: "Approval Rate" },
        { value: "2.36K", label: "SKUs" },
      ],
      modalMetrics: [
        { value: "2.36K", label: "Total Products" },
        { value: "99.6%", label: "Approval Rate" },
        { value: "Great", label: "Store Quality" },
        { value: "8.0%", label: "Purchase Rate" },
      ],
      deliverables: [
        "Merchant Center catalog management across 2.36K SKUs",
        "US shipping policies with complete configuration",
        "Store quality optimization — images, returns & browsing experience",
        "Business verification for paid Shopping campaign launch",
        "Free listings analytics — clicks, CTR & purchase rate tracking",
      ],
      sections: [],
    },
    {
      id: "multi-region-apparel",
      title: "Multi-Region Apparel",
      subtitle: "Google Merchant Center Management",
      category: "merchant-center",
      industry: "Apparel & Footwear · Multi-Region (US, UK, Canada, EU)",
      duration: "Ongoing",
      services: "Merchant Center, eCommerce",
      tags: ["Merchant Center", "eCommerce"],
      description:
        "16.4K-SKU multi-region catalog with Top Quality Store status and Exceptional quality score",
      overview:
        "An apparel and footwear brand operating across the US, UK, Canada, and EU needed Google Merchant Center management to maintain Top Quality Store status, grow catalog approvals across 16.4K SKUs, and optimize multi-market shipping, store quality, and product-level analytics.",
      challenge:
        "The catalog had 6.48K limited and 202 not-approved products, promotions rejection rate at 100% was dragging store quality, and pricing benchmarks varied across US, UK, and Canadian storefronts — requiring ongoing feed cleanup, multi-country shipping setup, and merchandising intelligence.",
      solution:
        "Grew approved products from ~7K to 15K+ over 90 days, configured complete shipping across 7 markets, achieved Exceptional overall quality with Top Quality Store badges in US and Canada, activated 3.07K product reviews, and built analytics workflows for clicks, pricing benchmarks, and competitor monitoring.",
      pdfUrl: "assets/images/projects/multi-region-apparel/case-study.pdf",
      image: "assets/images/projects/covers/apollo.png",
      metrics: [
        { value: "16.4K", label: "SKUs" },
        { value: "Exceptional", label: "Quality Score" },
      ],
      modalMetrics: [
        { value: "16.4K", label: "Total Products" },
        { value: "9.71K", label: "Approved" },
        { value: "Exceptional", label: "Store Quality" },
        { value: "4.0 / 5", label: "Store Rating" },
      ],
      deliverables: [
        "Multi-region catalog management across 16.4K SKUs",
        "7-market shipping & returns configuration",
        "Top Quality Store status — US & Canada",
        "Product reviews integration — 3.07K reviews live",
        "Analytics — pricing benchmarks, competitors & top sellers",
      ],
      sections: [],
    },
    {
      id: "luxury-apartments",
      title: "Luxury Apartments",
      subtitle: "Google Ads Management",
      category: "google-ads",
      industry: "Luxury Apartments · Stamford, CT & Jersey City, NJ",
      duration: "Apr 2026 – Jul 2026",
      services: "Google Ads, Lead Gen",
      tags: ["Google Ads", "Lead Gen"],
      description:
        "6,812 apartment leads at $26.86 CPA across 8 Search and Performance Max campaigns",
      overview:
        "A premium waterfront apartment community with luxury residences in Stamford, CT and Jersey City, NJ needed Google Ads to drive high-quality apartment inquiry leads at scale while maintaining efficient cost-per-conversion across multiple properties and locations.",
      challenge:
        "Luxury apartment advertising on Google Ads presents unique challenges — high competition, expensive keywords, and a long consideration cycle. The account needed to scale lead volume across two distinct property locations, maintain a low CPA in a competitive rental market, capture renters at different intent stages, and maximize Performance Max efficiency alongside Search campaigns.",
      solution:
        "Built separate Performance Max campaigns per property, layered Search campaigns for branded and location-specific queries, implemented Maximize Conversions with Target CPA bidding, created themed asset groups, set up callout extensions driving 55K+ clicks, optimized device bidding for mobile-dominant renters, and segmented an additional Norwalk property as a separate PMax campaign.",
      pdfUrl: "assets/images/projects/luxury-apartments/case-study.pdf",
      image: "assets/images/projects/covers/harbor-point.png",
      metrics: [
        { value: "6,812", label: "Leads" },
        { value: "$26.86", label: "CPA" },
      ],
      modalMetrics: [
        { value: "6,812", label: "Total Leads" },
        { value: "$26.86", label: "Average CPA" },
        { value: "$183.1K", label: "Total Spend" },
        { value: "$245.2K", label: "Conv. Value" },
      ],
      deliverables: [
        "8 campaigns — Search + Performance Max across 3 properties",
        "Separate PMax per location for property-level control",
        "Smart bidding — Maximize Conversions with Target CPA",
        "Callout extensions: Contact, Apply Today, Schedule a Tour",
        "17 conversion actions — forms, calls & engagement tracking",
      ],
      sections: [],
    },
    {
      id: "multi-franchise-restoration",
      title: "Multi-Franchise Restoration",
      subtitle: "Google Ads Management",
      category: "google-ads",
      industry: "Emergency Restoration · New York & New England",
      duration: "Multi-location · Ongoing",
      services: "Google Ads, Multi-Location Lead Gen",
      tags: ["Google Ads", "Lead Gen", "Multi-Location"],
      description:
        "7,048 service leads across 13 franchises at $225 avg. CPA on $1.59M managed spend",
      overview:
        "A national restoration franchise network needed Google Ads management across 13 locations in New York and New England — generating emergency service leads for water damage, fire cleanup, mold remediation, biohazard, and specialty cleaning while keeping franchise-level budgets and geo routing accurate.",
      challenge:
        "Each franchise had different service areas, budgets, and competitive landscapes. Emergency restoration keywords are extremely high-cost, leads must route to the correct franchise by zip and service type, and campaign structures needed to separate branded, non-branded, and service-specific traffic across 13 accounts simultaneously.",
      solution:
        "Built separate campaigns per franchise with zip-level geo-targeting, segmented brand vs non-brand vs service-specific campaigns, implemented Maximize Conversions bidding, structured sitelinks by service line, created Performance Max asset groups with 46+ search themes per franchise, and optimized for mobile-dominant emergency search behavior.",
      resultSummary:
        "The multi-franchise system delivered 7,048 emergency restoration leads across 13 locations with $1.587M managed spend, 25.9M impressions, 219K clicks, and an 81.5% optimization score.",
      pdfUrl: "assets/images/projects/multi-franchise-restoration/case-study.pdf",
      image: "assets/images/projects/covers/multi-franchise-restoration.png",
      metrics: [
        { value: "7,048", label: "Service Leads" },
        { value: "$225", label: "Avg. CPA" },
      ],
      modalMetrics: [
        { value: "$1.59M", label: "Total Spend" },
        { value: "7,048", label: "Total Leads" },
        { value: "$225", label: "Avg. CPA" },
        { value: "13", label: "Franchises" },
      ],
      deliverables: [
        "13 franchise accounts with zip-level geo targeting",
        "Brand / non-brand / service-specific campaign segmentation",
        "Maximize Conversions bidding across active campaigns",
        "PMax asset groups with 46+ search themes per franchise",
        "Device, daypart, and optimization-score monitoring at scale",
      ],
      sections: [],
    },
  ],
};

/* Populate case study sections */
(function initPortfolioSections() {
  const d = PortfolioData;
  const p = (id) => d.projects.find((x) => x.id === id);

  /* ADU — content + screenshots from case study PDF */
  p("adu-contractor").sections = [
    d.section(
      "adu-home-remodeling",
      "page-01.png",
      "Account-Level Performance Overview",
      "Took over the account on March 18, 2026. In roughly 3 months, scaled the account to 119,377 impressions, 3,926 clicks and 107.99 conversions on $67,006 in spend. Conversions (incl. projected) trended steadily upward as campaign structure, bidding, and tracking were rebuilt — visible in the green trendline overtaking cost and impressions in the second half of the period.",
      [
        { value: "107.99", label: "Conversions (Leads & Calls)" },
        { value: "$620", label: "Cost / Conv." },
        { value: "3,926", label: "Total Clicks" },
        { value: "$67,006", label: "Total Spend" },
      ],
      ["Mar 18 – Jul 1, 2026", "$67,006 total spend", "107.99 conversions generated"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-02.png",
      "Campaign-Level Performance Breakdown",
      "Account restructured into 5 focused campaigns by service line: ADUs, Full Home Remodels, Custom Home Build, a Performance Max prospecting layer, and a retargeting layer. ADUs - Search is the strongest performer at $742.92 cost/conversion with a 3.47% conversion rate, followed by Full Home Remodels at $697.61. Identified the paid retargeting campaign converting at 0% despite meaningful spend and flagged it for budget reallocation.",
      [
        { value: "5", label: "Active Campaigns" },
        { value: "$742.92", label: "ADUs Search Cost/Conv." },
        { value: "3.47%", label: "ADUs Conv. Rate" },
        { value: "$697.61", label: "Remodels Cost/Conv." },
      ],
      ["5 active campaigns", "Best: ADUs - Search ($742.92 cost/conv)", "3.47% conv. rate on top campaign"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-02.png",
      "Channel & Network Diagnosis",
      "Google Search is the primary driver of quality traffic, taking 71.6% of clicks at a $21.94 average CPC vs. $4.79 on cross-network placements. Channel-level reporting was used to separate Search, Display, Search Partners, Maps and YouTube performance within each campaign — surfacing under-converting placements for exclusion and reallocating budget toward Search, where conversion quality is highest.",
      [
        { value: "71.6%", label: "Search Share of Clicks" },
        { value: "$21.94", label: "Search Avg. CPC" },
        { value: "$4.79", label: "Cross-Network Avg. CPC" },
        { value: "Search", label: "Best Conv. Quality" },
      ],
      ["Search: 71.6% of clicks", "$21.94 avg. CPC on Search", "Highest conversion quality on Search"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-03.png",
      "PMax Asset Group Performance",
      'Built and manage 3 Performance Max asset groups — ADU Builders, Full Home Remodel, and Custom Home Builds — each stocked with 19+ images and 5-12 videos per group. All three currently hold an "Excellent" Ad Strength rating, with creative assets refreshed on a rolling basis based on interaction rate.',
      [
        { value: "3", label: "PMax Asset Groups" },
        { value: "19+", label: "Images Per Group" },
        { value: "5–12", label: "Videos Per Group" },
        { value: "Excellent", label: "Ad Strength Rating" },
      ],
      ['All rated "Excellent" ad strength', "19+ images per group", "5–12 videos per group"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-03.png",
      "Ad Group Structure & Bid Strategy",
      "Restructured ad groups around buyer intent rather than broad match themes — separating Garage → ADU Conversion, Remodeling Company Intent, Design Build Custom Homes, and a dedicated retargeting ad group for non-converting visitors. Paused legacy ad groups that were consuming budget without matching current intent, consolidating spend into higher-performing groups. Maximize Conversions bidding applied across all active campaigns.",
      [
        { value: "9", label: "Active Ad Groups" },
        { value: "Max Conv.", label: "Bidding Strategy" },
        { value: "2", label: "Legacy Groups Paused" },
        { value: "Intent", label: "Based Structure" },
      ],
      ["9 active ad groups", "Maximize Conversions bidding", "Legacy ad groups paused to consolidate spend"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-04.png",
      "Custom Reporting Infrastructure",
      "Built a full reporting system inside Google Ads: daily snapshots (device, search terms, conversions, campaign), weekly reports (PMax, location, device, campaign, RSA, ad group, keyword, search term deep-dives), and monthly deep-dives (landing page performance, auction insights, keyword trend, search term expansion, campaign trends).",
      [
        { value: "20+", label: "Saved Reports" },
        { value: "Daily", label: "Campaign Snapshots" },
        { value: "Weekly", label: "Deep-Dive Reports" },
        { value: "Monthly", label: "Auction & Keyword Trends" },
      ],
      ["20+ saved reports", "Daily, weekly & monthly cadence", "Visibility without manual pulls"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-05.png",
      "Conversion Tracking Rebuild (Google Tag Manager)",
      "Rebuilt conversion tracking end-to-end in GTM alongside campaign management — the container now runs 11 tags, 4 triggers and 13 variables, spanning Google Ads, GA4, Bing, and Microsoft Clarity. Added phone link click and website call conversions, giving accurate call-tracking data critical for a lead-gen business where phone calls are a primary conversion path.",
      [
        { value: "11", label: "GTM Tags" },
        { value: "4", label: "Triggers" },
        { value: "13", label: "Variables" },
        { value: "Apr 2026", label: "Call Tracking Live" },
      ],
      ["Phone & website call tracking added", "Google Ads, GA4, Bing, Clarity", "End-to-end GTM rebuild"],
      true
    ),
  ];

  p("bay-area-roofing").sections = [
    d.section(
      "bay-area-roofing",
      "cover.png",
      "Account-Level Performance Overview",
      "183 leads generated on $55.9K spend at $305 cost/conv across Feb–Jun 2026, with 9,130 clicks and upward conversion trends through April before a planned budget reallocation in late May.",
      [
        { value: "183", label: "Conversions" },
        { value: "$305", label: "Cost / Conv." },
        { value: "9,130", label: "Total Clicks" },
        { value: "$55.9K", label: "Total Spend" },
      ],
      ["Feb–Jun 2026", "High-intent roofing traffic", "Industry avg ~$400+ CPA"],
      true
    ),
    d.section(
      "bay-area-roofing",
      "cover.png",
      "PMax Creative & Channel Diagnosis",
      "Continuously refreshed Performance Max image assets — top assets hit 2.3–3.0% interaction rates. Search drove the highest-quality conversions; Search Partners overspend with zero conversions was flagged for reallocation; YouTube used as a low-cost awareness layer.",
      [
        { value: "3.05%", label: "Best Asset CTR" },
        { value: "Search", label: "Best Conv. Quality" },
        { value: "$0", label: "Search Partners Conv." },
        { value: "15+", label: "Saved Reports" },
      ],
      ["Rolling creative testing", "Search Partners excluded", "Daily + weekly reporting"],
      true
    ),
  ];

  p("apparel-brand").sections = [
    d.section("apparel-brand", "cover.png", "Merchant Center Overview", "Near-fully-approved catalog with 2.36K total products — 2.35K Approved, 17 Limited, and just 1 Not Approved. Store quality rates Great overall.", [{ value: "2.36K", label: "Total Products" }, { value: "2.35K", label: "Approved" }, { value: "17", label: "Limited" }, { value: "1", label: "Not Approved" }], ["2.36K products", "2.35K approved (99.6%)", "Store quality: Great"], true),
    d.section("apparel-brand", "cover.png", "Products & Store — Catalog Growth", "Approved catalog growing steadily from ~1.8K in early April to 2.35K by late June, with disapprovals held to a thin band.", [{ value: "~1.8K", label: "Start (Apr)" }, { value: "2.35K", label: "Approved (Jun)" }, { value: "2,353", label: "Merchant-Supplied" }, { value: "7", label: "Auto-Found" }], ["Catalog grew ~1.8K → 2.35K in 90 days", "7 products auto-found by Google", "Wide graphic apparel SKU range"], true),
    d.section("apparel-brand", "cover.png", "Shipping & Returns Configuration", "US shipping with Advanced policies covering 8–11 day delivery windows and complete configuration status.", [{ value: "2", label: "Shipping Policies" }, { value: "8–11", label: "Delivery Days" }, { value: "Complete", label: "Status" }, { value: "US", label: "Ship Region" }], ["2 shipping policies", "8–11 day delivery", "Complete shipping setup"], true),
    d.section("apparel-brand", "cover.png", "Store Quality & Shopping Experience", "Overall store quality rates Great with 99% high-resolution image coverage and $0.00 return cost rated Exceptional.", [{ value: "Great", label: "Overall Quality" }, { value: "$0.00", label: "Return Cost" }, { value: "99%", label: "High-Res Images" }, { value: "3.5", label: "Images / Offer" }], ["Overall quality: Great", "Return cost: Exceptional", "99% high-res images"], true),
    d.section("apparel-brand", "cover.png", "Marketing — Ad Campaigns Readiness", "Account verified and eligible to advertise with Shopping ad previews live ahead of linking Google Ads.", [{ value: "Verified", label: "Business" }, { value: "Eligible", label: "To Advertise" }, { value: "Shopping", label: "Ad Format" }, { value: "Ready", label: "Paid Launch" }], ["Business verified", "Ready to link Google Ads", "Shopping ad previews live"], true),
    d.section("apparel-brand", "cover.png", "Analytics — Online Store Performance", "Free listing clicks more than doubled — 25 clicks (+108.3%) with purchase rate moving from 0% to 8.0%.", [{ value: "25", label: "Free Listing Clicks" }, { value: "+108.3%", label: "Click Growth" }, { value: "5.0%", label: "CTR" }, { value: "8.0%", label: "Purchase Rate" }], ["Clicks +108.3%", "CTR +115.8%", "Purchase rate: 0% → 8.0%"], true),
  ];

  p("multi-region-apparel").sections = [
    d.section("multi-region-apparel", "cover.png", "Merchant Center Overview", "549 clicks in 28 days on a 16.4K product catalog with Top Quality Store badge in US and Canada.", [{ value: "16.4K", label: "Total Products" }, { value: "9.71K", label: "Approved" }, { value: "549", label: "Clicks (28d)" }, { value: "0", label: "Under Review" }], ["549 clicks (28 days)", "16.4K products", "Top Quality Store (US, Canada)"], true),
    d.section("multi-region-apparel", "cover.png", "Products & Store — Catalog Growth", "Approved volume climbed from ~7K in early April to 15K+ by late June through ongoing feed cleanup.", [{ value: "~7K", label: "Approved (Apr)" }, { value: "15K+", label: "Approved (Jun)" }, { value: "~2x", label: "90-Day Growth" }, { value: "6.48K", label: "Limited" }], ["Approved products up ~2x over 90 days", "Ongoing disapproval resolution"], true),
    d.section("multi-region-apparel", "cover.png", "Store Quality & Shopping Experience", "Exceptional overall quality score in the US with Top Quality Store status and 82% high-resolution images.", [{ value: "Exceptional", label: "Quality (US)" }, { value: "4.0 / 5", label: "Store Rating" }, { value: "82%", label: "High-Res Images" }, { value: "6.3", label: "Images / Offer" }], ["Overall quality: Exceptional", "Top Quality Store badge active", "82% high-res images"], true),
    d.section("multi-region-apparel", "cover.png", "Product Reviews", "3.07K total reviews live on listings with only 4 disapprovals.", [{ value: "3.07K", label: "Total Reviews" }, { value: "4", label: "Disapproved" }, { value: "Live", label: "On Listings" }], ["3.07K total reviews", "4 disapproved", "Ratings live on listings"], true),
    d.section("multi-region-apparel", "cover.png", "Analytics — Online Store Performance", "483 clicks against 97.47K impressions with purchase rate improving 10.9%.", [{ value: "483", label: "Clicks" }, { value: "97.47K", label: "Impressions" }, { value: "0.5%", label: "CTR" }, { value: "+10.9%", label: "Purchase Rate" }], ["483 clicks · 97.47K impressions", "8 purchases", "Purchase rate +10.9%"], true),
    d.section("multi-region-apparel", "cover.png", "Analytics — Product Performance", "Product clicks up 32% with footwear and licensed apparel leading sales.", [{ value: "66", label: "Product Clicks" }, { value: "+32%", label: "Click Growth" }, { value: "+166.7%", label: "Top Mover" }, { value: "Footwear", label: "Top Category" }], ["Product clicks +32%", "Top movers identified", "Footwear & licensed apparel lead"], true),
    d.section("multi-region-apparel", "cover.png", "Analytics — Category & Competitor Summary", "Category demand and competitor benchmarking across US, UK and Canadian storefronts.", [{ value: "Multi", label: "Markets Tracked" }, { value: "Competitors", label: "Identified" }, { value: "Trending", label: "Brands Monitored" }], ["Category demand tracked", "Closest competitors identified", "Trending brands monitored"], true),
  ];

  p("luxury-apartments").sections = [
    d.section("luxury-apartments", "cover.png", "Account Performance Overview", "6,812 apartment inquiry leads at $26.86 CPA on $183,106 spend across luxury properties in Stamford, CT and Jersey City, NJ.", [{ value: "6,812", label: "Total Leads" }, { value: "$26.86", label: "Avg. CPA" }, { value: "237K", label: "Clicks" }, { value: "5.27M", label: "Impressions" }], ["6,812 leads at $26.86 CPA", "8 active campaigns", "70.8% optimization score"], true),
    d.section("luxury-apartments", "cover.png", "Campaign Performance Breakdown", "Performance Max drove majority of volume across property-specific campaigns with strong CPA efficiency.", [{ value: "2,955", label: "Top PMax Conv." }, { value: "$18.94", label: "Best PMax CPA" }, { value: "2,206", label: "2nd PMax Conv." }, { value: "$21.29", label: "2nd PMax CPA" }], ["Property-level PMax structure", "Strong CPA efficiency", "PMax drove majority of volume"], true),
    d.section("luxury-apartments", "cover.png", "Search Campaign Performance", "Search captured high-intent renters across branded and location-specific luxury apartment queries.", [{ value: "464", label: "Search Conv." }, { value: "$71.03", label: "Search CPA" }, { value: "345", label: "Search V2 Conv." }, { value: "$29.52", label: "Search V2 CPA" }], ["High-intent branded queries", "Location-specific Search", "Search V2: $29.52 CPA"], true),
    d.section("luxury-apartments", "cover.png", "Additional Property Campaigns", "Norwalk property segmented as separate PMax campaigns for property-level optimization.", [{ value: "119", label: "PMax Conv." }, { value: "$81.45", label: "PMax CPA" }, { value: "170", label: "Perf Max Conv." }, { value: "$51.89", label: "Perf Max CPA" }], ["Property segmented", "Separate PMax campaigns", "Property-level budget control"], true),
    d.section("luxury-apartments", "cover.png", "Device Performance Insight", "Mobile drove 76% of clicks and 80.7% of conversions — apartment renters search primarily on mobile.", [{ value: "76.0%", label: "Mobile Clicks" }, { value: "80.7%", label: "Mobile Conv." }, { value: "22.6%", label: "Desktop Clicks" }, { value: "18.9%", label: "Desktop Conv." }], ["Mobile: 76% of clicks", "Mobile: 80.7% of conversions", "Desktop strong in conversion rate"], true),
    d.section("luxury-apartments", "cover.png", "Top Performing Ad", "Top search ad achieved 8.88% CTR with 574,675 impressions and 464 conversions.", [{ value: "8.88%", label: "CTR" }, { value: "574,675", label: "Impressions" }, { value: "51,020", label: "Clicks" }, { value: "464", label: "Conversions" }], ["8.88% CTR", "Excellent ad strength", "574K+ impressions"], true),
    d.section("luxury-apartments", "cover.png", "Network & Audience Performance", "PMax drove 73.4% of clicks. Primary audience: 25–34 year olds.", [{ value: "73.4%", label: "PMax Clicks" }, { value: "$1.00", label: "Search CPC" }, { value: "25–34", label: "Primary Age" }, { value: "35–44", label: "Secondary Age" }], ["PMax: 73.4% of clicks", "Search: $1.00 avg CPC", "Core audience: 25–34"], true),
    d.section("luxury-apartments", "cover.png", "Conversion Tracking", "17 conversion actions actively recording across form submissions, phone calls, and engagement.", [{ value: "17", label: "Conv. Actions" }, { value: "3", label: "Tags to Review" }, { value: "Full", label: "Property Coverage" }], ["17 active conversion actions", "Forms, calls & engagement tracked", "3 tags flagged for review"], true),
  ];

  p("multi-franchise-restoration").sections = [
    d.section(
      "multi-franchise-restoration",
      "cover.png",
      "Multi-Franchise Account Overview",
      "7,048 emergency restoration leads across 13 franchise locations with $1.587M managed spend, 25.9M impressions, 219K clicks, and an 81.5% optimization score.",
      [
        { value: "7,048", label: "Total Leads" },
        { value: "$225", label: "Avg. CPA" },
        { value: "13", label: "Franchises" },
        { value: "81.5%", label: "Opt. Score" },
      ],
      ["$1.587M total spend", "25.9M impressions", "219K clicks"],
      true
    ),
    d.section(
      "multi-franchise-restoration",
      "cover.png",
      "Franchise Performance Breakdown",
      "Campaigns segmented per franchise with zip-level geo targeting. Top locations carried the majority of spend and clicks while specialty service campaigns protected brand and service-specific intent.",
      [
        { value: "13", label: "Locations" },
        { value: "Zip", label: "Geo Targeting" },
        { value: "Brand + Non-Brand", label: "Structure" },
        { value: "Service Lines", label: "Segmented" },
      ],
      ["Per-franchise budgets", "Water, mold, fire, biohazard messaging", "Sitelinks by service line"],
      true
    ),
    d.section(
      "multi-franchise-restoration",
      "cover.png",
      "Device & Daypart Insights",
      "Mobile dominates emergency restoration demand at 87.9% of clicks. Sunday and Monday show the highest impression volume — typical of weekend water-damage events discovered at the start of the week.",
      [
        { value: "87.9%", label: "Mobile Clicks" },
        { value: "7.8%", label: "Desktop Clicks" },
        { value: "Sun–Mon", label: "Peak Days" },
        { value: "46+", label: "PMax Themes" },
      ],
      ["Mobile-first emergency intent", "Weekend incident spike", "PMax themes per franchise"],
      true
    ),
  ];
})();

window.PortfolioData = PortfolioData;
