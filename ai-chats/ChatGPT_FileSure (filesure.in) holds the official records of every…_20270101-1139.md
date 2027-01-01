---
title: FileSure (filesure.in) holds the official records of every…
conversation_id: cx_6b373facf94c8191bef75717d7f8f3b1
platform: ChatGPT
source_url: "https://chatgpt.com/s/cx_6b373facf94c8191bef75717d7f8f3b1"
exported: 2027-01-01T06:09:41.715Z
message_count: 31
word_count: 5622
content_types: [code, images, tables]
---

# FileSure (filesure.in) holds the official records of every…

## you asked #1

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Friday, 1 January at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?  this is a project i have to build for a company, ive given you all the details, now please tell what steps to follow

## chatgpt response #1

I’ll check the CSV so I can give you a three-hour plan with real search examples, tests, and a submission checklist.

I’m using the Cloud runtime skill to check whether I can read the public file from this workspace.

## you asked #2

this is the csv file

## chatgpt response #2

I checked your upload. The 600 records have only 424 distinct current names, and five companies share one exact name. That makes the company number essential for keeping records separate. I’ll use those duplicates to give you a concrete test for the search and filters.

I've gone through the complete assignment and analysed your CSV file. My recommendation is to approach this as a **small production-quality product**, with particular attention to search accuracy, user experience and how you work with AI.

You have an advantage because they explicitly encourage AI usage. We should use that strategically.

# 1. Understand how you will be evaluated

| Category | Marks | Our strategy |
|---|---:|---|
| AI steering | 35 | Meaningful prompts, testing, identifying mistakes and refining solutions |
| System architecture | 20 | Clean, modular, maintainable code |
| Functionality | 20 | Accurate fuzzy search, ranking and filters |
| Presentation | 15 | Confident, natural project demonstration |
| Design | 10 | Professional, responsive interface |
| **Total** | **100** | |

**AI steering alone carries 35 marks.** This means our development process deserves as much attention as the finished website.

# 2. Understand the dataset

I analysed the actual CSV you uploaded.

| Property | Finding |
|---|---:|
| Total companies | 600 |
| Unique company numbers | 600 |
| Unique current company names | 424 |
| Companies with old names | 90 |
| States | 10 |
| Status types | 4 |

The CSV contains seven columns.

| Column | Purpose |
|---|---|
| `company_number` | Unique company identification |
| `name` | Current registered name |
| `old_name` | Previous registered name |
| `state` | Location filter |
| `incorporated` | Incorporation date |
| `status` | Company status filter |
| `paid_up_capital_inr` | Financial information |

### An important discovery

There are **five companies named Manthan Logistics Private Limited**.

| State | Incorporated | Status |
|---|---|---|
| Telangana | 1997 | Active |
| Karnataka | 1994 | Active |
| Maharashtra | 2012 | Amalgamated |
| Rajasthan | 2006 | Active |
| Telangana | 2000 | Active |

Even two companies have the same name, state and status.

This is exactly why FileSure asks you to help users distinguish similar companies. We should display the company number, incorporation date and paid-up capital alongside the name.

# 3. Choose the technology stack

I recommend the following stack.

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Project setup and development |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Responsive styling |
| Fuse.js | Fuzzy name matching |
| Papa Parse | CSV parsing |
| Lucide React | Professional icons |
| Vitest | Automated testing |
| GitHub | Source code |
| Vercel | Free deployment |

### Do we need a backend?

No. There are only 600 companies, and the CSV is approximately 61 KB.

We can load the data once and perform searches directly in the browser. This keeps the application fast, inexpensive and easy to deploy.

You should be able to explain this architectural decision during your interview.

# 4. Plan the website design

I would build a clean, professional financial research interface inspired by modern banking and business software.

### Proposed layout

