/* One catalog for Lip Academy courses: names, landing copy, tuition, and the
   detail a student needs before registering. Prices live only here so they
   can be changed in one place. Registration still reads COURSES from
   courses.js for the picker; this file extends that list with AI Automation
   and the public course pages. */

import { COURSES } from './courses.js'
import { AI_AUTOMATION_COURSE, AI_AUTOMATION_COURSE_NAME } from './offer.js'
import { AI_AUTOMATION_REGISTRATION_URL } from './academy.js'

export const REGISTRATION_FEE_NAIRA = 5000

export const COURSE_MODE =
  'Physical classes at RSU Tech Hub, Port Harcourt, or live online.'

export const COURSE_CERTIFICATE =
  'Lip Academy certificate of completion after you finish the coursework and the final project.'

export function formatNaira(amount) {
  return '₦' + Number(amount || 0).toLocaleString('en-NG')
}

export function slugifyCourse(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function weeks(rows) {
  return rows.map((row, index) => ({
    week: index + 1,
    title: row[0],
    topics: row[1],
  }))
}

/* Suggested tuition in Naira. These are starting prices for the owner to
   confirm. They sit above short Gombe academy fees and below typical Port
   Harcourt hub fees, scaled to Lip course length. */
const DETAILS = {
  'Frontend Web Development': {
    price: 100000,
    summary:
      'Build responsive websites with HTML, CSS, and JavaScript. You finish with live pages you can show a client or employer.',
    overview:
      'This course takes you from a blank page to a working website. You learn page structure, layout, and browser behaviour, then ship a portfolio site and a small web app. Classes are practical: every week ends with something that runs in the browser.',
    audience:
      'Beginners who can use a computer and want a first job or freelance path in web development. No prior coding is required.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Git', 'VS Code', 'Chrome DevTools'],
    outcomes: [
      'Build a responsive multipage website from a design.',
      'Write JavaScript that handles forms, clicks, and simple data.',
      'Publish a portfolio site with Git and a live host.',
    ],
    curriculum: weeks([
      ['How the web works', 'Browsers, files, URLs, and your first HTML page.'],
      ['HTML structure', 'Headings, lists, links, images, forms, and semantic tags.'],
      ['CSS foundations', 'Selectors, colour, type, spacing, and the box model.'],
      ['Layout', 'Flexbox, Grid, and pages that hold up on a phone.'],
      ['Responsive design', 'Breakpoints, fluid type, and mobile first screens.'],
      ['JavaScript basics', 'Variables, functions, conditions, and loops.'],
      ['The DOM', 'Select elements, change content, and respond to events.'],
      ['Forms and validation', 'Collect input, check it, and show clear errors.'],
      ['Fetch and APIs', 'Load public data and render it on the page.'],
      ['Git and teamwork', 'Commits, branches, and a clean project history.'],
      ['Portfolio project', 'Plan, build, and review a complete marketing site.'],
      ['Web app project', 'A small interactive app with saved state.'],
      ['Accessibility and performance', 'Readable pages, alt text, and faster loads.'],
      ['Deploy', 'Host the site and check it on a real phone.'],
      ['Portfolio review', 'Tighten the work and write a short case study.'],
      ['Demo day', 'Present the live projects and receive mentor feedback.'],
    ]),
  },
  'Backend & APIs': {
    price: 125000,
    summary:
      'Build servers, databases, and APIs with Node.js and Python. You learn how apps store data and talk to the frontend.',
    overview:
      'Backend work is the logic and data behind every serious product. You design databases, write APIs, handle login, and deploy a service that another app can call. The course assumes you already know basic programming.',
    audience:
      'Learners with some coding experience who want to build the server side of websites and apps.',
    tools: ['Node.js', 'Python', 'Express', 'PostgreSQL', 'Postman', 'Git'],
    outcomes: [
      'Design a relational database for a real product.',
      'Build a REST API with authentication and validation.',
      'Deploy a backend and document how to call it.',
    ],
    curriculum: weeks([
      ['Backend map', 'Clients, servers, HTTP, and where data lives.'],
      ['Node and Python setup', 'Runtimes, packages, and project structure.'],
      ['HTTP and REST', 'Routes, status codes, JSON, and Postman.'],
      ['Express or FastAPI', 'Build a first API with clear endpoints.'],
      ['SQL foundations', 'Tables, keys, inserts, and queries.'],
      ['PostgreSQL in practice', 'Schema design for users, orders, or courses.'],
      ['CRUD APIs', 'Create, read, update, and delete records safely.'],
      ['Validation and errors', 'Reject bad input and return useful messages.'],
      ['Authentication', 'Passwords, sessions or tokens, and protected routes.'],
      ['Authorisation', 'Roles, ownership checks, and least privilege.'],
      ['File uploads', 'Store files and keep public URLs under control.'],
      ['Testing APIs', 'Automated checks for happy paths and failures.'],
      ['Security basics', 'Injection, secrets, and environment variables.'],
      ['Performance', 'Indexes, pagination, and slow query checks.'],
      ['Deploy', 'Ship the API and connect it to a simple frontend.'],
      ['Docs', 'Write endpoint notes another developer can follow.'],
      ['Capstone build', 'A complete API for a Lip style product.'],
      ['Capstone harden', 'Auth, tests, and error handling on the capstone.'],
      ['Capstone deploy', 'Live URL, seed data, and a demo script.'],
      ['Demo day', 'Walk through the API and the design choices.'],
    ]),
  },
  'Full-Stack Web Development': {
    price: 180000,
    summary:
      'Learn frontend and backend in one track. You build complete web apps, from the screen a user sees to the database behind it.',
    overview:
      'Full stack is the longest Lip web track because it covers both sides of a product. You start with pages and JavaScript, then add servers, databases, login, and deployment. The finish line is a working app with a public URL.',
    audience:
      'Beginners who want one complete path into web development, and career switchers who can commit to a longer programme.',
    tools: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'PostgreSQL', 'Git', 'VS Code'],
    outcomes: [
      'Build a responsive frontend and connect it to your own API.',
      'Store user data in PostgreSQL with login and protected pages.',
      'Deploy a full product and explain how each layer works.',
    ],
    curriculum: weeks([
      ['Web foundations', 'How browsers, servers, and files work together.'],
      ['HTML', 'Structure pages, forms, and accessible content.'],
      ['CSS', 'Layout, type, and a consistent visual system.'],
      ['Responsive UI', 'Phone, tablet, and desktop layouts.'],
      ['JavaScript basics', 'Logic, functions, and clean scripts.'],
      ['DOM and events', 'Interactive pages without a framework yet.'],
      ['Frontend project', 'A complete marketing site, reviewed in class.'],
      ['Git', 'Version control for solo and pair work.'],
      ['Modern JavaScript', 'Modules, async code, and fetch.'],
      ['Frontend framework intro', 'Components, state, and routing.'],
      ['App UI', 'Build the screens for your product.'],
      ['Node servers', 'HTTP, routes, and JSON APIs.'],
      ['SQL and PostgreSQL', 'Tables, relations, and queries.'],
      ['CRUD', 'Connect the UI to create and list records.'],
      ['Auth', 'Register, log in, and protect private pages.'],
      ['Uploads and media', 'Images and files in the product.'],
      ['Validation', 'Client and server checks that agree.'],
      ['Security pass', 'Secrets, injection, and safe defaults.'],
      ['Testing', 'API checks and a short UI test plan.'],
      ['Admin tools', 'A simple staff view for the product data.'],
      ['Payments overview', 'How checkout fits a Nigerian product.'],
      ['Deploy frontend', 'Host the UI and set environment values.'],
      ['Deploy backend', 'Host the API and database.'],
      ['Performance', 'Images, queries, and load time.'],
      ['Capstone plan', 'Scope a product you can finish.'],
      ['Capstone build', 'Ship the core user journey.'],
      ['Capstone polish', 'Fix bugs, write a README, and record a demo.'],
      ['Demo day', 'Present the live full stack product.'],
    ]),
  },
  'Mobile App Development': {
    price: 130000,
    summary:
      'Build Android and iOS apps with Flutter. You ship screens, data, and a installable demo that works on a real phone.',
    overview:
      'Mobile apps need layout, navigation, device testing, and a backend. This course uses Flutter so one codebase can target Android and iOS. You finish with an app a reviewer can install or open.',
    audience:
      'Learners with some coding experience who want to build phone apps for Nigerian users.',
    tools: ['Flutter', 'Dart', 'Android Studio', 'Firebase', 'Git', 'Figma'],
    outcomes: [
      'Build a multipage Flutter app with clean navigation.',
      'Save and load data from a backend or Firebase.',
      'Test on a device and prepare a release build.',
    ],
    curriculum: weeks([
      ['Mobile product basics', 'App types, stores, and device constraints.'],
      ['Dart foundations', 'Types, functions, and collections.'],
      ['Flutter setup', 'Widgets, hot reload, and project structure.'],
      ['Layout', 'Rows, columns, lists, and phone safe areas.'],
      ['Navigation', 'Routes, tabs, and passing data between screens.'],
      ['Forms', 'Input, validation, and keyboard behaviour.'],
      ['State', 'Keep UI in sync as the user acts.'],
      ['Lists and detail', 'Feeds, cards, and empty states.'],
      ['Local storage', 'Save settings and drafts on the device.'],
      ['HTTP', 'Call an API and show loading and error states.'],
      ['Auth screens', 'Login, register, and session handling.'],
      ['Firebase or backend', 'Users, records, and simple rules.'],
      ['Media', 'Camera, gallery, and image display.'],
      ['Maps or location', 'A practical location feature if the product needs it.'],
      ['Notifications', 'When to alert the user, and when not to.'],
      ['Testing on device', 'Android phones, slow networks, and small screens.'],
      ['UI polish', 'Theme, type, and consistent spacing.'],
      ['Capstone plan', 'Choose an app with a clear user job.'],
      ['Capstone build', 'Core flows working end to end.'],
      ['Release and demo', 'Build, install, and present the app.'],
    ]),
  },
  'UI/UX Product Design': {
    price: 80000,
    summary:
      'Design apps and websites people can use. You research users, sketch flows, and build clickable Figma prototypes.',
    overview:
      'Product design is research, structure, and interface craft. You learn to interview users, map a flow, and design screens that work on a phone. The course ends with a case study and a prototype.',
    audience:
      'Beginners who like visual problem solving. No coding is required.',
    tools: ['Figma', 'FigJam', 'Google Forms', 'Notion'],
    outcomes: [
      'Run a short user interview and turn notes into insights.',
      'Design a mobile flow with wireframes and a clickable prototype.',
      'Present a case study that explains the problem and the design.',
    ],
    curriculum: weeks([
      ['What product design is', 'UX, UI, and the job of a designer on a team.'],
      ['Users and problems', 'Who the product is for, and what they need done.'],
      ['Research', 'Interviews, surveys, and honest note taking.'],
      ['Insights', 'Affinity notes, personas, and a problem statement.'],
      ['Flows', 'Task maps and the shortest path to the goal.'],
      ['Wireframes', 'Low fidelity screens before visual polish.'],
      ['Figma basics', 'Frames, components, and auto layout.'],
      ['Visual design', 'Type, colour, spacing, and hierarchy.'],
      ['Mobile UI', 'Thumb reach, tap targets, and small screens.'],
      ['Prototyping', 'Clickable flows a tester can try.'],
      ['Usability tests', 'Watch a user, note friction, and revise.'],
      ['Case study and demo', 'Present the problem, process, and final screens.'],
    ]),
  },
  'Graphic Design & Branding': {
    price: 60000,
    summary:
      'Create logos, posters, and brand systems with Canva and Adobe tools. You leave with a small brand kit for a real brief.',
    overview:
      'This course teaches visual communication for businesses. You study type, colour, and layout, then design a logo, social posts, and a simple brand guide.',
    audience:
      'Beginners who want design skills for business, church, campus, or freelance work.',
    tools: ['Canva', 'Adobe Photoshop', 'Adobe Illustrator', 'Figma'],
    outcomes: [
      'Design a logo and a simple brand guide.',
      'Lay out posters and social graphics that stay readable on a phone.',
      'Export files correctly for print and digital use.',
    ],
    curriculum: weeks([
      ['Design basics', 'Contrast, alignment, repetition, and proximity.'],
      ['Typography', 'Type pairing, size, and readable body text.'],
      ['Colour', 'Palettes, contrast, and brand colour roles.'],
      ['Canva production', 'Fast layouts for social and print.'],
      ['Photoshop', 'Photo edits, mockups, and clean exports.'],
      ['Illustrator', 'Vector logos and icons.'],
      ['Logo process', 'Brief, sketches, and a final mark.'],
      ['Brand kit', 'Logo, colour, type, and usage rules.'],
      ['Campaign set', 'Poster, flyer, and three social posts.'],
      ['Portfolio and demo', 'Present the brand kit and take feedback.'],
    ]),
  },
  'Data Analysis': {
    price: 90000,
    summary:
      'Turn spreadsheets and databases into decisions. You clean data in Excel, query it with SQL, and present it in Power BI.',
    overview:
      'Data analysis is a practical business skill. You learn to collect, clean, and question data, then show a clear chart a manager can act on. The final project uses a Nigerian business dataset.',
    audience:
      'Beginners, students, and office workers who want analyst skills. No coding background is required.',
    tools: ['Microsoft Excel', 'SQL', 'Power BI', 'Google Sheets'],
    outcomes: [
      'Clean a messy spreadsheet and document the steps.',
      'Write SQL queries that answer a business question.',
      'Build a Power BI dashboard with a short written insight.',
    ],
    curriculum: weeks([
      ['Analyst role', 'Questions, metrics, and what a good answer looks like.'],
      ['Excel foundations', 'Tables, formulas, and clean sheets.'],
      ['Excel analysis', 'Lookups, pivots, and conditional logic.'],
      ['Data cleaning', 'Duplicates, missing values, and consistent labels.'],
      ['Charts', 'Pick the chart that matches the question.'],
      ['SQL setup', 'Tables, SELECT, WHERE, and ORDER BY.'],
      ['SQL joins', 'Combine tables without losing rows you need.'],
      ['SQL aggregates', 'GROUP BY, counts, sums, and averages.'],
      ['Power BI import', 'Load data and fix types.'],
      ['Power BI model', 'Relationships and simple measures.'],
      ['Dashboards', 'Filters, cards, and a one page story.'],
      ['Business project', 'Analyse a sales, school, or operations dataset.'],
      ['Insight writing', 'State the finding, the limit, and the next action.'],
      ['Demo day', 'Present the dashboard and defend the numbers.'],
    ]),
  },
  'Data Science & AI': {
    price: 135000,
    summary:
      'Use Python to analyse data, train simple models, and ship an AI project. The work is practical, with notebooks you can show.',
    overview:
      'This track moves from Python basics into data science and applied AI. You clean data, explore it, train a model, and explain the result in plain language. Some coding comfort helps, and the first weeks rebuild the basics.',
    audience:
      'Learners with some coding or strong spreadsheet skill who want Python, machine learning, and AI project work.',
    tools: ['Python', 'Jupyter', 'Pandas', 'scikit-learn', 'Matplotlib', 'Git'],
    outcomes: [
      'Write Python notebooks that clean and explore a dataset.',
      'Train and evaluate a simple prediction model.',
      'Present an AI project with the data, method, and limits.',
    ],
    curriculum: weeks([
      ['Python setup', 'Notebooks, variables, and running code.'],
      ['Python logic', 'Conditions, loops, and functions.'],
      ['Data structures', 'Lists, dictionaries, and files.'],
      ['NumPy', 'Arrays and numeric work.'],
      ['Pandas', 'Load, filter, and reshape tables.'],
      ['Cleaning', 'Missing data, types, and outliers.'],
      ['Visualisation', 'Charts that support a claim.'],
      ['Statistics for decisions', 'Averages, spread, and correlation.'],
      ['SQL for data science', 'Pull the table you need.'],
      ['Machine learning map', 'Supervised tasks and train test splits.'],
      ['Regression', 'Predict a number and read the error.'],
      ['Classification', 'Predict a category and read a confusion matrix.'],
      ['Feature work', 'Encode categories and scale values.'],
      ['Model comparison', 'Baseline first, then a better model.'],
      ['Intro to neural nets', 'What a network is, without hype.'],
      ['Applied AI tools', 'Use an API model inside a small script.'],
      ['Ethics and bias', 'Check who the model fails.'],
      ['Capstone plan', 'Pick a dataset and a question.'],
      ['Capstone build', 'Notebook, model, and charts.'],
      ['Demo day', 'Explain the result to a non technical listener.'],
    ]),
  },
  'Cloud Computing & DevOps': {
    price: 120000,
    summary:
      'Deploy and run software on AWS or Azure with Docker and CI. You learn how teams ship updates without breaking production.',
    overview:
      'Cloud and DevOps sit between code and a live product. You learn Linux, containers, cloud accounts, and a simple pipeline that tests and deploys. The course is for people who already write some code.',
    audience:
      'Developers and IT learners who want to host, monitor, and ship applications.',
    tools: ['Linux', 'Git', 'Docker', 'GitHub Actions', 'AWS', 'Nginx'],
    outcomes: [
      'Run a Linux server and deploy a web app to the cloud.',
      'Package an app with Docker and a repeatable start command.',
      'Set a CI pipeline that tests and deploys on push.',
    ],
    curriculum: weeks([
      ['Cloud map', 'Servers, regions, and what you pay for.'],
      ['Linux', 'Shell, files, users, and permissions.'],
      ['Networking', 'Ports, DNS, HTTP, and SSH.'],
      ['Git for ops', 'Branches, tags, and release notes.'],
      ['A first server', 'Deploy a static site and a small API.'],
      ['Nginx', 'Reverse proxy, HTTPS, and logs.'],
      ['Docker images', 'Dockerfile, build, and run.'],
      ['Compose', 'App plus database on one machine.'],
      ['AWS or Azure core', 'Compute, storage, and identity.'],
      ['Managed databases', 'Backups, access, and connection strings.'],
      ['CI basics', 'Run tests automatically on GitHub Actions.'],
      ['CD basics', 'Deploy after tests pass.'],
      ['Secrets', 'Environment values that never enter Git.'],
      ['Monitoring', 'Logs, uptime, and a simple alert.'],
      ['Security pass', 'Open ports, updates, and least privilege.'],
      ['Kubernetes intro', 'Pods, services, and when you need them.'],
      ['Capstone pipeline', 'Container, cloud host, and CI.'],
      ['Demo day', 'Show a push that reaches production.'],
    ]),
  },
  Cybersecurity: {
    price: 120000,
    summary:
      'Learn to protect systems, networks, and data. You practise defence, authorised testing, and clear reporting for a business.',
    overview:
      'Cybersecurity at Lip is practical and lawful. You study how attacks work, harden Linux and web apps, and write a report a business owner can use. All testing stays inside labs and written permission.',
    audience:
      'Learners with some computer skill who want a security analyst or junior defence path. An ethical mindset is required.',
    tools: ['Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'OWASP ZAP', 'VirtualBox'],
    outcomes: [
      'Explain common attacks and the controls that stop them.',
      'Harden a Linux host and review a web app against OWASP Top 10.',
      'Write an incident note and a short assessment report.',
    ],
    curriculum: weeks([
      ['Security foundations', 'CIA triad, risk, and why businesses get attacked.'],
      ['Threats', 'Phishing, malware, social engineering, and insider risk.'],
      ['Networking for security', 'TCP IP, DNS, ports, and packet capture.'],
      ['Linux hardening', 'Users, SSH keys, firewalls, and updates.'],
      ['Identity', 'Passwords, MFA, and access control.'],
      ['Cryptography basics', 'Hashing, encryption, and TLS.'],
      ['Web security', 'OWASP Top 10 with lab examples.'],
      ['Authorised testing', 'Scope, permission, and safe lab rules.'],
      ['Recon in the lab', 'Nmap and service notes on machines you own.'],
      ['Web testing tools', 'Burp Suite or ZAP on a training target.'],
      ['Logs and monitoring', 'What to collect and how to spot a spike.'],
      ['Incident response', 'Contain, record, recover, and brief a manager.'],
      ['NDPA awareness', 'Nigeria Data Protection Act duties for a small firm.'],
      ['Cloud security basics', 'Shared responsibility and public buckets.'],
      ['Wireless and endpoint', 'Wi Fi hygiene and device controls.'],
      ['Report writing', 'Findings, impact, and a fix the owner can do.'],
      ['Capstone assessment', 'Lab review under a written scope.'],
      ['Demo day', 'Present the report and the recommended fixes.'],
    ]),
  },
  'Blockchain & Web3': {
    price: 110000,
    summary:
      'Learn how blockchains work, write Solidity contracts, and build a small dApp. The focus is understanding, not hype.',
    overview:
      'This course explains wallets, transactions, smart contracts, and the risks around them. You deploy a contract to a test network and connect a simple frontend.',
    audience:
      'Learners with some coding experience who want a clear, practical view of Web3.',
    tools: ['Solidity', 'Remix', 'Hardhat', 'MetaMask', 'JavaScript', 'Git'],
    outcomes: [
      'Explain wallets, gas, and what a smart contract can and cannot do.',
      'Write, test, and deploy a Solidity contract to a test network.',
      'Connect a simple page that reads and writes contract data.',
    ],
    curriculum: weeks([
      ['Why blockchains exist', 'Ledgers, trust, and the limits of the model.'],
      ['Wallets and keys', 'Addresses, signatures, and seed phrase safety.'],
      ['Transactions', 'Gas, confirmation, and failed calls.'],
      ['Ethereum model', 'Accounts, contracts, and test networks.'],
      ['Solidity basics', 'Types, functions, and state.'],
      ['Contract design', 'Ownership, events, and access control.'],
      ['Remix practice', 'Deploy and call a first contract.'],
      ['Testing', 'Hardhat tests for the happy path and failures.'],
      ['Tokens', 'ERC 20 ideas and common mistakes.'],
      ['NFTs overview', 'What a token ID represents.'],
      ['Frontend connect', 'MetaMask and reading chain data.'],
      ['Write from the UI', 'Send a transaction and wait for confirmation.'],
      ['Security', 'Reentrancy, overflow history, and audit habits.'],
      ['Product sense', 'When a chain is the wrong tool.'],
      ['Capstone', 'A small dApp with tests and a README.'],
      ['Demo day', 'Show the contract, the UI, and the risks.'],
    ]),
  },
  'Digital Marketing': {
    price: 65000,
    summary:
      'Plan and run digital campaigns with SEO, content, social media, and paid ads. You measure results, not just posts.',
    overview:
      'Digital marketing is how a business gets found and chosen online. You set a goal, pick channels, write offers, and read the numbers after a campaign.',
    audience:
      'Beginners, business owners, and graduates who want marketing skills for a job or their own brand.',
    tools: ['Google Analytics', 'Meta Ads Manager', 'Google Ads', 'Canva', 'Mailchimp'],
    outcomes: [
      'Write a one page campaign plan with audience, offer, and budget.',
      'Publish SEO pages and social posts that match that plan.',
      'Read campaign results and say what to change next.',
    ],
    curriculum: weeks([
      ['Marketing foundations', 'Offer, audience, and a measurable goal.'],
      ['Customer research', 'Questions, objections, and message testing.'],
      ['Content', 'Posts, pages, and a simple calendar.'],
      ['SEO basics', 'Keywords, titles, and pages Google can read.'],
      ['Social media', 'Platform choice, creative, and community replies.'],
      ['Email', 'Lists, subject lines, and a welcome sequence.'],
      ['Paid ads intro', 'Meta and Google campaign structure.'],
      ['Landing pages', 'One offer, one action, and a clear form.'],
      ['Analytics', 'Traffic, conversion, and cost per result.'],
      ['Campaign project', 'Run or simulate a campaign and present the numbers.'],
    ]),
  },
  'Video Editing & Content Creation': {
    price: 50000,
    summary:
      'Shoot and edit video for YouTube, TikTok, and business pages. You learn story, pacing, captions, and export settings.',
    overview:
      'This short course is for people who want to make useful video, not just filters. You plan a clip, edit in CapCut or Premiere, add captions, and publish a small portfolio.',
    audience:
      'Beginners, creators, and business staff who need clean video for social platforms.',
    tools: ['CapCut', 'Adobe Premiere Pro', 'Canva', 'A smartphone camera'],
    outcomes: [
      'Plan a short video with a hook, body, and call to action.',
      'Edit picture, sound, and captions into a finished clip.',
      'Export the right size for YouTube, TikTok, and Instagram.',
    ],
    curriculum: weeks([
      ['Story and platform', 'What each platform rewards, and how to open a clip.'],
      ['Shooting', 'Light, sound, framing, and phone settings.'],
      ['CapCut edit', 'Cuts, pacing, text, and music levels.'],
      ['Premiere basics', 'Timeline, audio, and colour correction.'],
      ['Captions and branding', 'Readable text and a consistent end card.'],
      ['Thumbnails and titles', 'Packaging that earns the click.'],
      ['Content project', 'Produce three finished videos for one brand.'],
      ['Review and publish', 'Export, upload checklist, and portfolio page.'],
    ]),
  },
  'Motion Graphics & Animation': {
    price: 75000,
    summary:
      'Animate titles, logos, and short explainers in After Effects. You learn timing, easing, and export for social and web.',
    overview:
      'Motion graphics make a brand feel finished. You animate type, shapes, and logos, then deliver files a video editor or website can use.',
    audience:
      'Learners with some design sense who want animation skills. Prior graphic design helps.',
    tools: ['Adobe After Effects', 'Adobe Illustrator', 'Lottie', 'Premiere Pro'],
    outcomes: [
      'Animate a logo sting and a title sequence.',
      'Build a short explainer with type, icons, and sound.',
      'Export MP4 and Lottie files for web and social use.',
    ],
    curriculum: weeks([
      ['Motion principles', 'Timing, spacing, and anticipation.'],
      ['After Effects setup', 'Comps, layers, and keyframes.'],
      ['Easing', 'Make movement feel deliberate.'],
      ['Type animation', 'Kinetic titles that stay readable.'],
      ['Shape and icon motion', 'Simple explainers without clutter.'],
      ['Logo sting', 'A short brand animation.'],
      ['Sound', 'Hits, beds, and levels.'],
      ['Lottie', 'Lightweight animation for the web.'],
      ['Social cuts', 'Square, vertical, and landscape exports.'],
      ['Character basics', 'Simple puppet or frame animation.'],
      ['Project build', 'A 20 to 40 second branded piece.'],
      ['Demo and portfolio', 'Present the reel and source files.'],
    ]),
  },
  'Game Development': {
    price: 125000,
    summary:
      'Build 2D and 3D games with Unity or Godot. You learn scenes, input, physics, and a playable demo.',
    overview:
      'Game development combines code, art, and player feel. You start with a small 2D game, then add levels, UI, and a simple 3D scene. The finish is a playable build.',
    audience:
      'Learners with some coding experience who want to make games or interactive experiences.',
    tools: ['Unity', 'Godot', 'C#', 'GDScript', 'Blender', 'Git'],
    outcomes: [
      'Build a 2D game with movement, score, and a win state.',
      'Add menus, sound, and a second level.',
      'Export a playable build and write a short design note.',
    ],
    curriculum: weeks([
      ['Game loop', 'Input, update, draw, and player goals.'],
      ['Engine setup', 'Unity or Godot project structure.'],
      ['Sprites and scenes', 'Import art and place objects.'],
      ['Movement', 'Keyboard, touch, and camera follow.'],
      ['Physics', 'Collision, gravity, and triggers.'],
      ['Game rules', 'Score, lives, and restart.'],
      ['UI', 'Menus, HUD, and pause.'],
      ['Audio', 'Effects and music that do not fight the play.'],
      ['2D project', 'A complete small game.'],
      ['Level design', 'Difficulty, teaching, and pacing.'],
      ['3D intro', 'Scenes, lighting, and a simple controller.'],
      ['3D interaction', 'Pickups, doors, and a goal.'],
      ['Save and load', 'Keep progress between sessions.'],
      ['Polish', 'Juice, feedback, and bug passes.'],
      ['Performance', 'Frame rate on a modest laptop.'],
      ['Export', 'Desktop or web build.'],
      ['Playtest', 'Watch someone else play and take notes.'],
      ['Capstone plan', 'Scope a game you can finish.'],
      ['Capstone build', 'Core loop complete.'],
      ['Demo day', 'Play the build and explain the design.'],
    ]),
  },
  'Product Management': {
    price: 85000,
    summary:
      'Learn how product teams choose what to build. You write problem statements, roadmaps, and user stories without needing to code.',
    overview:
      'Product management is judgement, writing, and coordination. You practise discovery, prioritisation, and working with design and engineering. No coding is required.',
    audience:
      'Graduates, founders, and career switchers who want to own a product roadmap.',
    tools: ['Notion', 'Jira', 'Figma', 'Google Sheets', 'Miro'],
    outcomes: [
      'Write a problem statement, user story, and acceptance criteria.',
      'Prioritise a backlog with a clear reason for each choice.',
      'Present a roadmap and a simple launch plan.',
    ],
    curriculum: weeks([
      ['The product role', 'Outcomes, users, and the team around you.'],
      ['Discovery', 'Interviews, jobs to be done, and evidence.'],
      ['Problem framing', 'A sharp statement before any feature list.'],
      ['Personas and journeys', 'Who acts, and where they get stuck.'],
      ['Prioritisation', 'Impact, effort, and saying no.'],
      ['User stories', 'Stories, criteria, and edge cases.'],
      ['Roadmaps', 'Now, next, later, without fake dates.'],
      ['Working with design', 'Flows, prototypes, and feedback.'],
      ['Working with engineering', 'Scope, tradeoffs, and delivery.'],
      ['Metrics', 'Activation, retention, and a simple dashboard.'],
      ['Launch', 'Checklist, support notes, and a rollback plan.'],
      ['Capstone', 'A product brief and roadmap for a Lip style idea.'],
    ]),
  },
  'AI Prompt Engineering': {
    price: 40000,
    summary:
      'Write prompts that get reliable work from ChatGPT, Claude, and similar tools. You build reusable prompt systems for study and business.',
    overview:
      'Prompt engineering is a short, practical skill. You learn how models behave, how to brief them, and how to check the output. The course ends with a small toolkit you can reuse.',
    audience:
      'Beginners, students, and professionals who already use AI chat tools and want better results.',
    tools: ['ChatGPT', 'Claude', 'Google Gemini', 'Notion', 'Google Docs'],
    outcomes: [
      'Write prompts with role, context, constraints, and a clear output format.',
      'Build a reusable prompt pack for study, writing, or business tasks.',
      'Check AI output for errors, bias, and private data leaks.',
    ],
    curriculum: weeks([
      ['How these models work', 'Tokens, context, and why answers drift.'],
      ['Prompt structure', 'Goal, audience, constraints, and examples.'],
      ['Iteration', 'Critique the output and tighten the brief.'],
      ['Work tasks', 'Emails, summaries, lesson plans, and research notes.'],
      ['Business tasks', 'Offers, FAQs, and first draft pages.'],
      ['Safety', 'Private data, citations, and when not to trust the model.'],
    ]),
  },
  'No-Code / Low-Code Apps': {
    price: 70000,
    summary:
      'Build working apps and sites with Bubble, Webflow, and FlutterFlow. You ship a product without writing a full codebase.',
    overview:
      'No code tools let a founder or operator launch faster. You design the data, screens, and workflows, then publish a live app.',
    audience:
      'Beginners, founders, and operators who want to build without a long coding path.',
    tools: ['Bubble', 'Webflow', 'FlutterFlow', 'Airtable', 'Zapier'],
    outcomes: [
      'Model data and screens for a small business app.',
      'Publish a Webflow site or FlutterFlow app with a live URL.',
      'Connect a form or payment step and test the full flow.',
    ],
    curriculum: weeks([
      ['When no code fits', 'Scope, limits, and when to hire a developer.'],
      ['Data first', 'Tables, fields, and relationships in Airtable or Bubble.'],
      ['Webflow pages', 'Layout, CMS, and a marketing site.'],
      ['Bubble workflows', 'Buttons, conditions, and saved records.'],
      ['Auth and privacy', 'Accounts and who can see which data.'],
      ['FlutterFlow', 'A simple mobile layout and navigation.'],
      ['Integrations', 'Zapier or Make for email and sheets.'],
      ['Payments overview', 'A checkout step and a success page.'],
      ['Testing', 'Happy path, empty states, and phone checks.'],
      ['Launch', 'Domain, live URL, and a short handover note.'],
    ]),
  },
  'Software Testing / QA': {
    price: 80000,
    summary:
      'Test software by hand and with scripts. You write test cases, use Postman and Selenium, and report bugs a developer can fix.',
    overview:
      'QA protects users from broken releases. You learn test design, bug reports, API checks, and a first automation script.',
    audience:
      'Beginners and junior developers who want a testing career or stronger release habits.',
    tools: ['Chrome DevTools', 'Postman', 'Selenium', 'Jira', 'Git'],
    outcomes: [
      'Write test cases from a feature description.',
      'File a bug report with steps, expected result, and evidence.',
      'Automate a short UI or API check and run it again after a change.',
    ],
    curriculum: weeks([
      ['QA role', 'Quality, risk, and where testing sits in delivery.'],
      ['Test design', 'Cases, data, and expected results.'],
      ['Manual testing', 'Exploratory passes and checklists.'],
      ['Bug reports', 'Steps, screenshots, severity, and environment.'],
      ['Web testing', 'Forms, browsers, and mobile widths.'],
      ['API testing', 'Postman collections and status codes.'],
      ['SQL for testers', 'Check that the database matches the screen.'],
      ['Automation intro', 'When a script is worth writing.'],
      ['Selenium', 'A first UI script and a stable selector.'],
      ['CI awareness', 'Run checks when code changes.'],
      ['Regression', 'A pack you rerun before release.'],
      ['Capstone', 'Test a sample app and present the report.'],
    ]),
  },
  'SEO & Content Writing': {
    price: 55000,
    summary:
      'Write pages that rank and convert. You research keywords, draft useful articles, and fix on page SEO.',
    overview:
      'SEO and content writing help a business get found. You learn search intent, outlines, editing, and how to measure whether a page is working.',
    audience:
      'Beginners, writers, and marketers who want search traffic and paid writing skill.',
    tools: ['Google Search Console', 'Google Docs', 'Surfer or similar', 'WordPress'],
    outcomes: [
      'Research a keyword and write a page that matches the search intent.',
      'Edit for clarity, headings, and internal links.',
      'Publish a small content set and read Search Console results.',
    ],
    curriculum: weeks([
      ['Search intent', 'What the reader wants, and what Google shows.'],
      ['Keyword research', 'Topics, difficulty, and a simple content map.'],
      ['Outlines', 'Headings that answer the query in order.'],
      ['Drafting', 'Clear sentences, examples, and a useful close.'],
      ['On page SEO', 'Titles, meta descriptions, URLs, and alt text.'],
      ['Editing', 'Cut fluff and check facts.'],
      ['WordPress publish', 'A live page with clean structure.'],
      ['Internal links', 'Connect related pages without spam.'],
      ['Measurement', 'Impressions, clicks, and what to rewrite.'],
      ['Portfolio', 'Three published pieces and a short case note.'],
    ]),
  },
  'Virtual Assistant & Tech Admin': {
    price: 45000,
    summary:
      'Run remote admin work for clients. You practise inbox, calendar, docs, research, and simple tech support habits.',
    overview:
      'Virtual assistant work is organised remote support. You learn the tools clients already use, how to take a brief, and how to report work done.',
    audience:
      'Beginners who want remote admin work. Strong written English and reliability matter more than coding.',
    tools: ['Google Workspace', 'Microsoft 365', 'Slack', 'Trello', 'Zoom', 'Canva'],
    outcomes: [
      'Manage email, calendar, and files for a sample client week.',
      'Prepare meeting notes, research briefs, and simple reports.',
      'Use a task board and send a clear end of day update.',
    ],
    curriculum: weeks([
      ['The VA role', 'Scope, confidentiality, and professional replies.'],
      ['Inbox and calendar', 'Labels, scheduling, and time zones.'],
      ['Docs and sheets', 'Clean files a client can open and trust.'],
      ['Research', 'Find sources, summarise, and cite them.'],
      ['Meetings', 'Agendas, notes, and follow up tasks.'],
      ['Task boards', 'Trello or similar, with owners and dates.'],
      ['Client communication', 'Updates, questions, and boundaries.'],
      ['Portfolio week', 'Run a simulated client and present the handover pack.'],
    ]),
  },
  [AI_AUTOMATION_COURSE_NAME]: {
    price: 10000,
    priceNote: 'Early bird Grok Bot class fee. Regular fee is ₦50,000.',
    summary:
      'A 4 week AI Automation class. You build YouTube, email, trading, and client workflows with Grok Bot.',
    overview:
      'AI Automation is a short Lip class for people who want working automations, not theory. You set up Grok Bot, connect everyday tools, and leave with workflows that can save time or support income work.',
    audience:
      'Beginners who can use a phone or laptop and want practical AI automations for content, email, or client work.',
    tools: ['Grok Bot', 'YouTube', 'Email tools', 'Spreadsheets', 'Browser'],
    outcomes: [
      'Set up Grok Bot and run a first automation safely.',
      'Build a content or email workflow you can repeat.',
      'Document the steps so you can reuse or hand over the workflow.',
    ],
    curriculum: weeks([
      ['Class setup', 'Accounts, Grok Bot, and safe use of AI tools.'],
      ['Content workflow', 'A YouTube or social automation you can repeat.'],
      ['Email and client work', 'Inbox, follow up, and a simple business flow.'],
      ['Demo and handover', 'Show the workflow and the checklist that runs it.'],
    ]),
  },
}

