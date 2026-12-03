import{r as h,i as m,j as e,g as n,R as c,y as x,a}from"./index-BE8Bnltq.js";import{P as g}from"./PageHeader-CrzrL_So.js";import{B as p}from"./Button-BrWORpCg.js";import"./Scramble-2JQEj-jf.js";const i={name:"Asadbek Xodjayev",title:"Software Engineer · AI & Data Platforms",location:"Tashkent, Uzbekistan",summary:"Software engineer who builds production web applications and the data and AI plumbing behind them. At MetalInvest I build the platform that lets a company AI assistant answer from live CRM and inventory data, with read-only access enforced in code. Before that: React and TypeScript platforms for logistics and commerce, and two years teaching web development. Finishing a B.S. in Computer Science and a B.A. in Economics (May 2027)."},u=[{role:"Software Engineer, AI & Data Platform",org:"MetalInvest · Tashkent",period:"Oct 2026 – present",bullets:["Designed and built an internal data platform that lets the company's AI assistant read live sales and stock data from the CRM (Bitrix24) and the inventory and accounting system (MoySklad). Read-only access is enforced in code and proven by tests.","Backend in Python 3.14, FastAPI and PostgreSQL with strict typing, import-boundary checks, mocked-API tests and secret scanning in CI. It runs on one VM with Docker Compose.","Built the management dashboard in Next.js, React, Tailwind and TanStack Query, for desktop, tablet and phone in light and dark themes.","Turned company rules (what a deal stage, a loss reason or each of the three revenues means) into a reviewed knowledge base and Claude skills in Russian and Uzbek, so the AI answers from definitions instead of guesses.","Run the work in gated stages with written plans, 18 architecture decision records and a threat model; every milestone goes through security review and verification before it ships."],tech:["Python","FastAPI","PostgreSQL","Next.js","TypeScript","Docker","Bitrix24","MoySklad","Claude"]},{role:"IT Manager Assistant",org:"InterContinental Tashkent",period:"2026",bullets:["Supported staff and guests with IT issues and kept the hotel network and guest Wi-Fi running.","Worked with the property-management (PMS) and point-of-sale systems.","Set up and maintained computers, printers and other devices."],tech:["Networking","Wi-Fi","PMS","POS","Support"]},{role:"Software Engineer (contract)",org:"Business and logistics platforms",period:"2025 – 2026",bullets:["Built production React and TypeScript front-ends for a freight marketplace, a logistics platform, a smart-TV streaming app and a US trucking site.","Integrated REST APIs and designed the state layer with Zustand and Feature-Sliced Design.","Shipped multi-language interfaces (EN, RU, UZ) and a reusable component library.","Handled deployment on Vercel and worked directly with clients on scope and delivery."],tech:["React","Next.js","TypeScript","Zustand","REST","i18n","FSD"]},{role:"Web Development Instructor",org:"IT-Academy",period:"Mar 2023 – Aug 2025",bullets:["Taught web development from HTML and JavaScript to React to student groups.","Designed the curriculum and practical assignments.","Ran weekly code reviews and mentored students on their projects."],tech:["JavaScript","React","Git","Curriculum design"]}],f=[{label:"NVIDIA Megatron-LM · PR #5445",text:"Fixed infinite recursion in the abstract tokenizer's special-token-ID properties.",url:"https://github.com/NVIDIA/Megatron-LM/pull/5445"},{label:"NVIDIA SkillSpector",text:"Added detections for reflective exec through getattr() and for hidden instructions in Unicode Tag characters.",url:"https://github.com/NVIDIA/SkillSpector"}],s={school:"Webster University, Tashkent",degree:"B.S. Computer Science and B.A. Economics (dual degree)",period:"2023 – May 2027",note:"GPA 3.51 / 4.00, CS GPA 3.62 / 4.00"},y=[{k:"Languages",v:"TypeScript, JavaScript, Python, C++, C#"},{k:"Front-end",v:"React, Next.js, Zustand, TanStack Query, Tailwind, Framer Motion, Three.js"},{k:"Back-end & data",v:"FastAPI, PostgreSQL, REST, Node.js, Bitrix24 and MoySklad APIs"},{k:"AI",v:"Claude and OpenAI APIs, agent skills, PyTorch, scikit-learn"},{k:"Delivery",v:"Docker, GitHub Actions, Vercel, Playwright, pytest, Vitest"},{k:"Languages (spoken)",v:"Uzbek, Russian, English"}],j=x`
  @media print {
    @page { size: A4; margin: 14mm; }
    html, body { background: #fff !important; }
    body, body * { box-shadow: none !important; background: transparent !important; color: #111 !important; border-color: #999 !important; text-shadow: none !important; }
    body { background-image: none !important; }
    header, footer, canvas, button, [data-noprint] { display: none !important; }
    main, #root > * { padding: 0 !important; }
    a { color: inherit; text-decoration: none; }
    [data-cv] { gap: 12px !important; max-width: none !important; }
    [data-cv] p, [data-cv] li, [data-cv] dd, [data-cv] dt, [data-cv] small { font-size: 11.5px !important; line-height: 1.4 !important; }
    [data-cv] time, [data-cv] .tech { font-size: 10.5px !important; }
    [data-cv] h3 { font-size: 13.5px !important; }
    [data-cv] h2 { font-size: 13px !important; text-transform: uppercase; letter-spacing: 0.04em; }
    [data-cv] > div:first-child h2 { font-size: 22px !important; text-transform: none; letter-spacing: 0; }
    [data-cv] section { grid-template-columns: 105px minmax(0, 1fr) !important; gap: 12px !important; }
    [data-cv] ol { gap: 12px !important; }
    [data-cv] dl { grid-template-columns: 95px 1fr !important; gap: 4px 10px !important; }
    [data-cv] ul { gap: 3px !important; }
  }
`,v=a.article`
  display: grid;
  gap: ${({theme:t})=>t.space(8)};
  max-width: 880px;
`,k=a.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`,b=a.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
  font-family: ${({theme:t})=>t.fonts.ui};
  font-size: 15px;
  color: ${({theme:t})=>t.colors.textMuted};
  a { text-underline-offset: 3px; }
`,w=a.p`
  font-size: 19px;
  line-height: 1.65;
`,r=a.section`
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: ${({theme:t})=>t.space(6)};
  @media (max-width: 720px) { grid-template-columns: 1fr; gap: ${({theme:t})=>t.space(3)}; }
  break-inside: avoid-page;
`,o=a.h2`
  font-size: 22px;
  align-self: start;
`,S=a.ol`
  list-style: none;
  display: grid;
  gap: ${({theme:t})=>t.space(7)};
`,I=a.li`
  break-inside: avoid;
  .head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 16px; }
  h3 { font-size: 20px; }
  time { font-family: ${({theme:t})=>t.fonts.mono}; font-size: 13px; color: ${({theme:t})=>t.colors.textMuted}; padding-top: 5px; }
  .org { font-family: ${({theme:t})=>t.fonts.ui}; font-size: 15px; color: ${({theme:t})=>t.colors.textMuted}; margin: 2px 0 10px; }
  ul { padding-left: 20px; display: grid; gap: 6px; font-size: 17px; line-height: 1.55; }
  .tech { margin-top: 10px; font-family: ${({theme:t})=>t.fonts.mono}; font-size: 12.5px; color: ${({theme:t})=>t.colors.textMuted}; }
`,d=a.dl`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 8px 16px;
  font-size: 17px;
  dt { font-family: ${({theme:t})=>t.fonts.ui}; font-size: 15px; font-weight: 600; }
  dd { color: ${({theme:t})=>t.colors.text}; }
  dd small { display: block; color: ${({theme:t})=>t.colors.textMuted}; font-size: 15px; }
  @media (max-width: 560px) { grid-template-columns: 1fr; gap: 2px; dd { margin-bottom: 8px; } }
`,A=a.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,P=()=>(h.useEffect(()=>m("cv"),[]),e.jsxs(e.Fragment,{children:[e.jsx(j,{}),e.jsx(g,{title:"CV",lede:"Work experience, open-source contributions, education and skills."}),e.jsxs(v,{"data-cv":!0,children:[e.jsxs(k,{children:[e.jsxs("div",{children:[e.jsx("h2",{style:{fontSize:30},children:i.name}),e.jsx("p",{style:{fontSize:19},children:i.title})]}),e.jsxs(A,{"data-noprint":!0,children:[e.jsx(p,{type:"button",onClick:()=>window.print(),children:"Print / save as PDF"}),e.jsx(p,{as:"a",$ghost:!0,href:"/Asadbek_Xodjayev_Work_CV.pdf",download:!0,children:"Download PDF"})]})]}),e.jsxs(b,{"aria-label":"Contact",children:[e.jsx("li",{children:i.location}),e.jsx("li",{children:e.jsx("a",{href:`mailto:${n.academicEmail}`,children:n.academicEmail})}),e.jsx("li",{children:e.jsxs("a",{href:n.socials.github,children:["github.com/",n.handle]})}),e.jsx("li",{children:e.jsx("a",{href:n.socials.linkedin,children:"LinkedIn"})}),e.jsx("li",{children:e.jsx("a",{href:n.socials.telegram,children:"Telegram"})}),e.jsx("li",{children:e.jsx("a",{href:"https://xodjayev.uz",children:"xodjayev.uz"})})]}),e.jsx(w,{children:i.summary}),e.jsxs(r,{children:[e.jsx(o,{children:"Experience"}),e.jsx(S,{children:u.map(t=>e.jsxs(I,{children:[e.jsxs("div",{className:"head",children:[e.jsx("h3",{children:t.role}),e.jsx("time",{children:t.period})]}),e.jsx("p",{className:"org",children:t.org}),e.jsx("ul",{children:t.bullets.map(l=>e.jsx("li",{children:l},l))}),e.jsx("p",{className:"tech",children:t.tech.join(" · ")})]},t.role+t.org))})]}),e.jsxs(r,{children:[e.jsx(o,{children:"Open source"}),e.jsx(d,{children:f.map(t=>e.jsxs(c.Fragment,{children:[e.jsx("dt",{children:"Merged"}),e.jsxs("dd",{children:[e.jsx("a",{href:t.url,children:t.label}),e.jsx("small",{children:t.text})]})]},t.label))})]}),e.jsxs(r,{children:[e.jsx(o,{children:"Education"}),e.jsxs(d,{children:[e.jsx("dt",{children:s.period}),e.jsxs("dd",{children:[s.school,e.jsx("small",{children:s.degree}),e.jsx("small",{children:s.note})]})]})]}),e.jsxs(r,{children:[e.jsx(o,{children:"Skills"}),e.jsx(d,{children:y.map(t=>e.jsxs(c.Fragment,{children:[e.jsx("dt",{children:t.k}),e.jsx("dd",{children:t.v})]},t.k))})]})]})]}));P.displayName="CVPage";export{P as default};