```text
┌──────────────────────────────────────────────────────┐
│  FileSure                          Company Search    │
├──────────────────────────────────────────────────────┤
│                                                      │
│           Find an Indian company                     │
│    Search by name, former name or company number      │
│                                                      │
│   ┌──────────────────────────────────────────────┐   │
│   │ 🔍 Search companies...                       │   │
│   └──────────────────────────────────────────────┘   │
│                                                      │
│   [ All States ▼ ] [ All Statuses ▼ ]  Clear filters │
│                                                      │
│   600 companies                         Sort by ▼    │
│                                                      │
│   ┌──────────────────────────────────────────────┐   │
│   │ Manthan Logistics Private Limited    Active  │   │
│   │ U16488TG1997PTC100685                      │   │
│   │ Telangana  ·  23 Oct 1997  ·  ₹4.29 Cr      │   │
│   │ Formerly Harbourly Electricals Pvt Ltd      │   │
│   └──────────────────────────────────────────────┘   │
│                                                      │
│   ┌──────────────────────────────────────────────┐   │
│   │ Manthan Logistics Private Limited    Active  │   │
│   │ U41667KA1994PTC104110                      │   │
│   │ Karnataka  ·  25 Apr 1994  ·  ₹6 Lakh        │   │
│   └──────────────────────────────────────────────┘   │
│                                                      │
│                 Previous  1  2  3  Next              │
└──────────────────────────────────────────────────────┘
```

### Design direction

- White and light-grey backgrounds
- Deep navy text and blue accents
- Inter or Geist typography
- Colour-coded status badges
- Subtle borders and shadows
- Highlighted matching text
- Responsive company cards
- Accessible keyboard navigation
- Comfortable spacing and readable typography

Avoid unnecessary animations, excessive gradients and unrelated dashboard elements.

# 5. Build an intelligent search engine

This is the most important technical part of the project.

We should implement multiple matching methods and combine them using a clear ranking system.

### Search behaviour

| User searches | Expected behaviour |
|---|---|
| `Manthan Logistics` | Find matching companies |
| `Manthan Logistcs` | Handle missing letters |
| `MANThAN` | Ignore capitalisation |
| `Manthan Logistics Pvt Ltd` | Understand abbreviations |
| `Everline Foods` | Find the company through its old name |
| `U91543WB1991PTC100411` | Find the exact company number |
| `U91543WB1991PTC100412` | Suggest the close company number |
| `xyzabcdef123456` | Show a helpful no-results message |

These examples are based on your actual dataset.

### Search ranking priority

1. Exact company number
2. Exact registered name
3. Exact former name
4. Name starts with the search query
5. Partial word matches
6. Fuzzy matches for spelling mistakes

We should handle near-matching company numbers separately and clearly label them as suggestions, since selecting the wrong legal entity could have consequences.

### Search normalisation

The search should understand variations such as these.

```text
Private Limited
Pvt Ltd
Pvt. Ltd.
PRIVATE LIMITED
```

We should also handle extra spaces, punctuation and case differences while preserving the original registered name for display.

### Search architecture

```text
User types a query
        ↓
Normalise the input
        ↓
Search current names, old names and numbers
        ↓
Calculate relevance
        ↓
Apply state and status filters
        ↓
Sort matching companies
        ↓
Display results
```

# 6. Organise the project professionally

Use a modular folder structure so that you can easily explain and modify the code during the next interview.

```text
filesure-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── Filters.tsx
│   │   ├── CompanyCard.tsx
│   │   ├── ResultsList.tsx
│   │   ├── EmptyState.tsx
│   │   └── Pagination.tsx
│   │
│   ├── hooks/
│   │   └── useCompanySearch.ts
│   │
│   ├── services/
│   │   ├── companyLoader.ts
│   │   └── searchEngine.ts
│   │
│   ├── utils/
│   │   ├── normalize.ts
│   │   └── formatters.ts
│   │
│   ├── types/
│   │   └── company.ts
│   │
│   ├── tests/
│   │   └── searchEngine.test.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── ai-chats/
│
├── README.md
└── package.json
```

Keeping search logic separate from the interface makes it easier to test, debug and improve.

# 7. Handle all edge cases

The company explicitly mentions testing unusual inputs. Make sure we cover these.

| Scenario | Expected behaviour |
|---|---|
| Empty search | Show all companies with pagination |
| Only spaces | Treat as empty search |
| Spelling mistake | Return relevant suggestions |
| Old company name | Show current name and former name |
| Duplicate names | Preserve every distinct company |
| Invalid search | Display helpful recovery options |
| Very long input | Remain responsive without breaking layout |
| Conflicting filters | Offer to clear filters |
| Missing old name | Hide the former-name field |
| CSV loading failure | Display an error with retry option |
| Mobile screen | No horizontal overflow |

### Example no-results state

> **No companies found**
>
> We couldn't find a company matching “xyzabcdef”.
>
> - Check the spelling.
> - Try a shorter company name.
> - Search using the company number.
>
> **Clear search** &nbsp; **Reset filters**

