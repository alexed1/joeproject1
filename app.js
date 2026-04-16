const topicData = {
  housing: {
    title: "Housing and zoning",
    summary:
      "Track how local rules affect rent pressure, new construction, neighborhood change, and who gets heard in land-use decisions.",
    why: [
      "Zoning changes can shape affordability, density, and displacement for years.",
      "Planning board agendas often reveal future development pressure before projects break ground.",
      "Housing debates usually connect directly to transit, schools, and city budget choices."
    ],
    watch: [
      "Rezoning proposals, variances, and comprehensive plan updates.",
      "Permit volume, affordable-housing commitments, and public hearing turnout.",
      "Votes from the planning commission, city council, and redevelopment agencies."
    ],
    stakeholders: [
      "City council",
      "Planning commission",
      "Housing authority",
      "Neighborhood groups",
      "Developers"
    ],
    steps: [
      "Review the next planning or council agenda for housing-related items.",
      "Compare proposed development sites with transit corridors and school capacity.",
      "Watch for deadlines on public comment, hearings, or neighborhood meetings."
    ]
  },
  transportation: {
    title: "Roads and public transportation",
    summary:
      "Follow street safety, transit reliability, and capital projects that influence commute times and neighborhood access.",
    why: [
      "Transportation spending often signals which neighborhoods are prioritized.",
      "Street redesigns can affect safety, business activity, and travel times.",
      "Transit service changes can ripple into housing and job access."
    ],
    watch: [
      "Road repaving schedules, crash hotspots, and transit performance metrics.",
      "Bike lane proposals, sidewalk upgrades, and traffic-calming projects.",
      "Regional agency coordination and grant-funded capital improvements."
    ],
    stakeholders: [
      "Public works",
      "Transit agency",
      "Metropolitan planning org",
      "School districts",
      "Business associations"
    ],
    steps: [
      "Check current transportation improvement plans and capital budgets.",
      "Look for recent crash reports or corridor studies in your area.",
      "Note when route changes or street redesigns come up for approval."
    ]
  },
  schools: {
    title: "Schools and youth programs",
    summary:
      "Understand how school board decisions, after-school funding, and youth services affect families in your community.",
    why: [
      "School funding and enrollment shifts can reshape neighborhood resources.",
      "Youth programs often depend on coordination across city, county, and district budgets.",
      "Facility planning decisions can expose long-term demographic changes."
    ],
    watch: [
      "School board agendas, capital improvement plans, and enrollment trends.",
      "Budget proposals for libraries, recreation, and youth development programs.",
      "Partnerships involving schools, nonprofits, and local government."
    ],
    stakeholders: [
      "School board",
      "Superintendent",
      "Parks and recreation",
      "Public libraries",
      "Parent groups"
    ],
    steps: [
      "Review the latest school board meeting materials and budget documents.",
      "Check whether youth services are funded through city, county, or district channels.",
      "Track deadlines for public testimony on school closures, boundaries, or spending."
    ]
  },
  "public-safety": {
    title: "Public safety and emergency response",
    summary:
      "See how policing, fire response, crisis intervention, and preparedness are being funded and evaluated locally.",
    why: [
      "Response times and deployment policies directly affect neighborhood confidence.",
      "Public safety spending usually consumes a large share of local budgets.",
      "Emergency planning can reveal gaps in resilience before a crisis hits."
    ],
    watch: [
      "Calls-for-service trends, response-time data, and staffing levels.",
      "Mutual aid agreements, emergency drills, and disaster preparedness plans.",
      "Oversight board reports, use-of-force policy changes, and fire capital needs."
    ],
    stakeholders: [
      "Police department",
      "Fire department",
      "City manager",
      "Oversight boards",
      "Community safety groups"
    ],
    steps: [
      "Review the latest public safety dashboard or annual department report.",
      "Compare funding for emergency response with prevention or crisis services.",
      "Watch for hearings tied to staffing, equipment purchases, or oversight findings."
    ]
  },
  budget: {
    title: "City budget and spending",
    summary:
      "Spot where money is moving, which priorities are gaining support, and where tradeoffs are showing up in public decisions.",
    why: [
      "Budgets turn campaign promises into measurable priorities.",
      "Midyear amendments often reveal stress, underspending, or newly urgent programs.",
      "Contract approvals can expose who benefits from public spending."
    ],
    watch: [
      "Proposed budgets, quarterly financial updates, and department overruns.",
      "Capital improvement plans, procurement approvals, and audit findings.",
      "Federal or state grant dependence for local programs."
    ],
    stakeholders: [
      "Mayor or city manager",
      "Finance department",
      "City council",
      "Auditor",
      "Taxpayers"
    ],
    steps: [
      "Read the executive budget summary before the full hearings begin.",
      "Identify the departments most relevant to your topic of interest.",
      "Watch for amendments, reserve drawdowns, or delayed capital projects."
    ]
  },
  parks: {
    title: "Parks and public spaces",
    summary:
      "Understand who is investing in open space, maintenance, recreation, and the public realm around your neighborhood.",
    why: [
      "Park quality often tracks with broader equity and neighborhood investment patterns.",
      "Public-space decisions can affect safety, health, and local business vitality.",
      "Maintenance backlogs may signal deeper infrastructure strain."
    ],
    watch: [
      "Park improvement schedules, maintenance requests, and recreation programming.",
      "Community use conflicts around events, fields, and shared public assets.",
      "Capital funding for trails, playgrounds, plazas, and tree canopy."
    ],
    stakeholders: [
      "Parks department",
      "Public works",
      "Friends groups",
      "Nearby residents",
      "Recreation leagues"
    ],
    steps: [
      "Check planned improvements and maintenance schedules for local facilities.",
      "Look for equity maps or service-area analyses if available.",
      "Track hearings on park master plans, concessions, or programming changes."
    ]
  },
  water: {
    title: "Water, utilities, and infrastructure",
    summary:
      "Follow essential systems that shape reliability, rates, resilience, and the pace of public repair work.",
    why: [
      "Utility decisions affect affordability and resilience even when they draw little public attention.",
      "Aging infrastructure can trigger sudden outages, safety issues, and expensive emergency fixes.",
      "Rate hikes are often tied to long-term capital obligations and compliance rules."
    ],
    watch: [
      "Water quality reports, outage notices, and sewer or stormwater upgrades.",
      "Utility rate cases, capital plans, and deferred maintenance backlogs.",
      "Climate resilience investments such as flood control or backup power."
    ],
    stakeholders: [
      "Utility district",
      "Public works",
      "Environmental regulators",
      "Ratepayers",
      "Emergency management"
    ],
    steps: [
      "Review the most recent utility capital improvement plan.",
      "Check whether upcoming rate discussions are scheduled for public comment.",
      "Watch for infrastructure projects that overlap with street or housing work."
    ]
  },
  development: {
    title: "Development and permitting",
    summary:
      "See how quickly projects move, where bottlenecks form, and which approvals shape growth in your community.",
    why: [
      "Permit delays can affect housing, jobs, and public confidence in local government.",
      "Major development projects often concentrate political attention and lobbying.",
      "Approval timelines reveal whether city staffing and process design are keeping up."
    ],
    watch: [
      "Permit turnaround times, backlog trends, and major project approvals.",
      "Historic preservation reviews, environmental review milestones, and appeals.",
      "Developer agreements, impact fees, and infrastructure obligations."
    ],
    stakeholders: [
      "Permitting office",
      "Planning staff",
      "Developers",
      "Historic commissions",
      "Residents"
    ],
    steps: [
      "Check whether your local government publishes permit dashboards or turnaround stats.",
      "Watch for large mixed-use or industrial projects near your ZIP code.",
      "Track appeals, negotiated community benefits, and infrastructure commitments."
    ]
  },
  health: {
    title: "Public health and social services",
    summary:
      "Understand how local government supports mental health, homelessness response, food access, and other community services.",
    why: [
      "Many visible street-level issues depend on fragmented public-service systems.",
      "County and city responsibilities may overlap in ways that confuse residents.",
      "Funding decisions can quickly change service capacity for vulnerable populations."
    ],
    watch: [
      "Shelter capacity, outreach contracts, behavioral health initiatives, and clinic access.",
      "Public health advisories, community needs assessments, and grant programs.",
      "Interagency coordination between city, county, schools, and nonprofits."
    ],
    stakeholders: [
      "County health department",
      "Human services",
      "Hospitals",
      "Nonprofits",
      "Community advocates"
    ],
    steps: [
      "Identify whether the key programs are run by city, county, or regional agencies.",
      "Review recent contracts or funding renewals for direct services.",
      "Watch for public dashboards on homelessness, overdose prevention, or clinic coverage."
    ]
  },
  environment: {
    title: "Climate resilience and environment",
    summary:
      "Track how local government is preparing for heat, wildfire smoke, flooding, and long-term sustainability pressures.",
    why: [
      "Climate planning affects infrastructure, insurance, land use, and emergency response.",
      "Environmental burdens often fall unevenly across neighborhoods.",
      "Local action plans can unlock outside funding or reveal major future costs."
    ],
    watch: [
      "Climate action plans, tree canopy goals, and flood or wildfire mitigation projects.",
      "Air quality alerts, resilience hubs, and energy-efficiency programs.",
      "Environmental justice maps, emissions targets, and building standards."
    ],
    stakeholders: [
      "Sustainability office",
      "Emergency management",
      "Utilities",
      "Regional air districts",
      "Neighborhood coalitions"
    ],
    steps: [
      "Look for adopted climate targets and the latest implementation update.",
      "Check whether your ZIP code appears in resilience or environmental justice mapping.",
      "Watch for grant-funded resilience projects moving into procurement or design."
    ]
  },
  business: {
    title: "Small business and local economy",
    summary:
      "Follow how local policy affects storefronts, jobs, licensing, commercial corridors, and economic development priorities.",
    why: [
      "Licensing rules, streetscape changes, and safety perceptions can reshape small business survival.",
      "Incentive programs show which corridors or industries the government is backing.",
      "Economic strategy often intersects with housing, permitting, and transit policy."
    ],
    watch: [
      "Business license trends, vacancy rates, and commercial corridor plans.",
      "Grant programs, tax incentives, and downtown revitalization efforts.",
      "Procurement opportunities for local vendors and small-business outreach."
    ],
    stakeholders: [
      "Economic development office",
      "Chamber of commerce",
      "Downtown associations",
      "Small business owners",
      "Workforce agencies"
    ],
    steps: [
      "Review any corridor plans or economic development strategy documents.",
      "Track policy changes affecting permitting, outdoor commerce, or local fees.",
      "Watch for grants, contracts, or pilot programs directed at neighborhood businesses."
    ]
  },
  elections: {
    title: "Elections and civic participation",
    summary:
      "See how turnout, representation, meeting access, and public process shape who influences local decisions.",
    why: [
      "Public participation rules can widen or narrow who gets represented.",
      "Turnout patterns often predict where officials feel accountability pressure.",
      "Meeting access and transparency policies affect trust in government."
    ],
    watch: [
      "Election calendars, turnout by precinct, and ballot measure campaigns.",
      "Redistricting, campaign finance disclosures, and public records performance.",
      "Meeting attendance options, translation access, and comment procedures."
    ],
    stakeholders: [
      "County elections office",
      "City clerk",
      "Campaigns",
      "Watchdog groups",
      "Voters"
    ],
    steps: [
      "Check upcoming election deadlines and local ballot item schedules.",
      "Review turnout or registration data if your area publishes it.",
      "Watch for policy changes affecting meeting access, records, or public comment."
    ]
  }
};

