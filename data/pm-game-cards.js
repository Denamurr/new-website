// The words in this file are Dena's. Source of truth: her Google Doc "New Game Question and Answers".
// Do not rewrite, "improve", or regenerate any text here unless Dena asks for that specific change.
//
// 5 sprints, 3 tickets drawn at random from each.
// effects: scope +1 = roadmap more focused, -1 = bigger or messier. Same idea for morale, trust, tech, quality.

export const STAGE_POOLS = {
  0: [ // Discovery
    {
      id: 'DISC-001', epic: 'DISCOVERY',
      scenario: "The CEO attended one discovery session, the kickoff, and has since developed three fully-formed product visions. Your team has capacity for one. The CEO considers this a minor logistical detail.",
      choices: [
        {
          label: "Go with the CEO's favorite.",
          desc: "Why waste research when you already have a CEO?",
          effects: { trust: 1 },
          consequence: "Team ships the CEO's gut. At least the roadmap review will be short.",
        },
        {
          label: "Run a quick validation sprint.",
          desc: "Spend a week confirming what you probably already know.",
          effects: { quality: 1 },
          consequence: "The research disagrees with the CEO. This is described as a research problem.",
        },
        {
          label: "Pick the option with strongest signal.",
          desc: "Use the user research before it expires.",
          effects: { scope: 1 },
          consequence: "The data was right. Nobody sends data a thank-you note.",
        },
        {
          label: "Scope a hybrid of all three.",
          desc: "Give everyone a little of what they want and none of what they need.",
          effects: { scope: -1 },
          consequence: "Congratulations. You built nobody's favorite product.",
        },
      ],
    },
    {
      id: 'DISC-002', epic: 'DISCOVERY',
      scenario: "Three stakeholders have given you three completely different definitions of success; revenue, engagement and strategic positioning. The executive alignment meeting is next week. You've been in the role for four months.",
      choices: [
        {
          label: "Synthesize all three into a North Star metric.",
          desc: "Create a definition vague enough that everyone nods.",
          effects: { scope: 1 },
          consequence: "You made one definition that technically includes all three. Nobody is wrong. Nobody is aligned.",
        },
        {
          label: "Build a weighted prioritization framework.",
          desc: "Adjust the weights according to stakeholder seniority.",
          effects: { trust: 1 },
          consequence: "The highest-paid opinion becomes data-driven strategy.",
        },
        {
          label: "Default to the CEO's view.",
          desc: "Ultimately we should align with leadership's vision.",
          effects: { morale: -1 },
          consequence: "Expedient. The other two stakeholders will remember.",
        },
        {
          label: "Write a framing doc and circulate it.",
          desc: "Document the options and hope the argument happens in comments instead.",
          effects: { quality: 1 },
          consequence: "In 6 months this doc will either vindicate you or be used against you.",
        },
      ],
    },
    {
      id: 'DISC-003', epic: 'DISCOVERY',
      scenario: "You've completed five user interviews and collected 40 survey responses. Three responses appear to be from the CEO using different email addresses. During sprint planning, your lead engineer asks whether the research is statistically significant.",
      choices: [
        {
          label: "Run 10 more interviews.",
          desc: "Continue gathering evidence until someone tells you to stop.",
          effects: { scope: -1 },
          consequence: "All ten interviews are with people the CEO recommended.",
        },
        {
          label: "Proceed with what we have.",
          desc: "Rebrand the findings as \"directionally significant\" and add a confidence interval that nobody in the room will ask you to explain.",
          effects: { quality: -1 },
          consequence: "The team ships. Future-you inherits the consequences.",
        },
        {
          label: "Segment the CEO into 3 distinct user personas.",
          desc: "Proudly announce strong cross-segment appeal.",
          effects: { quality: -1 },
          consequence: "Leadership declares product-market fit.",
        },
        {
          label: "Remind engineering that statistical significance is not currently a company OKR.",
          desc: "Redirect the conversation toward delivery velocity.",
          effects: { trust: -1 },
          consequence: "The engineer quietly updates their LinkedIn.",
        },
      ],
    },
    {
      id: 'DISC-004', epic: 'DISCOVERY',
      scenario: "A sales rep who's done 30 discovery calls tells you nobody wants to pay for the premium tier. Your research says otherwise. The sales rep is about to say this in the all-hands.",
      choices: [
        {
          label: "Go back to users and validate.",
          desc: "Talk to the people who actually pay you.",
          effects: { quality: 1 },
          consequence: "After eight more interviews, the answer is 'it depends.' Research has once again delivered.",
        },
        {
          label: "Trust the original research.",
          desc: "In surveys we trust.",
          effects: { trust: -1 },
          consequence: "Your most enthusiastic customers remain hypothetical.",
        },
        {
          label: "Adjust pricing model and packaging strategy.",
          desc: "If you pivot fast enough, it's strategy.",
          effects: { scope: 1 },
          consequence: "Your pricing now contains the word 'Enterprise.' Revenue does not.",
        },
        {
          label: "Flag the risk in Notion and continue.",
          desc: "Future archaeologists will find your warning.",
          effects: { quality: -1 },
          consequence: "Three months later, someone discovers the note and reacts with a thumbs up.",
        },
      ],
    },
    {
      id: 'DISC-005', epic: 'DISCOVERY',
      scenario: "The CEO wants to invite three enterprise customers to a vision alignment session before you finalize discovery outputs. The invites have already gone out. You can see them on the calendar.",
      choices: [
        {
          label: "Run it. Customer insight is good.",
          desc: "Customer conversations are research. Sort of.",
          effects: { scope: -1 },
          consequence: "One customer casually mentions a problem nobody on the team had considered. Six months of roadmap planning immediately enter the witness protection program.",
        },
        {
          label: "Redirect to structured interviews.",
          desc: "Reframe the chaos as a methodology.",
          effects: { quality: 1 },
          consequence: "The CEO wanted a vision session. The customers got interview questions. Everyone was mildly annoyed, but the notes were surprisingly useful.",
        },
        {
          label: "Let the CEO run it.",
          desc: "What could possibly go wrong?",
          effects: { trust: 1 },
          consequence: "Ninety minutes later the customers know everything about the product and you've learned absolutely nothing about them.",
        },
        {
          label: "Combine it with the sprint review.",
          desc: "Two birds, one deeply confused meeting.",
          effects: { morale: -1 },
          consequence: "Customers watched bug fixes. Engineers watched customer feedback. Nobody knew which audience they were supposed to be performing for.",
        },
      ],
    },
    {
      id: 'DISC-006', epic: 'DISCOVERY',
      scenario: "You interview five users. Each one describes a completely different problem. The product you had in mind solves none of their problems.",
      choices: [
        {
          label: "Build features for all of them.",
          desc: "Five edge cases enter the roadmap.",
          effects: { scope: -1 },
          consequence: "The core experience leaves quietly through the back door.",
        },
        {
          label: "Focus on the most common problem.",
          desc: "The squeakiest wheel receives the roadmap.",
          effects: { scope: 1 },
          consequence: "You fixed the biggest issue. Users immediately begin discussing the second biggest issue.",
        },
        {
          label: "Ignore interviews and trust the vision.",
          desc: "The research was directional. Direction: forward.",
          effects: { quality: -1 },
          consequence: "Comfortable. The interviews are still in a folder labeled 'Research — DO NOT DELETE.'",
        },
        {
          label: "Segment the users.",
          desc: "Maybe they're not actually the same customer.",
          effects: { quality: 1 },
          consequence: "You discover there are two user types. Marketing discovers there are seven.",
        },
      ],
    },
    {
      id: 'DISC-007', epic: 'DISCOVERY',
      scenario: "Your largest enterprise customer requests a feature that would make the product significantly worse for everyone else. They're 35% of your ARR.",
      choices: [
        {
          label: "Conduct further discovery.",
          desc: "Determine whether the problem belongs to the users or their CTO.",
          effects: { quality: 1 },
          consequence: "The 47-page requirements document turns out to be an export button with executive sponsorship.",
        },
        {
          label: "Prioritize the request.",
          desc: "Discover that 35% of ARR outweighs 100% of your user research.",
          effects: { quality: -1 },
          consequence: "Congratulations on your transition from SaaS to custom software development.",
        },
        {
          label: "Protect the product vision.",
          desc: "Defend the roadmap until Finance joins the call.",
          effects: { scope: 1 },
          consequence: "The CFO explains that losing 35% of ARR does constitute a meeting.",
        },
        {
          label: "Build it behind a feature flag.",
          desc: "Add a configuration option that only one engineer understands.",
          effects: { tech: -1 },
          consequence: "The temporary configuration celebrates its third birthday.",
        },
      ],
    },
  ],
  1: [ // Strategy
    {
      id: 'STRAT-011', epic: 'STRATEGY',
      scenario: "A competitor launches a feature you hadn't planned. TechCrunch calls it 'a bold move that could reshape the category.' Your CEO forwards you the article with the subject line: 'Thoughts?'",
      choices: [
        {
          label: "Pretend it was always part of the plan.",
          desc: "Say it's in discovery. Technically, you just discovered it.",
          effects: { trust: 1 },
          consequence: "Three people nod. One of them built the roadmap and knows you're lying.",
        },
        {
          label: "Reply with a clear-headed tradeoff.",
          desc: "A risky amount of honesty.",
          effects: { trust: 1 },
          consequence: "The CEO responds with 'Good points.' This is either very good or very bad.",
        },
        {
          label: "Add it and cut something else.",
          desc: "Remove something customers asked for to accommodate something they haven't.",
          effects: { scope: 1 },
          consequence: "Your competitor is now doing your quarterly planning for free.",
        },
        {
          label: "Commit it to V2 with a written rationale.",
          desc: "Buy time using paragraphs.",
          effects: { scope: 1 },
          consequence: "The board receives a commitment. Engineering receives a suggestion.",
        },
      ],
    },
    {
      id: 'STRAT-012', epic: 'STRATEGY',
      scenario: "Engineering presents a chart showing scope growth over time. The chart resembles a cryptocurrency bubble.",
      choices: [
        {
          label: "Acknowledge it and cut back.",
          desc: "Trim the roadmap and quietly pretend it was the plan all along.",
          effects: { scope: 1 },
          consequence: "Three features disappear. Nobody remembers who asked for them. Progress accelerates.",
        },
        {
          label: "Keep it. It's all valuable.",
          desc: "Explain that each addition was strategically important.",
          effects: { scope: -1 },
          consequence: "The project enters a new phase known as 'just one more thing.'",
        },
        {
          label: "Document it and make it official.",
          desc: "Put the scope creep in a PowerPoint and call it a revised baseline.",
          effects: { trust: 1 },
          consequence: "The project is no longer off track. The track has been redrawn.",
        },
        {
          label: "Blame the stakeholders who requested it.",
          desc: "An exciting new approach to relationship management.",
          effects: { trust: -1 },
          consequence: "The room suddenly becomes very interested in who requested what.",
        },
      ],
    },
    {
      id: 'STRAT-013', epic: 'STRATEGY',
      scenario: "It's been two weeks and the team still can't agree on a north star metric. Marketing wants MAU. Product wants activation rate. Engineering wants uptime. The disagreement has its own Slack channel and a custom emoji.",
      choices: [
        {
          label: "Call a meeting and decide together.",
          desc: "Surely one more meeting will fix this.",
          effects: { trust: 1 },
          consequence: "Alignment is achieved shortly after everyone gets tired.",
        },
        {
          label: "Pick activation rate.",
          desc: "A dangerous amount of faith in product thinking.",
          effects: { quality: 1 },
          consequence: "Product wins. Marketing creates a new deck and calendar invite.",
        },
        {
          label: "Let each team track their own metric.",
          desc: "Three dashboards. Three realities. One product.",
          effects: { quality: -1 },
          consequence: "A VP asks for the north star metric. Three people answer simultaneously.",
        },
        {
          label: "Create a North Star Task Force.",
          desc: "Give the disagreement a charter.",
          effects: { morale: -1 },
          consequence: "The problem disappears from your calendar and reappears in performance reviews.",
        },
      ],
    },
    {
      id: 'STRAT-014', epic: 'STRATEGY',
      scenario: "Two engineers inform you that a core feature isn't feasible in the timeline. This is week 4. They've known since week 2. Their explanation for the delay: we were hoping to find a workaround.",
      choices: [
        {
          label: "Reset the timeline.",
          desc: "Tell the truth while it's still affordable.",
          effects: { trust: -1 },
          consequence: "Engineering is relieved. Sales asks if the original date still applies to their customers.",
        },
        {
          label: "Find a workaround together.",
          desc: "Convert a blocker into a creative writing exercise.",
          effects: { tech: 1 },
          consequence: "The workaround becomes a permanent architecture decision.",
        },
        {
          label: "Cut the feature from MVP.",
          desc: "The MVP yearns to be smaller.",
          effects: { scope: 1 },
          consequence: "You removed one feature and gained three executive conversations.",
        },
        {
          label: "Ask why this wasn't raised sooner.",
          desc: "Discover that optimism was the risk mitigation strategy.",
          effects: { morale: -1 },
          consequence: "The postmortem starts before the incident ends.",
        },
      ],
    },
    {
      id: 'STRAT-015', epic: 'STRATEGY',
      scenario: "It's Q3 planning. Your OKRs are due in 48 hours. Your roadmap is 60% speculative. A VP has just added three new 'strategic initiatives' to your team's scope. Nobody can explain how they relate to each other.",
      choices: [
        {
          label: "Push back on the initiatives.",
          desc: "Introduce capacity planning into a conversation that was going quite well.",
          effects: { scope: 1 },
          consequence: "The VP agrees in principle. The initiatives remain.",
        },
        {
          label: "Accept them and adjust the OKRs.",
          desc: "Treat engineering headcount as a flexible assumption.",
          effects: { scope: -1 },
          consequence: "Q3 planning concludes with several dependencies on Q4.",
        },
        {
          label: "Ask the VP to prioritize them.",
          desc: "A surprisingly controversial request.",
          effects: { trust: 1 },
          consequence: "The VP responds, 'They're all important.'",
        },
        {
          label: "Submit vague OKRs that accommodate everything.",
          desc: "Improve platform outcomes through strategic initiatives.",
          effects: { quality: -1 },
          consequence: "The OKRs survive review because nobody can disagree with them.",
        },
      ],
    },
    {
      id: 'STRAT-016', epic: 'STRATEGY',
      scenario: "You present the roadmap. Five minutes in, a stakeholder asks why their feature isn't on it. They describe it as 'critical.' This is the first time you've heard about it.",
      choices: [
        {
          label: "Add their feature.",
          desc: "Make the roadmap everyone's problem.",
          effects: { scope: -1 },
          consequence: "The stakeholder is delighted. Somewhere else in the company, a PM experiences a sudden unexplained sense of loss.",
        },
        {
          label: "Explain the prioritization.",
          desc: "Introduce logic into an emotional conversation.",
          effects: { trust: 1 },
          consequence: "The stakeholder agrees the process is fair and remains completely unsatisfied.",
        },
        {
          label: "Say it's coming in a later phase.",
          desc: "The safest place for a feature request is the future.",
          effects: { trust: -1 },
          consequence: "Six months later, someone produces a screenshot of this slide.",
        },
        {
          label: "Ask what problem they're trying to solve.",
          desc: "A dangerous amount of curiosity.",
          effects: { quality: 1 },
          consequence: "The requested feature disappears. Three new problems appear.",
        },
      ],
    },
  ],
  2: [ // Design
    {
      id: 'DES-017', epic: 'DESIGN',
      scenario: "Design has created a sleek new dashboard. It looks amazing. It also hides half the information your power users check everyday. Design describes this as 'intentional simplification.'",
      choices: [
        {
          label: "Prioritize clarity over visual purity.",
          desc: "A dashboard is not a perfume ad.",
          effects: { quality: 1 },
          consequence: "The design loses some of its minimalist mystique and gains the radical ability to be useful.",
        },
        {
          label: "Ship the clean version and train users.",
          desc: "If they cannot find it, perhaps they did not deserve it.",
          effects: { quality: -1 },
          consequence: "Support tickets become the product's most successful engagement channel.",
        },
        {
          label: "Offer a customizable dashboard.",
          desc: "Resolve a design disagreement with additional engineering.",
          effects: { quality: 1 },
          consequence: "Power users customize it to look exactly like the old dashboard.",
        },
        {
          label: "Ask design to complete real tasks using the mockup.",
          desc: "A gentle invitation to suffer like the customer.",
          effects: { quality: 1 },
          consequence: "The phrase 'where did we put that?' enters the design review.",
        },
      ],
    },
    {
      id: 'DES-018', epic: 'DESIGN',
      scenario: "Design presents a new onboarding flow. It has seven screens, three modal states, one custom animation, and a loading sequence described as 'critical to emotional reassurance.' Engineering has stopped taking notes.",
      choices: [
        {
          label: "Approve the design as presented.",
          desc: "Spare no expense on the journey to creating a password.",
          effects: { scope: -1 },
          consequence: "Onboarding takes longer to build than the product being onboarded to.",
        },
        {
          label: "Ask Engineering to estimate the effort.",
          desc: "Find out how many engineers it takes to welcome someone.",
          effects: { scope: -1 },
          consequence: "Onboarding is now the largest epic in the release.",
        },
        {
          label: "Build the basic version now, polish later.",
          desc: "Explore the radical concept of getting to the product.",
          effects: { scope: 1 },
          consequence: "The loading sequence is replaced by faster loading.",
        },
        {
          label: "Ask design to rank what actually matters most.",
          desc: "Find the minimum viable emotional experience.",
          effects: { trust: 1 },
          consequence: "Several pixels are asked to justify their existence.",
        },
      ],
    },
    {
      id: 'DES-019', epic: 'DESIGN',
      scenario: "User testing produces a rare moment of alignment. All five participants fail the same task. One clicks the company logo for help. One refreshes the page three times. One apologizes and assumes it's their fault. Your designer has already seen the results and is now communicating exclusively through facial expressions.",
      choices: [
        {
          label: "Redesign now.",
          desc: "Accept the findings before someone requests a larger sample size.",
          effects: { quality: 1 },
          consequence: "The next participant completes the task. Everyone watches in silence.",
        },
        {
          label: "Ship it and iterate post-launch.",
          desc: "Let users discover the problem for you.",
          effects: { quality: -1 },
          consequence: "You collect a statistically significant amount of disappointment.",
        },
        {
          label: "Quick fix that partially addresses it.",
          desc: "Make it less bad. Ship it. Repeat.",
          effects: { quality: 1 },
          consequence: "Failure drops from 100% to a more respectable number.",
        },
        {
          label: "Dismiss the finding.",
          desc: "One data point. Probably an outlier. Almost certainly not.",
          effects: { quality: -1 },
          consequence: "'One tester's opinion.' The finding shows up in your App Store reviews three weeks later.",
        },
      ],
    },
    {
      id: 'DES-020', epic: 'DESIGN',
      scenario: "Brand wants the design to be bold. UX says bold is unusable. They've spent 11 days debating button size, color contrast, and whether users enjoy mystery. Standups now refer to this as a 'creative tension period.' No screens have been finalized.",
      choices: [
        {
          label: "Side with UX. Usability first.",
          desc: "Remind everyone that users still need to find the buttons.",
          effects: { quality: 1 },
          consequence: "Users will thank you. Brand sends a passive-aggressive Slack message.",
        },
        {
          label: "Side with Brand. It needs to stand out.",
          desc: "Boldness is part of the experience.",
          effects: { trust: 1 },
          consequence: "It looks great. Users will figure it out... eventually.",
        },
        {
          label: "Commission a usability test to settle it.",
          desc: "Introduce data into the argument and watch both sides reinterpret it.",
          effects: { scope: -1 },
          consequence: "The creative tension period is replaced by a findings interpretation period.",
        },
        {
          label: "Try a compromise design.",
          desc: "Produce something that disappoints everyone equally.",
          effects: { morale: -1 },
          consequence: "Two weeks of debate successfully produce one shade of blue.",
        },
      ],
    },
    {
      id: 'DES-021', epic: 'DESIGN',
      scenario: "An accessibility audit comes back with 12 issues. Your designer reads the report, sighs audibly on the call, and says, 'I flagged most of these in the design review.' Nobody responds. Fixing all of them takes 3 weeks.",
      choices: [
        {
          label: "Fix all 12. Ship it right.",
          desc: "Discover that accessibility is considerably cheaper in Figma.",
          effects: { quality: 1 },
          consequence: "Three weeks disappear. So do twelve accessibility issues.",
        },
        {
          label: "Fix the critical 4, log the rest.",
          desc: "Triage and document. The 8 will come back.",
          effects: { quality: 1 },
          consequence: "The highest-risk problems disappear. The others secure long-term housing in the backlog.",
        },
        {
          label: "Ship and fix in the next sprint.",
          desc: "Make a promise you might not keep.",
          effects: { quality: -1 },
          consequence: "Everyone agrees the issues should be fixed eventually. Eventually remains flexible.",
        },
        {
          label: "Deprioritize. Not in the OKRs.",
          desc: "It didn't make the list. Neither will your credibility.",
          effects: { quality: -1 },
          consequence: "The designer mutes their microphone before responding.",
        },
      ],
    },
    {
      id: 'DES-022', epic: 'DESIGN',
      scenario: "Your designer wants to prototype three interaction models before committing. Engineering says they have time for one. Your designer has already named the files Final_v12, Final_v12_Actual, and Final_v12_Actual_2.",
      choices: [
        {
          label: "Let the designer prototype all three.",
          desc: "Let the ideas fight.",
          effects: { scope: -1 },
          consequence: "Three ideas enter. One leaves. The process works.",
        },
        {
          label: "Have engineering build the first option.",
          desc: "Move fast and become attached to it.",
          effects: { quality: -1 },
          consequence: "The feature ships. The designer develops a thousand-yard stare.",
        },
        {
          label: "Prototype on paper. No code yet.",
          desc: "A surprisingly offensive amount of practicality.",
          effects: { quality: 1 },
          consequence: "Everyone learns something. Nobody gets attached to pixels.",
        },
        {
          label: "Put it to a team vote.",
          desc: "Destroy bad ideas before they acquire code.",
          effects: { morale: 1 },
          consequence: "You discover that preference and performance are different metrics.",
        },
      ],
    },
    {
      id: 'DES-023', epic: 'DESIGN',
      scenario: "Your lead designer wants to throw out the entire component library and start fresh. Engineering looks like you just suggested deleting the production database. The library is two years old and genuinely painful to work with. Half the components are slightly different versions of the same button.",
      choices: [
        {
          label: "Allow the full rebuild.",
          desc: "Choose violence against technical debt.",
          effects: { scope: -1 },
          consequence: "You spend six months paying off debt instead of refinancing it.",
        },
        {
          label: "Decline. Patch the existing library.",
          desc: "Keep the patient comfortable.",
          effects: { tech: -1 },
          consequence: "Button_Primary_Final becomes Button_Primary_Final_v2.",
        },
        {
          label: "Refactor only the critical components.",
          desc: "Treat the symptoms.",
          effects: { tech: 1 },
          consequence: "The biggest pain disappears. The weirdness remains.",
        },
        {
          label: "Bring in a contractor to assess.",
          desc: "Buy a second opinion.",
          effects: { trust: 1 },
          consequence: "The rebuild gains legitimacy through the ancient ritual of being expensive.",
        },
      ],
    },
    {
      id: 'DES-024', epic: 'DESIGN',
      scenario: "A designer says the current layout feels 'emotionally cramped.' Engineering asks whether emotions are now a required breakpoint. Someone opens Figma. Someone else opens Jira. The meeting has stopped producing progress and started producing metaphors.",
      choices: [
        {
          label: "Translate the feedback into specific UX issues.",
          desc: "Take the scenic route to clarity.",
          effects: { quality: 1 },
          consequence: "The team rediscovers the power of concrete nouns.",
        },
        {
          label: "Side with design and redo the layout.",
          desc: "The mockup has spoken.",
          effects: { scope: -1 },
          consequence: "The design gets cleaner, but the team loses a chunk of time to a problem nobody could originally define.",
        },
        {
          label: "Side with engineering and keep it moving.",
          desc: "The button can be clicked. What more do you want?",
          effects: { trust: -1 },
          consequence: "Progress continues, and design begins documenting your future mistakes with unusual precision.",
        },
        {
          label: "Put the design in front of users before changing it.",
          desc: "Let civilians decide.",
          effects: { quality: 1 },
          consequence: "Users identify a completely different problem.",
        },
      ],
    },
  ],
  3: [ // Development
    {
      id: 'DEV-024', epic: 'DEVELOPMENT',
      scenario: "Mid-sprint, a stakeholder drops in with 'one tiny change' that touches the API, UI, copy, analytics, and your remaining will to live.",
      choices: [
        {
          label: "Add it to this sprint.",
          desc: "The sprint yearns to grow.",
          effects: { scope: -1 },
          consequence: "The stakeholder remains convinced it was small. Three engineers quietly update their resumes.",
        },
        {
          label: "Push it to next sprint.",
          desc: "Future-you has availability.",
          effects: { scope: 1 },
          consequence: "The sprint survives intact. The stakeholder acts disappointed in the ceremonial way.",
        },
        {
          label: "Trade it for something of equal size.",
          desc: "Conservation of suffering.",
          effects: { scope: 1 },
          consequence: "The request remains urgent right up until it costs something.",
        },
        {
          label: "Ask for a written rationale and impact.",
          desc: "Introduce paperwork.",
          effects: { trust: 1 },
          consequence: "Additional context is requested. The request is never mentioned again.",
        },
      ],
    },
    {
      id: 'DEV-025', epic: 'DEVELOPMENT',
      scenario: "Your tech lead wants to refactor the authentication layer before the next feature. It wasn't on the roadmap. Engineering describes it as 'critical.' When asked why, one engineer says 'security concerns' and another says 'have you seen the code?'",
      choices: [
        {
          label: "Allow it.",
          desc: "Pay the maintenance bill voluntarily.",
          effects: { tech: 1 },
          consequence: "You spend two sprints delivering something customers already assumed they had.",
        },
        {
          label: "Decline and scope it for next quarter.",
          desc: "Give the authentication layer another quarter to hold itself together.",
          effects: { tech: -1 },
          consequence: "Next quarter's estimate includes everything that happened this quarter.",
        },
        {
          label: "Allow a 3-day timebox.",
          desc: "Negotiate with a codebase that isn't present at the meeting.",
          effects: { tech: 1 },
          consequence: "Day one is spent discovering why three days won't work.",
        },
        {
          label: "Reframe it as a strategic initiative.",
          desc: "Translate engineering discomfort into business value.",
          effects: { trust: -1 },
          consequence: "You solved a prioritization problem by renaming it.",
        },
      ],
    },
    {
      id: 'DEV-026', epic: 'DEVELOPMENT',
      scenario: "Your team has been blocked on a platform API for two weeks. The platform team now estimates another three. Every attempt to contact their lead is met with 'currently in meetings.' At this point you're no longer sure if the lead exists or is just a calendar event.",
      choices: [
        {
          label: "Escalate through management.",
          desc: "Convert a dependency into a political event.",
          effects: { trust: -1 },
          consequence: "It works. The platform lead responds within the hour. You now have an enemy on the 4th floor.",
        },
        {
          label: "Build a temporary workaround.",
          desc: "Solve an organizational problem with additional code.",
          effects: { tech: -1 },
          consequence: "Six months later, another team integrates directly with your workaround.",
        },
        {
          label: "Reorder the sprint. Build around it.",
          desc: "Prioritize work according to who answers Slack.",
          effects: { morale: 1 },
          consequence: "Several Q4 features are completed while the Q3 feature remains blocked.",
        },
        {
          label: "Document it and formally flag the risk.",
          desc: "Escalate the issue to Confluence.",
          effects: { trust: 1 },
          consequence: "The problem remains unsolved but exceptionally well documented.",
        },
      ],
    },
    {
      id: 'DEV-027', epic: 'DEVELOPMENT',
      scenario: "Three engineers have each filed a separate Jira ticket labeled 'CRITICAL.' None of the tickets reference each other. None of the engineers have discussed them together. All three insist their issue must be addressed before the next sprint. The word 'critical' has lost all meaning.",
      choices: [
        {
          label: "Address all three in sequence.",
          desc: "Fix everything. Ship nothing on time.",
          effects: { scope: -1 },
          consequence: "Engineering completes its roadmap. You still have yours.",
        },
        {
          label: "Triage with the team. Pick one.",
          desc: "Put all three emergencies in the same room.",
          effects: { tech: 1 },
          consequence: "Two tickets turn out to describe different symptoms of the same problem.",
        },
        {
          label: "Push all three to post-launch.",
          desc: "Ship now. Pay later. With interest.",
          effects: { tech: -1 },
          consequence: "You shipped faster. The three engineers now have a group chat you're not in.",
        },
        {
          label: "Bring in a senior engineer to assess.",
          desc: "Request a second opinion on three first opinions.",
          effects: { tech: 1 },
          consequence: "The senior engineer identifies a fourth issue. This one actually is critical.",
        },
      ],
    },
    {
      id: 'DEV-028', epic: 'DEVELOPMENT',
      scenario: "Nobody on the team writes documentation. Engineering says it's Product's job. Product says it's Engineering's job. The codebase currently contains more tribal knowledge than written knowledge. Launch is in 8 weeks.",
      choices: [
        {
          label: "Mandate docs in the sprint process.",
          desc: "Make forgetting more difficult.",
          effects: { tech: 1 },
          consequence: "Several engineers discover that self-documenting code requires a surprisingly knowledgeable reader.",
        },
        {
          label: "Hire a technical writer.",
          desc: "Summon the chosen one.",
          effects: { tech: 1 },
          consequence: "Greg, the new technical writer, asks why the system works this way. His onboarding becomes a retrospective.",
        },
        {
          label: "Let it go until post-launch.",
          desc: "Tomorrow's problem deserves tomorrow's attention.",
          effects: { tech: -1 },
          consequence: "Institutional knowledge continues its proud tradition of being institutional and not knowledge.",
        },
        {
          label: "Make documentation a launch blocker.",
          desc: "Weaponize process.",
          effects: { morale: -1 },
          consequence: "Critical business logic is recovered in Slack messages from 2024.",
        },
      ],
    },
    {
      id: 'DEV-029', epic: 'DEVELOPMENT',
      scenario: "Launch is two weeks away. Leadership appears in your roadmap review with 'one final feature request.' They promise it's the final request.",
      choices: [
        {
          label: "Add it.",
          desc: "The scope hungers.",
          effects: { scope: -1 },
          consequence: "The launch checklist gains a new item. The team gains a new eye twitch.",
        },
        {
          label: "Decline.",
          desc: "Scope is a finite resource. Allegedly.",
          effects: { scope: 1 },
          consequence: "The request returns the following morning as a launch dependency.",
        },
        {
          label: "Add a simplified version.",
          desc: "Build the smallest thing everyone can still complain about.",
          effects: { scope: -1 },
          consequence: "Leadership immediately renames the simplified version to Phase 1.",
        },
        {
          label: "Ask for the business impact.",
          desc: "Introduce a cost-benefit analysis with ten working days remaining.",
          effects: { trust: 1 },
          consequence: "The feature turns out to be critical to a demo scheduled for next quarter.",
        },
      ],
    },
    {
      id: 'DEV-030', epic: 'DEVELOPMENT',
      scenario: "Halfway through the sprint, engineering reports the feature is 'mostly done.' Upon investigation, this means the backend exists, the frontend is a Figma file, QA has seen screenshots, and no component has ever met another component in the wild.",
      choices: [
        {
          label: "Cut scope and finish the core flow.",
          desc: "Save the feature from itself.",
          effects: { scope: 1 },
          consequence: "The feature gets smaller, more coherent, and much less likely to humiliate you in demo.",
        },
        {
          label: "Push the team to finish everything.",
          desc: "Reality is a mindset.",
          effects: { morale: -1 },
          consequence: "The team delivers everything. Quality Assurance files a missing persons report.",
        },
        {
          label: "Move the unfinished work to next sprint.",
          desc: "Delay with professional vocabulary.",
          effects: { scope: 1 },
          consequence: "Several tickets achieve seniority.",
        },
        {
          label: "Ask for a live walkthrough of what actually works.",
          desc: "The demo cannot hurt you if you hurt it first.",
          effects: { quality: 1 },
          consequence: "Three blockers, two assumptions, and one architectural crime are discovered.",
        },
      ],
    },
    {
      id: 'DEV-031', epic: 'DEVELOPMENT',
      scenario: "The team spends 45 minutes debating the color of a button. No user has ever mentioned the button. No metric is affected by the button. The button has become the most discussed feature in the product.",
      choices: [
        {
          label: "Let design decide.",
          desc: "The adults are handling it.",
          effects: { quality: 1 },
          consequence: "Design chooses a slightly different shade of orange. The conversion rate remains blissfully unaware.",
        },
        {
          label: "End the debate and move on.",
          desc: "Declare victory and continue.",
          effects: { morale: 1 },
          consequence: "The debate ends. The color stays. Someone will bring this up in retro.",
        },
        {
          label: "Escalate the decision.",
          desc: "The button deserves governance.",
          effects: { morale: -1 },
          consequence: "The button receives executive sponsorship.",
        },
        {
          label: "Run an A/B test.",
          desc: "The scientific method enters the chat.",
          effects: { scope: -1 },
          consequence: "Months later, the button is still orange.",
        },
      ],
    },
    {
      id: 'DEV-039', epic: 'DEVELOPMENT',
      scenario: "Engineering asks for another two weeks. The estimate hasn't changed in six weeks, which is technically a form of consistency.",
      choices: [
        {
          label: "Trust the estimate.",
          desc: "What are the odds it happens twice?",
          effects: { trust: 1 },
          consequence: "The roadmap quietly updates itself to local time.",
        },
        {
          label: "Ask for a simpler version.",
          desc: "Negotiate with the laws of software development.",
          effects: { scope: 1 },
          consequence: "Simpler is defined in the meeting. The simpler version also takes two weeks.",
        },
        {
          label: "Ask what happened last time.",
          desc: "Compare the estimate to its natural habitat.",
          effects: { trust: -1 },
          consequence: "The team discovers 'two weeks' is a unit of optimism, not time.",
        },
        {
          label: "Double the estimate privately.",
          desc: "Apply the industry standard conversion rate.",
          effects: { trust: -1 },
          consequence: "Engineering estimates in dog years.",
        },
      ],
    },
    {
      id: 'DEV-032', epic: 'DEVELOPMENT',
      scenario: "By day six, velocity has collapsed. Standups are full of phrases like 'still looking into it' and 'almost there,' which are technically updates in the same way fog is technically weather.",
      choices: [
        {
          label: "Break work into smaller deliverables today.",
          desc: "Reduce ambiguity until progress has fewer places to hide.",
          effects: { quality: 1 },
          consequence: "Several tickets are discovered to be ecosystems.",
        },
        {
          label: "Push for longer hours to catch up.",
          desc: "Convert bad planning into human fatigue.",
          effects: { morale: -1 },
          consequence: "The team works nights. The bugs work weekends.",
        },
        {
          label: "Drop lower-priority tickets now.",
          desc: "Admit reality before reality schedules the meeting for you.",
          effects: { scope: 1 },
          consequence: "Reality arrives carrying scissors. Everyone agrees the cuts make sense and privately believes their ticket should have survived.",
        },
        {
          label: "Ask each engineer to show what changed since yesterday.",
          desc: "Replace progress poetry with receipts.",
          effects: { trust: 1 },
          consequence: "Status updates evolve into evidence.",
        },
      ],
    },
  ],
  4: [ // Testing
    {
      id: 'TEST-033', epic: 'TESTING',
      scenario: "QA files a P0 bug ticket two days before launch. It affects 20% of users but has a workaround. Your lead dev's Slack status is currently a red circle.",
      choices: [
        {
          label: "Delay launch to fix it.",
          desc: "Protect users from your calendar.",
          effects: { quality: 1 },
          consequence: "Stakeholders are upset for a week. Users remain blissfully unaware forever.",
        },
        {
          label: "Launch and hotfix within 24 hours.",
          desc: "The bug can enjoy a brief production tour.",
          effects: { quality: -1 },
          consequence: "The hotfix becomes the real launch.",
        },
        {
          label: "Remove the affected feature.",
          desc: "Save the product from one of its features.",
          effects: { scope: 1 },
          consequence: "The feature is escorted out of the release with dignity.",
        },
        {
          label: "Ship it.",
          desc: "A bold commitment to learning.",
          effects: { quality: -1 },
          consequence: "The bug was successfully promoted to production.",
        },
      ],
    },
    {
      id: 'TEST-034', epic: 'TESTING',
      scenario: "User acceptance testing submitted 200 pieces of feedback. Some reports are typos. Some suggest rebuilding the entire product. One user asked if the product could be more like Excel.",
      choices: [
        {
          label: "Tag and categorize everything.",
          desc: "Turn user pain into color-coded tabs.",
          effects: { morale: -1 },
          consequence: "Nothing has been fixed yet, but the spreadsheet is magnificent.",
        },
        {
          label: "Find the top 10 by frequency and fix them.",
          desc: "Let the complaints compete for resources.",
          effects: { quality: 1 },
          consequence: "The phrase 'more like Excel' becomes a recurring character.",
        },
        {
          label: "Hand it to the team to self-organize.",
          desc: "Throw 200 opinions into a room and lock the door.",
          effects: { quality: -1 },
          consequence: "The signal emerges slowly from the noise, like a submarine surfacing.",
        },
        {
          label: "Present all 200 items to stakeholders.",
          desc: "Share every thought a user has ever had.",
          effects: { morale: -1 },
          consequence: "Three hours later, the group has strong opinions about item #183.",
        },
      ],
    },
    {
      id: 'TEST-035', epic: 'TESTING',
      scenario: "Load testing shows the app starts degrading at 500 concurrent users. Marketing is expecting 2,000 users at launch. Engineering estimates two weeks to properly fix the issue. Launch is… sooner than that.",
      choices: [
        {
          label: "Delay launch until it's resolved.",
          desc: "The infrastructure has requested diplomatic talks.",
          effects: { quality: 1 },
          consequence: "A future postmortem quietly fails to occur.",
        },
        {
          label: "Launch with soft rate limiting.",
          desc: "First come, first served. Everyone else gets character development.",
          effects: { quality: -1 },
          consequence: "You successfully solve a scaling problem by preventing scale.",
        },
        {
          label: "Invest in performance optimization now.",
          desc: "The code would like to discuss its lifestyle choices.",
          effects: { tech: 1 },
          consequence: "The optimization effort uncovers several crimes against software.",
        },
        {
          label: "Launch to a waitlist to control load.",
          desc: "Turn server limitations into brand mystique.",
          effects: { quality: 1 },
          consequence: "The app can support 500 users comfortably and 2,000 users spiritually.",
        },
      ],
    },
    {
      id: 'TEST-036', epic: 'TESTING',
      scenario: "QA says the product is being held together by hope, browser cache, and Ethan, one of the engineers. You know that Ethan will be out the same week it's launched.",
      choices: [
        {
          label: "Push the release date by a week.",
          desc: "Give the bugs more time to introduce themselves.",
          effects: { tech: 1 },
          consequence: "Three critical bugs are discovered. Ethan already knew about all of them.",
        },
        {
          label: "Launch anyway.",
          desc: "Let production answer the questions nobody else can.",
          effects: { quality: -1 },
          consequence: "At 11:43 p.m., Ethan achieves legendary status from a beach.",
        },
        {
          label: "Strip out the risky bits and ship the rest.",
          desc: "A classic move for anyone who enjoys survival.",
          effects: { scope: 1 },
          consequence: "The release becomes smaller, uglier, and much less likely to ruin your weekend.",
        },
        {
          label: "Ask who is covering for Ethan.",
          desc: "Nothing clarifies launch risk like naming the backup plan.",
          effects: { trust: 1 },
          consequence: "For the first time, the company attempts to determine exactly what Ethan does all day.",
        },
      ],
    },
    {
      id: 'TEST-037', epic: 'TESTING',
      scenario: "QA approves the release saying that the feature works perfectly in staging, which would be reassuring if staging had resembled production at any point this year.",
      choices: [
        {
          label: "Block launch until staging is fixed.",
          desc: "Stop pretending the dollhouse is the real house.",
          effects: { tech: 1 },
          consequence: "You spend a week fixing staging and accidentally improve engineering culture.",
        },
        {
          label: "Ship anyway and monitor prod.",
          desc: "Let reality handle the final QA pass.",
          effects: { quality: -1 },
          consequence: "The monitoring dashboard achieves sentience.",
        },
        {
          label: "Manually test only the riskiest flows.",
          desc: "Check the parts most likely to ruin everyone's evening.",
          effects: { quality: 1 },
          consequence: "Production continues its role as the company's most realistic testing environment.",
        },
        {
          label: "Ask engineering how staging drift got this bad.",
          desc: "Turn discomfort into a process conversation.",
          effects: { trust: -1 },
          consequence: "Several temporary decisions are discovered to be celebrating birthdays.",
        },
      ],
    },
    {
      id: 'TEST-038', epic: 'TESTING',
      scenario: "The internal demo fails. It worked perfectly yesterday. You're supposed to demo this in an hour to the C-suite.",
      choices: [
        {
          label: "Delay the demo.",
          desc: "Buy time. Find the real problem.",
          effects: { trust: -1 },
          consequence: "The demo moves. The panic stays exactly where it was.",
        },
        {
          label: "Proceed confidently anyway.",
          desc: "Confidence is half the demo.",
          effects: { tech: -1 },
          consequence: "The demo works for the first three clicks, which briefly feels like victory.",
        },
        {
          label: "Blame WiFi.",
          desc: "It's out of your hands.",
          effects: { morale: 1 },
          consequence: "The stakeholders keep pinging you saying their WiFi connection is working great.",
        },
        {
          label: "Use screenshots and a backup recording.",
          desc: "Demo the dream, not the implementation.",
          effects: { trust: 1 },
          consequence: "Nobody notices until someone asks to click something.",
        },
      ],
    },
    {
      id: 'TEST-039', epic: 'TESTING',
      scenario: "The staging environment has been down twice, two bugs are marked 'probably fine,' and someone just said 'we can validate in prod' without irony. Release day is approaching like a tax audit.",
      choices: [
        {
          label: "Push the release a week.",
          desc: "Choose shame now over chaos later.",
          effects: { tech: 1 },
          consequence: "The product is ready for launch in the same way a raccoon is ready for a wedding.",
        },
        {
          label: "Launch anyway.",
          desc: "Let production answer the questions nobody else can.",
          effects: { quality: -1 },
          consequence: "Several assumptions complete their final journey.",
        },
        {
          label: "Strip out the risky bits and ship the rest.",
          desc: "A classic move for anyone who enjoys survival.",
          effects: { scope: 1 },
          consequence: "The release approaches with the confidence of a student who has not opened the textbook.",
        },
        {
          label: "Make the loudest person own the launch decision.",
          desc: "A bold governance model based entirely on consequences.",
          effects: { trust: 1 },
          consequence: "Risk tolerance falls sharply once someone suggests being on call.",
        },
      ],
    },
    {
      id: 'TEST-040', epic: 'TESTING',
      scenario: "QA logs 27 bugs before launch. Engineering says 19 are edge cases, 5 are known issues, and 3 are not reproducible, which is a fun way of saying they still exist.",
      choices: [
        {
          label: "Triage every bug and rank by user pain.",
          desc: "Replace category theater with actual prioritization.",
          effects: { quality: 1 },
          consequence: "Several bugs are downgraded from 'critical' to 'annoying.' One moves in the opposite direction.",
        },
        {
          label: "Close the edge cases and ship.",
          desc: "Trust that users will stay politely on the happy path.",
          effects: { quality: -1 },
          consequence: "The release goes smoothly for the fictional user you optimized for.",
        },
        {
          label: "Fix only the bugs tied to core flows.",
          desc: "Protect login, checkout, save, and anything else capable of public humiliation.",
          effects: { quality: 1 },
          consequence: "One bug survives every triage session through sheer charisma.",
        },
        {
          label: "Make bug owners demo the issue live.",
          desc: "A miracle cure for loose opinions.",
          effects: { trust: 1 },
          consequence: "Half the arguments vanish once people have to reproduce their confidence in front of witnesses.",
        },
      ],
    },
  ],
}

// Shown after each sprint, in order.
export const SPRINT_ENDINGS = [
  { title: 'Discovery complete',   line: 'You talked to users. Now decide how much of that to ignore.', button: 'Start Sprint 2: Strategy' },
  { title: 'Strategy complete',    line: 'Everyone is aligned. Nobody has asked on what.',              button: 'Start Sprint 3: Design' },
  { title: 'Design complete',      line: 'The mockups are beautiful. Engineering has seen them.',       button: 'Start Sprint 4: Development' },
  { title: 'Development complete', line: "It works on Ethan's laptop.",                                 button: 'Start Sprint 5: Testing' },
  { title: 'Testing complete',     line: 'All known bugs are now known issues.',                        button: 'See how the launch went' },
]