# 8. Use AI in a way that demonstrates your abilities

This is where you can gain a significant advantage in the assessment.

Develop the project in stages, reviewing each output before moving forward.

### Prompt 1 — Dataset analysis

> Analyse this CSV and identify data quality issues, duplicate company names, former names and edge cases that could affect search accuracy. Explain your findings before suggesting an implementation.

### Prompt 2 — Architecture

> Compare Fuse.js and a custom edit-distance search implementation for this dataset of 600 companies. Consider accuracy, maintainability, performance and explainability. Recommend an approach with trade-offs.

### Prompt 3 — Search implementation

> Implement the search engine as a standalone TypeScript module. Prioritise exact matches, support former names and common company suffix abbreviations, and preserve companies with identical names. Write automated tests using real CSV examples.

### Prompt 4 — Critical review

> Review the search implementation from the perspective of a chartered accountant trying to identify the correct legal entity. Find scenarios where it could return misleading results and demonstrate them with failing tests.

### Prompt 5 — UI improvement

> Evaluate the current interface for mobile usability, visual hierarchy, accessibility and distinguishing companies with identical names. Identify specific problems before making changes.

### Prompt 6 — Final evaluation

> Evaluate this project against FileSure's original assessment criteria. Identify remaining weaknesses, reproduce any bugs and prioritise improvements based on their impact on users.

**Actually test and challenge the AI's recommendations.** When something goes wrong, investigate it and ask for a correction. Keep the genuine conversation history, including unsuccessful attempts.

# 9. Test the application

Before deployment, perform automated and manual testing.

Here are particularly useful test cases from your dataset.

| Test | Expected result |
|---|---|
| `Manthan Logistics Private Limited` | All five exact-name records appear first |
| `Manthan Logistcs` | Relevant Manthan Logistics companies |
| `Everline Foods Pvt Ltd` | Quillon Agro India Private Limited |
| `Lotusfield Healthcare Pvt Ltd` | Include both companies sharing this former name |
| `U91543WB1991PTC100411` | Exact West Bengal company |
| Manthan Logistics + Telangana + Active | Two matching records |
| Clear all filters and search | All 600 companies available |

Also test at mobile widths of 320px, 375px and 430px, as well as a laptop screen.

# 10. Deploy the project

I recommend GitHub and Vercel.

1. Create a public GitHub repository named `filesure-company-search`.
2. Push your source code and original CSV.
3. Write a README explaining setup, architecture, search ranking, testing and limitations.
4. Sign into Vercel using GitHub.
5. Import the repository.
6. Deploy the application.
7. Open the deployed URL in an incognito window.
8. Verify that search, filters and CSV loading work without authentication.

# 11. Follow this three-hour development schedule

| Time | Task |
|---|---|
| 0–15 min | Project setup, dataset analysis and chat export preparation |
| 15–30 min | Architecture and UI planning |
| 30–70 min | Search engine and automated tests |
| 70–110 min | Build and style the interface |
| 110–130 min | Filters, pagination and edge cases |
| 130–145 min | Mobile testing and bug fixes |
| 145–160 min | GitHub, README and deployment |
| 160–180 min | Video, chat exports and submission |

# 12. Prepare your video

Keep the recording natural and approximately five minutes long.

Use these as discussion points, in your own words.

- **First minute** — Demonstrate the working application.
- **Second minute** — Show spelling mistakes, old names and duplicate companies.
- **Third minute** — Explain how the search engine works and why you chose the architecture.
- **Fourth minute** — Show a genuine AI mistake you discovered during development.
- **Fifth minute** — Explain how you corrected it and verified the solution.

Keep your camera on and share your screen. Avoid memorising a script.

# 13. Final submission checklist