function catalogEntry(base) {
  const extra = DETAILS[base.name]
  if (!extra) {
    throw new Error('Missing Lip course details for ' + base.name)
  }
  const slug = slugifyCourse(base.name)
  const weeksCount = Number(String(base.wks).replace(/[^0-9]/g, '')) || extra.curriculum.length
  return {
    slug,
    name: base.name,
    emoji: base.em,
    level: base.lvl,
    weeks: weeksCount,
    durationLabel: weeksCount + (weeksCount === 1 ? ' week' : ' weeks'),
    price: extra.price,
    priceNote: extra.priceNote || '',
    summary: extra.summary,
    overview: extra.overview,
    audience: extra.audience,
    tools: extra.tools,
    outcomes: extra.outcomes,
    curriculum: extra.curriculum,
    mode: COURSE_MODE,
    certificate: COURSE_CERTIFICATE,
    registrationFee: REGISTRATION_FEE_NAIRA,
    enrollTo:
      base.name === AI_AUTOMATION_COURSE_NAME
        ? AI_AUTOMATION_REGISTRATION_URL
        : { path: '/registration', query: { course: slug } },
    detailTo: '/courses/' + slug,
  }
}

export const COURSE_CATALOG = [
  ...COURSES.map(catalogEntry),
  catalogEntry(AI_AUTOMATION_COURSE),
]

export function getCourseBySlug(slug) {
  const want = String(slug || '').trim().toLowerCase()
  return COURSE_CATALOG.find((course) => course.slug === want) || null
}

export function findCourseByQuery(value) {
  const raw = String(value || '').trim()
  if (!raw) return null
  const slug = slugifyCourse(raw)
  return (
    COURSE_CATALOG.find((course) => course.slug === slug) ||
    COURSE_CATALOG.find((course) => course.name.toLowerCase() === raw.toLowerCase()) ||
    null
  )
}