const form = document.getElementById("topic-form");
const zipInput = document.getElementById("zip-code");
const topicSelect = document.getElementById("topic-select");
const formMessage = document.getElementById("form-message");
const results = document.getElementById("results");

const resultsTitle = document.getElementById("results-title");
const resultsSubtitle = document.getElementById("results-subtitle");
const focusTitle = document.getElementById("focus-title");
const focusSummary = document.getElementById("focus-summary");
const whyList = document.getElementById("why-list");
const watchList = document.getElementById("watch-list");
const stakeholderList = document.getElementById("stakeholder-list");
const nextSteps = document.getElementById("next-steps");

function buildList(items, target, type = "ul") {
  target.innerHTML = "";

  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    target.appendChild(listItem);
  });

  if (type === "ol") {
    target.start = 1;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const zipCode = zipInput.value.trim();
  const topicKey = topicSelect.value;

  if (!/^\d{5}$/.test(zipCode)) {
    formMessage.textContent = "Enter a valid 5-digit ZIP code to continue.";
    zipInput.focus();
    return;
  }

  if (!topicKey || !topicData[topicKey]) {
    formMessage.textContent = "Choose a topic to generate the local overview.";
    topicSelect.focus();
    return;
  }

  const topic = topicData[topicKey];

  formMessage.textContent = "";
  results.classList.remove("hidden");

  resultsTitle.textContent = `${topic.title} overview`;
  resultsSubtitle.textContent = `ZIP ${zipCode} · starting lens for local government analysis`;
  focusTitle.textContent = topic.title;
  focusSummary.textContent = topic.summary;

  buildList(topic.why, whyList);
  buildList(topic.watch, watchList);
  buildList(topic.stakeholders, stakeholderList);
  buildList(topic.steps, nextSteps, "ol");

  results.scrollIntoView({ behavior: "smooth", block: "start" });
});