- [ ] Public live website
- [ ] Public GitHub repository
- [ ] Complete source code
- [ ] Original CSV
- [ ] README with architectural decisions
- [ ] Passing automated tests
- [ ] Responsive mobile layout
- [ ] All AI conversation share links
- [ ] Original, unedited Markdown chat exports in `ai-chats/`
- [ ] Five-minute video with camera and screen sharing
- [ ] All links verified without signing in
- [ ] Submitted through the [FileSure submission portal](https://careers.filesure.in/project/send) before the deadline

**Important — This conversation already counts as part of your AI usage.** Preserve it and export the original conversation using a chat-export extension or the supported native history export. Verify that your messages appear in full. Don't have AI recreate the transcript.

---

# What we should do next

I suggest we build this together, step by step, so you understand every important decision and can confidently handle the live interview.

We have already completed **Phase 1 — Dataset analysis**.

Our remaining phases will be:

1. **Project setup** using React, Vite and TypeScript.
2. **Search engine development** with real dataset tests.
3. **Professional UI development** with responsive styling.
4. **Testing and refinement.**
5. **GitHub and Vercel deployment.**
6. **Interview preparation and final submission review.**

My goal would be to help you build a project that you can confidently demonstrate, explain and modify yourself.

## you asked #3

lets start

## chatgpt response #3

I’ll set up the app, then build the search around your CSV and test it against the tricky cases we found. I’ll also check the finished page on phone and laptop layouts.

The project is initialized with your original CSV. I’ll keep the search logic separate from the interface so you can test a ranking change on its own. GitHub rejected the workspace’s credentials, so I’ll also prepare a downloadable copy of the repository.

![image](images/image-001.jpg)

I’m using the plugin management skill to check for another GitHub connection. For search, I’ll use explicit spelling rules that we can test and explain, including a stricter rule for company numbers so a one-digit error is clearly flagged.

The brief calls for a public site. Since “let’s start” leaves publication timing open, should I make the tested page public or keep it private for your review first?

## you asked #4

<send_user_message_question_reply>
[{"questionItemId":"0","question":"The brief calls for a public site. Since “let’s start” leaves publication timing open, should I make the tested page public or keep it private for your review first?","answer":"Keep it private for review first"}]
</send_user_message_question_reply>

## chatgpt response #4

I’ll keep the project private and give you a review link. The app will load the CSV once and search locally, so typing a company name won’t send it to a search service.

The first 20 tests pass. They cover former names, spelling mistakes, combined filters, and all five exact Manthan Logistics matches. I also checked that changing one digit in a CIN produces a possible match, so the user knows to verify it.

The result rows now show the CIN, state, status, incorporation date and paid-up capital side by side. I’ve also added a way to save companies on the current device, so you can compare similar records without signing in.

I’ve added search tips with examples from the CSV. Choosing “Everline Foods” will show the current registered company and the former name that matched. I’m now checking the layout at smaller widths, especially long names and the “Under Liquidation” status.

![image](images/image-002.jpg)

![image](images/image-003.jpg)

![image](images/image-004.jpg)

![image](images/image-005.jpg)

I found a real search miss. `Manthan Logistcs` returns seven companies, but `ManthanLogistcs` returns none. The first version handled missing spaces and typos separately. I’ll add a failing test for that combination, fix the matcher, and check that unrelated names still stay out.

`filesure-company-search/src/lib/search.ts`

```diff
@@ -21,3 +21,4 @@
   const literal = clean(value)
-  const expanded = literal.replace(/\bpvt\b/g, 'private').replace(/\bltd\b/g, 'limited')
+  const expanded = literal.replace(/pvt\s*ltd$/, 'private limited')
+    .replace(/\bpvt\b/g, 'private').replace(/\bltd\b/g, 'limited')
   return { literal, expanded, words: expanded.split(' '), compact: expanded.replaceAll(' ', '') }
@@ -68,2 +69,15 @@
 
+  // A missing space can merge two words, e.g. "ManthanLogistcs".
+  // Compare at word boundaries so a shared few letters cannot match a long query.
+  if (query.compact.length >= 7 && query.words.length < field.words.length) {
+    let prefix = field.words[0]
+    for (let i = 1; i < field.words.length; i++) {
+      prefix += field.words[i]
+      if (prefix.length > query.compact.length + 2) break
+      if (i + 1 <= query.words.length) continue
+      const edits = distance(prefix, query.compact, 2)
+      if (edits <= 2) return FUZZY + edits
+    }
+  }
+
   // Require each term to match a distinct word. Common suffixes alone must
```

Both new regression tests pass. I also ran 3,960 checks across the full CSV, including every current name, former name and CIN, plus deliberately mistyped versions. Each search included the intended record. I’ll keep that check in the project so you can rerun it after changes.

![image](images/image-006.jpg)

![image](images/image-007.jpg)

![image](images/image-008.jpg)

![image](images/image-009.jpg)

![image](images/image-010.jpg)

The phone and laptop checks passed for filtering, saving, copying CINs, and recovering from a failed CSV load. The accessibility check flagged low contrast on two company initials. I’ll darken those colours and rerun the browser tests.

All 22 unit tests and seven browser tests now pass, including the contrast check. I’ll start an owner-only preview of the production build and package the source. The preview server will restart when this workspace wakes up.

![image](images/image-011.jpg)

We've built the first working version of your **FileSure Company Search** project.

### [Open your private website preview](https://b12aca2d713c8191842efd1d40ba1a27--3000--preview.chatgpt.site/)

[Download complete source code](/workspace/filesure-company-search.zip) · [View README](/workspace/filesure-company-search/README.md)

### What's implemented

- All 600 companies from your CSV
- Typo-tolerant search, former names and CIN lookup
- State and status filters
- Sorting and pagination
- Company details and bookmarks
- Responsive desktop and mobile layouts
- Helpful empty results and error messages

### Test it yourself

| Search for | What to expect |
|---|---|
| `Manthan Logistcs` | Spelling correction |
| `Everline Foods` | Former-name match |
| `ManthanLogistcs` | Missing space and spelling correction |
| `U91543WB1991PTC100412` | Possible CIN match warning |
| `xyzabcdef123456` | Helpful no-results screen |

### Testing completed

- ✅ 22 unit tests passed
- ✅ 7 browser tests passed
- ✅ 3,960 dataset retrieval checks passed
- ✅ Responsive layouts tested from 320px to 1440px

I implemented a custom fuzzy-matching algorithm so you can explain the ranking and spelling rules during your interview.

**We also found a genuine AI mistake** during development. The original search failed when a spelling mistake and missing space occurred together. We reproduced it with failing tests, fixed it and preserved the changes in Git history. This is useful evidence for your interview.

### What's next

Review the private website and tell me what you think about the design and functionality. We'll refine it before publication.

As requested, nothing has been published publicly. GitHub authentication also needs reconnecting before deployment. Your original AI chat exports and personal demonstration video are still pending.

## you asked #5

site is not opening in browser

## chatgpt response #5

I’ll check whether the private preview restarted, then test the page and its CSV from the browser. I’ll keep it private.

The app is running and serving the original CSV. The private link returns “401 Sign in required” when opened without a ChatGPT session. I’ll also make a single HTML file you can download and open in your browser without signing in or running a server.

The single-file copy loaded all 600 records with networking disabled. I tested former-name search, typo matching, and both filters. The hosted link still requires sign-in, and the test browser reported a certificate error, so I couldn’t verify that link end to end.

I've created a version you can open directly in your browser.

### [Download and open FileSure]( /workspace/filesure-company-search/FileSure.html)

1. Download the HTML file.
2. Double-click it.
3. Open it in Chrome or Edge.

**No installation, login or internet connection is required.** All 600 companies are included, and I've verified the search and filters offline.

[Alternative ZIP download](/workspace/filesure-offline.zip)

The previous private preview encountered authentication and certificate issues. I've kept the project private as requested.

## you asked #6

instead of an html page can you deploy it on vercel or github pages?

## chatgpt response #6

I’ll check which hosting account is available and verify the production build. Since you previously asked for a private review, I’ll confirm the access setting before publishing.

You previously asked to keep the site private. Should the deployed page now be public for FileSure reviewers, or still require sign-in?

## you asked #7

<send_user_message_question_reply>
[{"questionItemId":"0","question":"You previously asked to keep the site private. Should the deployed page now be public for FileSure reviewers, or still require sign-in?","answer":"Make the website public for reviewers"}]
</send_user_message_question_reply>

## chatgpt response #7

The production build and all 22 unit tests passed. GitHub rejected the workspace credentials, so I’ll use Vercel’s public deployment option. Vercel requires you to claim an accountless deployment to keep it live. I’ll keep the claim link separate from the reviewer URL and the chat export.

**Your [Vercel site is live](https://sonic-zinc-eqdvz8v.tmp.now/). Please claim it now.** Vercel gives you one hour, until **2:07 am IST on Thursday, 31 December**. Open [your private claim file](/workspace/Vercel-private-claim.txt), copy its URL into your browser and finish claiming the project in your Vercel account. Keep that URL out of GitHub and the AI chat export. Once claimed, send me only the public production URL so I can verify it.

Your website is now live on Vercel! 🎉

### [Open FileSure Company Search](https://sonic-zinc-eqdvz8v.tmp.now/)

I've verified that all 600 companies and the website assets are publicly accessible without signing in.

**Important — Claim your deployment before 2:07 AM IST on 31 December.** Otherwise, Vercel will automatically remove it.

1. [Download your private Vercel claim link](/workspace/Vercel-private-claim.txt).
2. Open the link inside the file.
3. Sign in or create a free Vercel account.
4. Select your personal account and click **Transfer**.

Once claimed, your website will stay live. Keep the claim link private.

The public GitHub repository is still pending.

## you asked #8

i have claimed the link

## chatgpt response #8

I’ll check whether Vercel now shows a permanent production URL and verify which link reviewers can open without signing in.

**Your Vercel project has been successfully claimed.** I confirmed this with Vercel, and the website is serving all 600 company records.

Please open your [Vercel Dashboard](https://vercel.com/dashboard), select the project and copy its production domain ending in `.vercel.app`.

Send me that link so I can verify the permanent URL for your submission.

Then we'll move on to **publishing the code on GitHub**.

## you asked #9

[https://temporary-sonic-zinc-eqdvz8v-qwe76l8tf-anon-delta-lake.vercel.app/](https://temporary-sonic-zinc-eqdvz8v-qwe76l8tf-anon-delta-lake.vercel.app/)

## chatgpt response #9

I’ll test the link without signing in and check that it serves the same app and all 600 company records.

I checked your link, and **it redirects visitors to a Vercel login page.** FileSure requires a publicly accessible website.

Your [original deployment](https://sonic-zinc-eqdvz8v.tmp.now/) is currently accessible without signing in, and all 600 records are available.

Let's find your permanent public URL.

1. Open your [Vercel Dashboard](https://vercel.com/dashboard).
2. Select your project.
3. Go to **Settings → Domains**.
4. Copy the domain assigned to **Production**.

Send me that URL or a screenshot of the Domains section. I'll verify it before we proceed to GitHub.

## you asked #10

[https://sonic-zinc-eqdvz8v.tmp.now/](https://sonic-zinc-eqdvz8v.tmp.now/)

## chatgpt response #10

I’ll recheck this exact URL without signing in, including the search page and the company data reviewers need.

The link works without a login. All 14 files match the tested build, including 600 distinct company records. I’ll add this URL to the README and refresh the source ZIP for GitHub.

✅ **Verified! Your website is publicly accessible without signing in.**

**Live submission link:** https://sonic-zinc-eqdvz8v.tmp.now/

All 600 company records and website assets are loading correctly. I've also updated the README with your live link.

### Next step — GitHub

[Download the updated source code](/workspace/filesure-company-search.zip)

GitHub authentication is currently unavailable in this workspace. To proceed, create a [new public GitHub repository](https://github.com/new) named `filesure-company-search` and send me its URL.

### Submission progress

- ✅ Website development
- ✅ Testing
- ✅ Public deployment
- ⏳ GitHub repository
- ⏳ Original AI chat exports
- ⏳ Five-minute demonstration video

## you asked #11

![image](images/image-012.jpg)

## chatgpt response #11

Everything in your screenshot is set correctly.

### 1. Add this description

```text
A responsive company search application built with React and TypeScript, featuring fuzzy search, former-name matching, CIN lookup, advanced filtering and automated testing.
```

### 2. Keep these settings

| Setting | Value |
|---|---|
| Repository name | `filesure-company-search` |
| Visibility | Public |
| Add README | Off |
| Add .gitignore | No .gitignore |
| Add license | No license |
| Hash algorithm | SHA-1 (default) |

Our project already includes a README and `.gitignore`.

### 3. Create the repository

Scroll down and click the green **Create repository** button.

Once created, send me the next screenshot or repository URL. I'll guide you through uploading the complete project.

## you asked #12

![image](images/image-013.jpg)

## chatgpt response #12

Your public GitHub repository has been created successfully! ✅

### Step 1 — Download the project

[Download FileSure source code ZIP](/workspace/filesure-company-search.zip)

Right-click the downloaded ZIP file and select **Extract All**.

### Step 2 — Upload the files

On the GitHub screen you just shared, under **Quick setup**, click the blue **“uploading an existing file”** link.

### Step 3 — Select the project files

Open the extracted folder until you see these files and folders.

```text
ai-chats/
public/
scripts/
src/
tests/
.gitignore
README.md
index.html
package.json
package-lock.json
playwright.config.ts
tsconfig.json
vite.config.ts
```

Press **Ctrl + A** and drag all the contents into the GitHub upload area.

**Important:** Upload the extracted contents directly. Avoid uploading the ZIP file or wrapping everything inside another folder.

### Step 4 — Commit changes

Scroll down and enter this commit message.

```text
Build FileSure company search with fuzzy matching, filters and responsive UI
```

Click the green **Commit changes** button.

### Step 5 — Send me a screenshot

Once uploaded, send me the repository screenshot. We'll verify the structure and then handle the mandatory AI chat exports.

Your repository link is [github.com/Pranvat7/filesure-company-search](https://github.com/Pranvat7/filesure-company-search).

## you asked #13

![image](images/image-014.jpg)

## chatgpt response #13

The screenshot shows the files at the top level, but I don’t see the source or data folders. I’ll compare the public repository with the tested project and package anything missing.

I checked your GitHub repository directly. **The eight files uploaded correctly, but five important folders are missing.** The project cannot run without them.

I've prepared a ZIP containing only the missing folders.

### Step 1 — Download and extract

[Download missing folders ZIP](/workspace/filesure-missing-folders.zip)

Right-click → **Extract All**.

### Step 2 — Upload to GitHub

1. Click **Add file → Upload files** on your repository.
2. Open the extracted folder.
3. Select all five folders together.

```text
📁 ai-chats
📁 public
📁 scripts
📁 src
📁 tests
```

4. **Drag and drop the folders directly** from Windows File Explorer into the GitHub upload area. Avoid using the file selection button, which may skip folders.
5. Wait for the files to finish uploading.
6. Click **Commit changes**.

You don't need to delete anything already uploaded.

Once done, tell me **“uploaded”** and I'll verify all 25 project files directly on GitHub.

After that, we'll add your mandatory original AI chat exports to `ai-chats`.

## you asked #14

it is coming like this

![image](images/image-015.jpg)

## chatgpt response #14

Yes, this is correct! GitHub displays individual files with their folder paths.

For example, `/src/components/Company.tsx` means GitHub will preserve the folder structure.

### Now follow these steps

1. Check that `/public/companies.csv` is included near the top.
2. Scroll down to **Commit changes**.
3. Enter this commit message.

   ```
   Add search engine, UI components, company dataset and automated tests
   ```

4. Select **Commit directly to the main branch**.
5. Click the green **Commit changes** button.

Once finished, tell me **“done”**. I'll verify the entire repository directly on GitHub.

## you asked #15

done

## chatgpt response #15

I’ll check the latest GitHub commit against the tested project, then confirm whether anything is still missing for submission.

✅ **GitHub upload verified successfully!**

I downloaded your public repository, compared all 24 project files with our original code, installed the dependencies and rebuilt the application.

| Check | Result |
|---|---|
| Source code | ✅ Complete |
| All 600 companies | ✅ Verified |
| Production build | ✅ Passed |
| All 22 unit tests | ✅ Passed |
| Public website | ✅ Accessible |
| AI chat exports | ⏳ Pending |
| Interview video | ⏳ Pending |

### Your submission links

- **Live website:** [Open FileSure](https://sonic-zinc-eqdvz8v.tmp.now/)
- **GitHub:** [Pranvat7/filesure-company-search](https://github.com/Pranvat7/filesure-company-search)

## Next step — Export our AI conversation

This is mandatory for your application.

1. Open this conversation in Chrome.
2. Use a compatible chat-export extension to export the complete conversation as **Markdown (.md)**.
3. Name the file `01-filesure-development.md`.
4. Open it and verify that your original messages and the AI responses are included in full.
5. Create a folder named `ai-chats` on your computer.
6. Place the exported Markdown file inside it.
7. Upload the entire `ai-chats` folder to GitHub using **Add file → Upload files**.

The empty placeholder folder was skipped during your previous upload, which is fine.

**Keep the conversation unedited**, as FileSure explicitly requires. Also save a share link if your chat interface supports it.

Once this is complete, we'll prepare for your five-minute video and make sure you understand every important technical decision.

## you asked #16

can you create a file with all our chats?

---
[Powered by XWX Exporter](https://xwxexporter.com)

