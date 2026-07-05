/* ============================================================
   PROJECT DATA
   All project content lives here — nowhere else in the codebase.
   To add, remove, or reorder a project, edit this array only;
   js/modules/renderProjects.js turns it into markup automatically.

   ------------------------------------------------------------
   FUTURE ENHANCEMENT — SWAP DESCRIPTION FOR A LIVE GUI DEMO
   ------------------------------------------------------------
   Right now every project shows a text description (bullet
   points). Once a project has a real deployed version, you can
   show the live app instead of just describing it:

     1. Set `deployedUrl` below to the live site
        (e.g. "https://agroweather.yourdomain.com").
     2. Optionally set `demoType` to "iframe" (embed the live app
        directly) or "link" (show a "Launch project" button that
        opens it in a new tab) — "link" is safer for apps that
        block being embedded in an <iframe>.
     3. Open js/modules/renderProjects.js and uncomment the
        renderProjectMedia() function plus its call inside
        createProjectCard(). No HTML or CSS changes needed —
        the matching styles already exist (commented) in
        css/05e-projects.css.

   Until you do that, `deployedUrl` is simply ignored and the
   bullet-point description below is shown, as it is today.
   ============================================================ */

window.SITE_PROJECTS = [
  {
    domain: "Climate + Agriculture",
    title: "Ethiopian AgroWeather Intelligence System",
    role: "Climate & agricultural intelligence platform",
    points: [
      "Integrated multi-source weather and agricultural datasets into a unified, analysis-ready pipeline.",
      "Applied statistical and ML methods to convert raw environmental data into decision-support insight for farmers.",
      "Researched regional climate risk indicators to inform adaptation strategy."
    ],
    stack: ["Python", "Climate Data", "Machine Learning"],
    deployedUrl: null,   // e.g. "https://agroweather.example.com"
    demoType: "link"     // "iframe" | "link"
  },
  {
    domain: "Climate Finance",
    title: "Ethiopian Climate Finance Intelligence",
    role: "Data intelligence & analytics platform",
    points: [
      "Consolidated fragmented funding, investment, and policy data into one structured, comparable format.",
      "Surfaced funding trends and investment patterns through statistical analysis.",
      "Produced evidence-based reports for researchers and policymakers."
    ],
    stack: ["Python", "Data Processing", "Statistics"],
    deployedUrl: null,
    demoType: "link"
  },
  {
    domain: "Economic Intelligence",
    title: "Ethiopian Food Price Analysis",
    role: "Market analytics & price forecasting",
    points: [
      "Cleaned and engineered a real-world food price dataset, revealing a consistent inflationary trend.",
      "Built segmented Random Forest Regressor models for food vs. livestock commodities.",
      "Reached an R\u00b2 of 0.94 on food and 0.89 on livestock, with commodity type and time as the strongest price drivers."
    ],
    stack: ["Pandas", "Scikit-learn", "Seaborn"],
    deployedUrl: null,
    demoType: "link"
  },
  {
    domain: "Product / AI Evaluation",
    title: "AI Website Feature Auditor",
    role: "AI-powered product evaluation framework",
    points: [
      "Defined structured criteria spanning feature coverage, UX quality, and technical completeness.",
      "Built automated checks generating prioritized improvement recommendations."
    ],
    stack: ["AI Analytics", "Research Frameworks"],
    deployedUrl: null,
    demoType: "link"
  },
  {
    domain: "Urban Mobility",
    title: "Sheger Transit+",
    role: "Smart public transportation platform",
    points: [
      "Built a React Native front end paired with a FastAPI backend for live transit data.",
      "Modeled geospatial concepts for route mapping and real-time vehicle positioning."
    ],
    stack: ["React Native", "FastAPI", "Geospatial"],
    deployedUrl: null,
    demoType: "iframe"
  },
  {
    domain: "Food Service Platform",
    title: "Gebeta Food Delivery",
    role: "Full-stack restaurant & delivery system",
    points: [
      "Designed the database schema and REST API layer connecting a React Native app to Firebase.",
      "Built authentication and recipe-sharing features to increase engagement."
    ],
    stack: ["React Native", "Firebase", "REST APIs"],
    deployedUrl: null,
    demoType: "iframe"
  }
];
