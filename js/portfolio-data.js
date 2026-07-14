/**
 * Case study data synced with https://muhammadhariskhan.com/projects
 */
const PortfolioData = {
  base: "https://muhammadhariskhan.com",

  img(path) {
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
      title: "ADU & Home Remodeling Contractor",
      subtitle: "Google Ads Management",
      category: "google-ads",
      clientUrl: "https://missionhomeremodeling.com/",
      client: "Mission Home Remodeling",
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
      pdfUrl: "assets/images/projects/adu-home-remodeling/MHR_Google_Ads_Case_Study.pdf",
      image: "https://muhammadhariskhan.com/images/Mission_home-remodeling.webp",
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
      id: "red-dog-ranger",
      title: "Red Dog Ranger",
      subtitle: "Google Merchant Center Management",
      category: "merchant-center",
      clientUrl: "https://www.reddogranger.com/",
      client: "Red Dog Ranger",
      industry: "Apparel & Novelty Goods · Georgetown, Texas",
      duration: "Ongoing",
      services: "Merchant Center, eCommerce",
      tags: ["Merchant Center", "eCommerce"],
      description:
        "99.6% product approval across 2.36K SKUs with Great store quality and doubled free listing clicks",
      overview:
        "Red Dog Ranger, an apparel and novelty goods brand based in Georgetown, Texas, needed Google Merchant Center management to maintain a high-approval catalog, strong store quality ratings, and growing organic Shopping visibility across a 2.36K-SKU graphic apparel catalog.",
      challenge:
        "The catalog needed steady growth without rising disapprovals, shipping and store quality signals had to meet US apparel benchmarks, and free listing traffic was light with purchase attribution still near zero before optimization.",
      solution:
        "Maintained near-full catalog approval at 99.6%, configured complete US shipping from Georgetown TX, improved store quality to Great with 99% high-resolution image coverage, verified the account for paid Shopping launch, and grew free listing clicks and purchase rate through ongoing feed and experience optimization.",
      image: "https://muhammadhariskhan.com/images/Red_Dog.png",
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
        "US shipping policies — 8–11 day delivery from Georgetown, TX",
        "Store quality optimization — images, returns & browsing experience",
        "Business verification for paid Shopping campaign launch",
        "Free listings analytics — clicks, CTR & purchase rate tracking",
      ],
      sections: [],
    },
    {
      id: "apollo-moda",
      title: "Apollo Moda",
      subtitle: "Google Merchant Center Management",
      category: "merchant-center",
      clientUrl: "https://apollomoda.com/",
      client: "Apollo Moda",
      industry: "Apparel & Footwear · Multi-Region (US, UK, Canada, EU)",
      duration: "Ongoing",
      services: "Merchant Center, eCommerce",
      tags: ["Merchant Center", "eCommerce"],
      description:
        "16.4K-SKU multi-region catalog with Top Quality Store status and Exceptional quality score",
      overview:
        "Apollo Moda, an apparel and footwear brand operating across the US, UK, Canada, and EU, needed Google Merchant Center management to maintain Top Quality Store status, grow catalog approvals across 16.4K SKUs, and optimize multi-market shipping, store quality, and product-level analytics.",
      challenge:
        "The catalog had 6.48K limited and 202 not-approved products, promotions rejection rate at 100% was dragging store quality, and pricing benchmarks varied across US, UK, and Canadian storefronts — requiring ongoing feed cleanup, multi-country shipping setup, and merchandising intelligence.",
      solution:
        "Grew approved products from ~7K to 15K+ over 90 days, configured complete shipping across 7 markets, achieved Exceptional overall quality with Top Quality Store badges in US and Canada, activated 3.07K product reviews, and built analytics workflows for clicks, pricing benchmarks, and competitor monitoring.",
      image: "https://muhammadhariskhan.com/images/Apollo_Moda.png",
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
        "7-market shipping & returns configuration (US, UK, Canada, EU, UAE)",
        "Top Quality Store status — US & Canada",
        "Product reviews integration — 3.07K reviews live",
        "Analytics — pricing benchmarks, competitors & top sellers",
      ],
      sections: [],
    },
    {
      id: "harbor-point",
      title: "Harbor Point / BLT Live Work Play",
      subtitle: "Google Ads",
      category: "google-ads",
      clientUrl: "https://bltliveworkplay.com/",
      client: "Harbor Point / BLT Live Work Play",
      industry: "Luxury Apartments · Stamford, CT & Jersey City, NJ",
      duration: "Apr 2026 – Jul 2026",
      services: "Google Ads, Lead Gen",
      tags: ["Google Ads", "Lead Gen"],
      description:
        "6,812 apartment leads at $26.86 CPA across 8 Search and Performance Max campaigns",
      overview:
        "Harbor Point / BLT Live Work Play is a premium waterfront apartment community offering luxury residences in Stamford, CT and Jersey City, NJ. The objective was to drive high-quality apartment inquiry leads at scale while maintaining efficient cost-per-conversion across multiple luxury properties and locations.",
      challenge:
        "Luxury apartment advertising on Google Ads presents unique challenges — high competition, expensive keywords, and a long consideration cycle. The account needed to scale lead volume across two distinct property locations, maintain a low CPA in a competitive rental market, capture renters at different intent stages, and maximize Performance Max efficiency alongside Search campaigns.",
      solution:
        "Built separate Performance Max campaigns per property (JC and HP Stamford), layered Search campaigns for branded and location-specific queries, implemented Maximize Conversions with Target CPA bidding, created themed asset groups, set up callout extensions driving 55K+ clicks, optimized device bidding for mobile-dominant renters, and segmented One Glover (Norwalk) as a separate PMax campaign.",
      image: "https://muhammadhariskhan.com/images/BLT_Harbor_Point_Hero.jpg",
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
        "Separate PMax per location: Jersey City, Harbor Point, One Glover",
        "Smart bidding — Maximize Conversions with Target CPA",
        "Callout extensions: Contact, Apply Today, Schedule a Tour",
        "17 conversion actions — forms, calls & engagement tracking",
      ],
      sections: [],
    },
  ],
};

/* Populate case study sections */
(function initPortfolioSections() {
  const d = PortfolioData;
  const p = (id) => d.projects.find((x) => x.id === id);

  /* ADU — content + screenshots from MHR_Google_Ads_Case_Study.pdf */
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
      "Restructured ad groups around buyer intent rather than broad match themes — separating Garage → ADU Conversion, Remodeling Company Intent, Design Build Custom Homes, and a dedicated retargeting ad group for non-converting visitors. Paused legacy ad groups (ADU Builders, New Construction Core) that were consuming budget without matching current intent, consolidating spend into higher-performing groups. Maximize Conversions bidding applied across all active campaigns.",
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
      "Built a full reporting system inside Google Ads: daily snapshots (device, search terms, conversions, campaign), weekly reports (PMax, location, device, campaign, RSA, ad group, keyword, search term deep-dives), and monthly deep-dives (landing page performance, auction insights, keyword trend, search term expansion, campaign trends). This gives the client daily visibility without waiting on manual pulls.",
      [
        { value: "20+", label: "Saved Reports" },
        { value: "Daily", label: "Campaign Snapshots" },
        { value: "Weekly", label: "Deep-Dive Reports" },
        { value: "Monthly", label: "Auction & Keyword Trends" },
      ],
      ["20+ saved reports", "Daily, weekly & monthly cadence", "Client visibility without manual pulls"],
      true
    ),
    d.section(
      "adu-home-remodeling",
      "page-05.png",
      "Conversion Tracking Rebuild (Google Tag Manager)",
      "Rebuilt conversion tracking end-to-end in GTM alongside campaign management — the container now runs 11 tags, 4 triggers and 13 variables, spanning Google Ads, GA4, Bing, and Microsoft Clarity. Added a Phone Link Click conversion (Apr 2, 2026) and a full Website Calls conversion (Apr 24, 2026), giving the client accurate call-tracking data that didn't exist before — critical for a lead-gen business where phone calls are a primary conversion path.",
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

  p("red-dog-ranger").sections = [
    d.section("red-dog-ranger-merchant-center", "page-01.png", "Merchant Center Overview", "Near-fully-approved catalog with 2.36K total products — 2.35K Approved, 17 Limited, and just 1 Not Approved. Store quality rates Great overall.", [{ value: "2.36K", label: "Total Products" }, { value: "2.35K", label: "Approved" }, { value: "17", label: "Limited" }, { value: "1", label: "Not Approved" }], ["2.36K products", "2.35K approved (99.6%)", "Store quality: Great"]),
    d.section("red-dog-ranger-merchant-center", "page-03.png", "Products & Store — Catalog Growth", "Approved catalog growing steadily from ~1.8K in early April to 2.35K by late June, with disapprovals held to a thin band.", [{ value: "~1.8K", label: "Start (Apr)" }, { value: "2.35K", label: "Approved (Jun)" }, { value: "2,353", label: "Merchant-Supplied" }, { value: "7", label: "Auto-Found" }], ["Catalog grew ~1.8K → 2.35K in 90 days", "7 products auto-found by Google", "Wide graphic apparel SKU range"]),
    d.section("red-dog-ranger-merchant-center", "page-05.png", "Shipping & Returns Configuration", "US shipping with two Advanced policies covering 8–11 day delivery from Georgetown, Texas.", [{ value: "2", label: "Shipping Policies" }, { value: "8–11", label: "Delivery Days" }, { value: "Complete", label: "Status" }, { value: "Georgetown, TX", label: "Ship-From" }], ["2 shipping policies", "8–11 day delivery", "Ship-from: Georgetown, TX"]),
    d.section("red-dog-ranger-merchant-center", "page-06.png", "Store Quality & Shopping Experience", "Overall store quality rates Great with 99% high-resolution image coverage and $0.00 return cost rated Exceptional.", [{ value: "Great", label: "Overall Quality" }, { value: "$0.00", label: "Return Cost" }, { value: "99%", label: "High-Res Images" }, { value: "3.5", label: "Images / Offer" }], ["Overall quality: Great", "Return cost: Exceptional", "99% high-res images"]),
    d.section("red-dog-ranger-merchant-center", "page-07.png", "Marketing — Ad Campaigns Readiness", "Account verified and eligible to advertise with Shopping ad previews live ahead of linking Google Ads.", [{ value: "Verified", label: "Business" }, { value: "Eligible", label: "To Advertise" }, { value: "Shopping", label: "Ad Format" }, { value: "$3.50", label: "Sample Listing" }], ["Business verified", "Ready to link Google Ads", "Shopping ad previews live"]),
    d.section("red-dog-ranger-merchant-center", "page-08.png", "Analytics — Online Store Performance", "Free listing clicks more than doubled — 25 clicks (+108.3%) with purchase rate moving from 0% to 8.0%.", [{ value: "25", label: "Free Listing Clicks" }, { value: "+108.3%", label: "Click Growth" }, { value: "5.0%", label: "CTR" }, { value: "8.0%", label: "Purchase Rate" }], ["Clicks +108.3%", "CTR +115.8%", "Purchase rate: 0% → 8.0%"]),
  ];

  p("apollo-moda").sections = [
    d.section("apollo-moda-merchant-center", "page-01.png", "Merchant Center Overview", "549 clicks in 28 days on a 16.4K product catalog with Top Quality Store badge in US and Canada.", [{ value: "16.4K", label: "Total Products" }, { value: "9.71K", label: "Approved" }, { value: "549", label: "Clicks (28d)" }, { value: "0", label: "Under Review" }], ["549 clicks (28 days)", "16.4K products", "Top Quality Store (US, Canada)"]),
    d.section("apollo-moda-merchant-center", "page-03.png", "Products & Store — Catalog Growth", "Approved volume climbed from ~7K in early April to 15K+ by late June through ongoing feed cleanup.", [{ value: "~7K", label: "Approved (Apr)" }, { value: "15K+", label: "Approved (Jun)" }, { value: "~2x", label: "90-Day Growth" }, { value: "6.48K", label: "Limited" }], ["Approved products up ~2x over 90 days", "Ongoing disapproval resolution"]),
    d.section("apollo-moda-merchant-center", "page-05.png", "Store Quality & Shopping Experience", "Exceptional overall quality score in the US with Top Quality Store status and 82% high-resolution images.", [{ value: "Exceptional", label: "Quality (US)" }, { value: "4.0 / 5", label: "Store Rating" }, { value: "82%", label: "High-Res Images" }, { value: "6.3", label: "Images / Offer" }], ["Overall quality: Exceptional", "Top Quality Store badge active", "82% high-res images"]),
    d.section("apollo-moda-merchant-center", "page-06.png", "Product Reviews", "3.07K total reviews live on listings with only 4 disapprovals.", [{ value: "3.07K", label: "Total Reviews" }, { value: "4", label: "Disapproved" }, { value: "Live", label: "On Listings" }], ["3.07K total reviews", "4 disapproved", "Ratings live on listings"]),
    d.section("apollo-moda-merchant-center", "page-07.png", "Analytics — Online Store Performance", "483 clicks against 97.47K impressions with purchase rate improving 10.9%.", [{ value: "483", label: "Clicks" }, { value: "97.47K", label: "Impressions" }, { value: "0.5%", label: "CTR" }, { value: "+10.9%", label: "Purchase Rate" }], ["483 clicks · 97.47K impressions", "8 purchases", "Purchase rate +10.9%"]),
    d.section("apollo-moda-merchant-center", "page-08.png", "Analytics — Product Performance", "Product clicks up 32% with footwear and licensed apparel leading sales.", [{ value: "66", label: "Product Clicks" }, { value: "+32%", label: "Click Growth" }, { value: "+166.7%", label: "Top Mover" }, { value: "Footwear", label: "Top Category" }], ["Product clicks +32%", "Top movers identified", "Footwear & licensed apparel lead"]),
    d.section("apollo-moda-merchant-center", "page-09.png", "Analytics — Category & Competitor Summary", "Category demand and competitor benchmarking across US, UK and Canadian storefronts.", [{ value: "Multi", label: "Markets Tracked" }, { value: "Competitors", label: "Identified" }, { value: "Trending", label: "Brands Monitored" }], ["Category demand tracked", "Closest competitors identified", "Trending brands monitored"]),
  ];

  p("harbor-point").sections = [
    d.section("harbor-point-blt-google-ads", "page-01.png", "Account Performance Overview", "6,812 apartment inquiry leads at $26.86 CPA on $183,106 spend across luxury properties in Stamford, CT and Jersey City, NJ.", [{ value: "6,812", label: "Total Leads" }, { value: "$26.86", label: "Avg. CPA" }, { value: "237K", label: "Clicks" }, { value: "5.27M", label: "Impressions" }], ["6,812 leads at $26.86 CPA", "8 active campaigns", "70.8% optimization score"]),
    d.section("harbor-point-blt-google-ads", "page-02.png", "Campaign Performance Breakdown", "Performance Max drove majority of volume. JC Perf Max: 2,955 conversions at $18.94 CPA.", [{ value: "2,955", label: "JC PMax Conv." }, { value: "$18.94", label: "JC PMax CPA" }, { value: "2,206", label: "HP PMax V2 Conv." }, { value: "$21.29", label: "HP PMax V2 CPA" }], ["JC Perf Max: $18.94 CPA", "HP Perf Max V2: $21.29 CPA", "PMax drove majority of volume"]),
    d.section("harbor-point-blt-google-ads", "page-03.png", "Search Campaign Performance", "Search captured high-intent renters across branded and location-specific luxury apartment queries.", [{ value: "464", label: "HP Search Conv." }, { value: "$71.03", label: "HP Search CPA" }, { value: "345", label: "HP Search V2 Conv." }, { value: "$29.52", label: "HP Search V2 CPA" }], ["High-intent branded queries", "Location-specific Search", "HP Search V2: $29.52 CPA"]),
    d.section("harbor-point-blt-google-ads", "page-04.png", "One Glover Property Campaigns", "Norwalk property segmented as separate PMax campaigns for property-level optimization.", [{ value: "119", label: "One Glover PMax" }, { value: "$81.45", label: "PMax CPA" }, { value: "170", label: "Perf Max Conv." }, { value: "$51.89", label: "Perf Max CPA" }], ["Norwalk property segmented", "Separate PMax campaigns", "Property-level budget control"]),
    d.section("harbor-point-blt-google-ads", "page-05.png", "Device Performance Insight", "Mobile drove 76% of clicks and 80.7% of conversions — apartment renters search primarily on mobile.", [{ value: "76.0%", label: "Mobile Clicks" }, { value: "80.7%", label: "Mobile Conv." }, { value: "22.6%", label: "Desktop Clicks" }, { value: "18.9%", label: "Desktop Conv." }], ["Mobile: 76% of clicks", "Mobile: 80.7% of conversions", "Desktop strong in conversion rate"]),
    d.section("harbor-point-blt-google-ads", "page-06.png", "Top Performing Ad", "Top search ad achieved 8.88% CTR with 574,675 impressions and 464 conversions.", [{ value: "8.88%", label: "CTR" }, { value: "574,675", label: "Impressions" }, { value: "51,020", label: "Clicks" }, { value: "464", label: "Conversions" }], ["8.88% CTR", "Excellent ad strength", "574K+ impressions"]),
    d.section("harbor-point-blt-google-ads", "page-07.png", "Network & Audience Performance", "PMax drove 73.4% of clicks. Primary audience: 25–34 year olds.", [{ value: "73.4%", label: "PMax Clicks" }, { value: "$1.00", label: "Search CPC" }, { value: "25–34", label: "Primary Age" }, { value: "35–44", label: "Secondary Age" }], ["PMax: 73.4% of clicks", "Search: $1.00 avg CPC", "Core audience: 25–34"]),
    d.section("harbor-point-blt-google-ads", "page-08.png", "Conversion Tracking", "17 conversion actions actively recording across form submissions, phone calls, and engagement.", [{ value: "17", label: "Conv. Actions" }, { value: "3", label: "Tags to Review" }, { value: "Full", label: "Property Coverage" }], ["17 active conversion actions", "Forms, calls & engagement tracked", "3 tags flagged for review"]),
  ];
})();

window.PortfolioData = PortfolioData;
