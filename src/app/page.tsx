import type { ReactNode } from "react";
import { CheckoutBoard, PlatformBoard } from "@/components/boards";
import { Menu } from "@/components/menu";

const roles = [
  {
    title: "Senior QA Engineer",
    org: "Gen Digital Inc, Tempe, AZ",
    dates: "Apr 2025 – Present",
    points: [
      "Sole QA engineer for end-to-end testing across Android, iOS, and macOS — the only tester covering all three platforms for Gen Digital's consumer product portfolio.",
      "Lead mobile testing for iOS and Android, covering functional, regression, and device-compatibility testing on real devices and cloud device farms.",
      "Own macOS desktop application testing, validating installation, upgrade, uninstallation, and subscription flows across supported macOS versions.",
      "Drive UI regression for checkout and e-store flows across Norton, Avast, Avira, and AVG.",
      "Validate end-to-end purchase journeys — cart, payment, subscription activation, auto-renewal, and refunds — across web and in-app e-store experiences.",
      "Use Datadog for log analysis, dashboards, and alerting to triage failures in staging and production and speed root-cause identification.",
      "Lead test execution and defect lifecycle management across Scrum teams, driving resolution with internal and external stakeholders.",
      "Architect automated test suites for scalable, high-availability applications using Selenium, JUnit, and TestNG with Page Factory and data-driven patterns.",
      "Automate SOAP, REST, and GraphQL validation with SoapUI, ReadyAPI, Postman, and REST Assured, using Groovy for advanced assertions.",
      "Design test plans, scenarios, and deliverables in Agile teams to keep functional coverage complete.",
      "Integrate automation with CI/CD (Jenkins, TeamCity, Maven, GitHub) for build verification and deployment gates.",
      "Execute cross-platform testing on Windows, macOS, iOS, and Android in real-device and cloud environments (AWS, Azure, Sauce Labs, Selenium Grid).",
      "Run load and performance testing with JMeter and LoadRunner, then work with DevOps to remove bottlenecks.",
      "Validate backend data with SQL on Oracle and PostgreSQL to confirm integrity and reporting accuracy.",
    ],
  },
  {
    title: "Software Development Engineer in Test",
    org: "Principal Healthcare, Des Moines, IA",
    dates: "Jan 2023 – Mar 2025",
    points: [
      "Test automation lead for Guidewire Policy Center and Datahub, building frameworks from scratch for Commercial Lines Transformation.",
      "Built BDD frameworks with Cucumber, Gherkin, and Java so scenarios stayed readable for business stakeholders.",
      "Designed data-driven and keyword-driven frameworks with Selenium WebDriver, TestNG, and Maven, cutting regression execution time by 60%.",
      "Maintained Selenium Grid for parallel cross-browser testing (Chrome, Firefox, Safari) across desktop, tablet, and mobile.",
      "Set up Jenkins CI/CD, including master/slave configuration, Commit through Smoke job orchestration, and GitHub webhook integration.",
      "Managed AWS test infrastructure, including EC2 deployment and Elastic Load Balancer configuration.",
      "Worked with business analysts and developers in Agile ceremonies to clarify requirements, define test strategy, and validate acceptance criteria.",
    ],
  },
  {
    title: "QA / Selenium Automation Tester",
    org: "Cognizant, India",
    dates: "Sep 2020 – Jul 2022",
    points: [
      "Turned business requirements into test plans, strategies, and automated cases in HP ALM and Selenium.",
      "Built iOS and Android automation frameworks with Appium, Cucumber, and JavaScript to expand mobile coverage.",
      "Applied BDD/TDD with Cucumber and Gherkin, writing step definitions that were easier to maintain and share.",
      "Automated REST, SOAP, and XML API tests with REST Assured, SoapUI, and Postman across financial system integrations.",
      "Ran distributed automation through Selenium Grid and Jenkins as part of the continuous integration pipeline.",
      "Executed functional, system, integration, and regression testing for web-based reporting applications.",
    ],
  },
  {
    title: "QA Engineer – SDET",
    org: "Omega Healthcare, India",
    dates: "Jun 2019 – Aug 2020",
    points: [
      "Designed a hybrid automation framework with Selenium WebDriver, TestNG, and Maven, increasing test coverage by 40%.",
      "Built API suites for REST services and XML/SOAP validation with SoapUI and Postman.",
      "Checked report accuracy and data consistency with SQL on SQL Server and Oracle.",
      "Ran cross-browser testing on Safari, Firefox, IE, and Chrome using HTML IDs and XPath in Selenium WebDriver.",
      "Tracked defects in JIRA and supported product launches with end-to-end testing.",
    ],
  },
];

const skillGroups = [
  {
    name: "Test automation",
    items: ["Selenium WebDriver", "Appium", "UFT/QTP", "Cucumber", "BDD/TDD", "PageFactory", "TestNG", "JUnit"],
  },
  {
    name: "Performance",
    items: ["JMeter", "LoadRunner", "AWS Load Balancer", "Stress and load testing", "Bottleneck analysis"],
  },
  {
    name: "Cloud and mobile",
    items: ["AWS (EC2, ELB)", "Azure", "Sauce Labs", "iOS", "Android", "macOS", "Cross-browser testing"],
  },
  {
    name: "Languages",
    items: ["Java", "Python", "C#", "C++", "SQL", "VB.NET", "ASP.NET", "JavaScript", "Node.js", "HTML5"],
  },
  {
    name: "Tools",
    items: ["JIRA", "HP ALM/Quality Center", "Eclipse", "Firebug", "FirePath"],
  },
  {
    name: "API testing",
    items: ["REST Assured", "Postman", "SoapUI", "ReadyAPI", "Groovy", "REST", "SOAP", "GraphQL"],
  },
  {
    name: "CI/CD",
    items: ["Jenkins", "TeamCity", "Hudson", "Maven", "ANT", "Git", "GitHub", "Git hooks", "Selenium Grid"],
  },
  {
    name: "Observability",
    items: ["Datadog", "Log analysis", "Dashboards", "Alerting", "Performance monitoring"],
  },
  {
    name: "Databases",
    items: ["Oracle", "PostgreSQL", "SQL Server", "DB2", "MongoDB"],
  },
  {
    name: "Platforms",
    items: ["Windows", "macOS", "Linux/Unix", "Android", "iOS"],
  },
];

const signals = [
  { where: "Staging", kind: "Logs", note: "Read a failed run back to the service that broke." },
  { where: "Staging", kind: "Dashboards", note: "Watch checkout and e-store health before a build moves." },
  { where: "Production", kind: "Alerts", note: "Catch a regression after release, not in the next sprint." },
  { where: "Production", kind: "Monitoring", note: "Tie a customer-facing failure to a cause the team can fix." },
];

const pipeline = ["Commit", "Component", "Assembly", "Deploy", "Smoke"];

function Card({
  id,
  eyebrow,
  title,
  meta,
  children,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  meta: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article id={id} className={`scroll-mt-24 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-3 transition-colors hover:border-[var(--signal)]/50 ${className}`}>
      <div className="rounded-[22px] border border-[var(--line)] bg-[var(--paper)] p-4 md:p-5">
        {children}
      </div>
      <div className="px-3 pb-3 pt-5 md:px-4">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--muted)]">{eyebrow}</p>
        <h3 className="mt-2 font-serif text-4xl tracking-tight">{title}</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">{meta}</p>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--panel)] focus:px-3 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-4 md:px-8">
          <a href="#work" className="flex items-center gap-3" aria-label="Renuka Reddy Pasam, home">
            <span className="signal-dot h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
            <span className="font-serif text-xl tracking-tight md:text-2xl">Renuka Reddy Pasam<span className="text-[var(--signal)]">.</span></span>
          </a>
          <Menu />
        </div>
      </header>

      <main id="work" className="mx-auto max-w-[1120px] px-5 pb-24 md:px-8">
        <section className="relative grid gap-12 overflow-hidden pb-16 pt-16 md:grid-cols-[1.25fr_0.75fr] md:items-end md:pb-24 md:pt-28">
          <div className="hero-orbit pointer-events-none absolute -right-28 -top-16 h-[420px] w-[420px] rounded-full opacity-70" />
          <div className="relative">
            <p className="flex items-center gap-3 text-sm tracking-[0.18em] uppercase text-[var(--signal)] md:text-base"><span className="h-px w-10 bg-[var(--signal)]" />Senior QA Engineer / SDET</p>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl leading-[1.02] tracking-[-0.02em] md:text-5xl">
             I build the quality systems<br /><span className="text-[var(--signal)]">that make releases safer.</span>
          </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
              I turn product risk into a release plan the whole team can trust — connecting customer journeys, automation, observability, and the data behind every decision. My work sits where engineering quality meets business impact: finding the signal, designing the system, and helping teams ship with confidence.
            </p>
            <p className="hidden">
             I am a Senior QA Engineer with 6+ years of experience designing test strategy, building automation frameworks, and improving release confidence for enterprise products. I lead end-to-end quality across mobile, desktop, web, APIs, and CI/CD at Gen Digital — covering Android, iOS, and macOS, plus observability, checkout, and e-store journeys for Norton, Avast, Avira, and AVG.
           </p>
           <p className="hidden">
            Senior QA engineer with 6+ years building automation, CI, and the checks around enterprise releases.
            At Gen Digital I am the only tester covering Android, iOS, and macOS — including checkout and e-store
            for Norton, Avast, Avira, and AVG.
          </p>
          <p className="mt-8 text-xs tracking-[0.18em] uppercase text-[var(--muted)]">
            Norton · Avast · Avira · AVG
           </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#ownership" className="rounded-full bg-[var(--signal)] px-5 py-3 text-sm font-medium text-[var(--signal-ink)] transition-transform hover:-translate-y-0.5">Explore the system <span aria-hidden="true">↘</span></a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-full border border-[var(--line)] px-5 py-3 text-sm transition-colors hover:border-[var(--signal)] hover:text-[var(--signal)]">Open résumé</a>
          </div>
          <div className="mt-14 grid max-w-3xl grid-cols-2 border-y border-[var(--line)] py-5 sm:grid-cols-4">
            {[['06+', 'years shipping'], ['03', 'platforms owned'], ['04', 'product lines'], ['01', 'release signal']].map(([value, label]) => (
              <div key={label} className="border-r border-[var(--line)] px-3 first:pl-0 last:border-0">
                <p className="font-serif text-3xl text-[var(--signal)]">{value}</p>
                <p className="mt-1 text-[10px] tracking-[0.12em] uppercase text-[var(--muted)]">{label}</p>
              </div>
            ))}
          </div>
          </div>
           <aside className="relative rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-5 md:mb-2 md:p-6">
             <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
               <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--muted)]">Quality operating system</p>
               <span className="h-2 w-2 rounded-full bg-[var(--signal)]" />
             </div>
             <div className="mt-5 space-y-4">
               {[["01", "Discover", "Risk, requirements, acceptance criteria"], ["02", "Automate", "UI, API, mobile, data, performance"], ["03", "Observe", "Logs, dashboards, alerts, production signals"], ["04", "Release", "CI gates and customer-ready confidence"]].map(([number, title, body]) => (
                 <div key={number} className="grid grid-cols-[32px_1fr] gap-3">
                   <span className="font-serif text-lg text-[var(--signal)]">{number}</span>
                   <div><p className="text-sm font-medium">{title}</p><p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{body}</p></div>
                 </div>
               ))}
             </div>
           </aside>
        </section>

        <section id="ownership" aria-label="Home overview" className="grid scroll-mt-24 gap-4 pb-12 md:grid-cols-3">
          {[
            ["Current scope", "Gen Digital · Android · iOS · macOS · web checkout"],
            ["Core toolkit", "Selenium · Appium · Java · API testing · SQL · Jenkins"],
            ["Hiring signal", "A QA leader who connects product risk to reliable releases."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-5">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--signal)]">{title}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{body}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 border-t border-[var(--line)] py-12 md:grid-cols-[0.8fr_1.2fr] md:py-16">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--signal)]">Why teams hire me</p>
            <h2 className="mt-3 max-w-sm font-serif text-3xl leading-tight md:text-4xl">Quality is a product decision, not a final checkbox.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["I translate risk into a test strategy teams can execute.", "I build frameworks that stay maintainable after launch.", "I use production signals to shorten the path from failure to fix.", "I communicate clearly with product, engineering, and stakeholders."].map((item, index) => (
              <div key={item} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
                <span className="font-serif text-lg text-[var(--signal)]">0{index + 1}</span>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {false && <>
        <section aria-label="Selected work" className="space-y-4">
          <p className="px-1 text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Gen Digital · 2025 – present</p>

          <Card
            id="ownership"
            eyebrow="Consumer product portfolio"
            title="Three platforms, one QA"
            meta="Gen Digital · Senior QA Engineer · Apr 2025 – Present"
          >
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--muted)]">Surfaces I cover</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    ["Android", "Mobile"],
                    ["iOS", "Mobile"],
                    ["macOS", "Desktop"],
                  ].map(([name, kind]) => (
                    <div key={name} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] px-3 py-4">
                      <p className="font-serif text-2xl">{name}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{kind}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Norton", "Avast", "Avira", "AVG"].map((brand) => (
                    <span key={brand} className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1 text-sm">
                      {brand}
                              </span>
                    ))}
                          </div>
              </div>
              <div className="grid grid-cols-2 gap-2 content-start">
                {[
                  ["6+", "Years"],
                  ["3", "Platforms"],
                  ["4", "Product lines"],
                  ["1", "QA on all three"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
                    <p className="font-serif text-4xl">{value}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">{label}</p>
                    </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card
              id="checkout"
              eyebrow="UI regression"
              title="Checkout and e-store"
              meta="Web and in-app · Norton, Avast, Avira, AVG"
            >
              <CheckoutBoard />
            </Card>
            <Card
              id="devices"
              eyebrow="Mobile and desktop"
              title="Where the build actually runs"
              meta="Real devices, cloud farms, supported macOS versions"
            >
              <PlatformBoard />
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card
              id="observability"
              eyebrow="Release confidence"
              title="Datadog, after the failure"
              meta="Logs, dashboards, and alerts in staging and production"
            >
              <ul className="space-y-2">
                {signals.map((signal) => (
                  <li key={`${signal.where}-${signal.kind}`} className="grid grid-cols-[92px_1fr] gap-3 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-3">
                    <div>
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--muted)]">{signal.where}</p>
                      <p className="font-serif text-xl">{signal.kind}</p>
                    </div>
                    <p className="self-center text-sm leading-relaxed text-[var(--muted)]">{signal.note}</p>
                  </li>
                ))}
                  </ul>
            </Card>
            <Card
              id="automation"
              eyebrow="Suites that gate the build"
              title="Automation in the pipeline"
              meta="Selenium, services, Jenkins, TeamCity, Maven, GitHub"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--muted)]">UI suites</p>
                  <p className="mt-2 font-serif text-2xl leading-tight">Selenium, JUnit, TestNG</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">Page Factory and data-driven patterns for high-availability apps.</p>
                    </div>
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--muted)]">Services</p>
                  <p className="mt-2 font-serif text-2xl leading-tight">SOAP, REST, GraphQL</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">SoapUI, ReadyAPI, Postman, REST Assured, Groovy assertions.</p>
                    </div>
                  </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Jenkins", "TeamCity", "Maven", "GitHub", "Sauce Labs", "Selenium Grid"].map((tool) => (
                  <span key={tool} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm">
                    {tool}
                  </span>
                ))}
                    </div>
            </Card>
                    </div>
        </section>

        <section aria-label="Earlier work" className="mt-16 space-y-4">
          <p className="px-1 text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Earlier · 2019 – 2025</p>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card
              id="principal"
              eyebrow="Frameworks from scratch"
              title="Principal"
              meta="SDET · Jan 2023 – Mar 2025"
            >
              <p className="font-serif text-5xl leading-none">60%</p>
              <p className="mt-2 text-sm text-[var(--muted)]">Less time in regression after data-driven and keyword-driven Selenium suites.</p>
              <ol className="mt-5 space-y-2">
                {pipeline.map((job, index) => (
                  <li key={job} className="flex items-center gap-3 text-sm">
                    <span className="w-5 font-serif text-[var(--muted)]">{index + 1}</span>
                    <span className="h-px flex-1 bg-[var(--line)]" />
                    <span>{job}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs text-[var(--muted)]">Jenkins jobs for Guidewire Policy Center and Datahub. Grid on Chrome, Firefox, and Safari.</p>
            </Card>
            <Card
              id="cognizant"
              eyebrow="Mobile and services"
              title="Cognizant"
              meta="QA / Selenium · Sep 2020 – Jul 2022"
            >
              <div className="grid grid-cols-2 gap-2">
                {["iOS", "Android"].map((platform) => (
                  <div key={platform} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
                    <p className="font-serif text-3xl">{platform}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">Appium · Cucumber · JavaScript</p>
                  </div>
                ))}
                    </div>
              <ul className="mt-4 space-y-2 text-sm">
                {["REST", "SOAP", "XML"].map((kind) => (
                  <li key={kind} className="flex justify-between border-b border-[var(--line)] py-2">
                    <span>{kind}</span>
                    <span className="text-[var(--muted)]">API coverage</span>
                  </li>
                ))}
                  </ul>
            </Card>
            <Card
              id="omega"
              eyebrow="Hybrid framework"
              title="Omega"
              meta="QA Engineer – SDET · Jun 2019 – Aug 2020"
            >
              <p className="font-serif text-5xl leading-none">+40%</p>
              <p className="mt-2 text-sm text-[var(--muted)]">Test coverage after a Selenium, TestNG, and Maven hybrid framework.</p>
              <div className="mt-5 space-y-2 text-sm">
                {["SQL Server and Oracle checks", "Safari, Firefox, IE, Chrome", "Defects tracked in JIRA"].map((item) => (
                  <p key={item} className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2">
                    {item}
                  </p>
                ))}
              </div>
            </Card>
          </div>
        </section>

        </>}

        {false && <>
        <section id="experience" className="scroll-mt-24 pt-24">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Experience</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl tracking-tight md:text-5xl">The work, in full.</h2>
          <div className="mt-10">
            {roles.map((role) => (
              <article key={role.title} className="grid gap-6 border-t border-[var(--line)] py-10 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="font-serif text-3xl tracking-tight">{role.title}</h3>
                  <p className="mt-2 text-sm">{role.org}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{role.dates}</p>
                      </div>
                <ul className="md:col-span-8 space-y-3 text-[15px] leading-relaxed text-[var(--muted)]">
                  {role.points.map((point) => (
                    <li key={point} className="border-b border-[var(--line)] pb-3 last:border-0">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
                      </div>
        </section>

        <section id="skills" className="scroll-mt-24 pt-16">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Skills</p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">The toolkit.</h2>
          <div className="mt-8 overflow-hidden rounded-[28px] border border-[var(--line)]">
            {skillGroups.map((group) => (
              <div key={group.name} className="grid gap-2 border-b border-[var(--line)] bg-[var(--card)] px-5 py-4 last:border-0 md:grid-cols-[200px_1fr] md:px-6">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--muted)]">{group.name}</p>
                <p className="text-sm leading-relaxed">{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-24">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Principles</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl tracking-tight md:text-5xl">How I hold a release.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            {[
              ["One owner across platforms", "Android, iOS, and macOS stay on the same standard when the same person has to sign off all three.", "#devices"],
              ["Checkout is the product", "Cart, payment, activation, renewal, and refunds are the path customers actually feel.", "#checkout"],
              ["Signals before opinions", "Datadog logs, dashboards, and alerts turn a red build into a cause.", "#observability"],
              ["Frameworks before one-off scripts", "Page Factory, data-driven tests, and BDD keep the suite usable after the sprint that wrote it.", "#automation"],
              ["The pipeline is the gate", "Jenkins, TeamCity, Maven, and GitHub make verification part of the build.", "#principal"],
              ["The UI is not the data", "SQL on Oracle, PostgreSQL, SQL Server, and the rest is how a passing screen still gets proven.", "#experience"],
            ].map(([title, body, href]) => (
              <a key={title} href={href} className="bg-[var(--card)] p-6 transition-colors hover:bg-[var(--panel)]">
                <h3 className="font-serif text-2xl tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{body}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="education" className="scroll-mt-24 pt-24">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Education</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-6">
              <h2 className="font-serif text-3xl tracking-tight">Master of Science</h2>
              <p className="mt-2">Computer Science</p>
              <p className="mt-1 text-sm text-[var(--muted)]">Northern Illinois University, DeKalb, IL</p>
            </article>
            <article className="rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-6">
              <h2 className="font-serif text-3xl tracking-tight">Bachelor of Technology</h2>
              <p className="mt-2">Computer Science</p>
              <p className="mt-1 text-sm text-[var(--muted)]">Vignan University, India</p>
            </article>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pt-24">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted)]">Contact</p>
          <h2 className="mt-4 font-serif text-5xl tracking-tight md:text-6xl">Let&apos;s work together.</h2>
          <a href="mailto:pasamrenuka986@gmail.com" className="mt-6 inline-block font-serif text-2xl underline decoration-[var(--line)] underline-offset-4 md:text-3xl">
            pasamrenuka986@gmail.com
          </a>
          <p className="mt-4 text-sm text-[var(--muted)]">Tempe, AZ 85283 · <a href="tel:+17793022692">(779) 302-2692</a></p>
          <p className="mt-6">
            <a href="https://www.linkedin.com/in/renukapasam/" target="_blank" rel="noopener noreferrer" className="text-sm underline decoration-[var(--line)] underline-offset-4">
              linkedin.com/in/renukapasam
            </a>
          </p>
        </section>
        </>}
        </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-8 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Renuka Reddy Pasam</p>
             <div className="md:mr-auto md:pl-8">
             <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--signal)]">Let&apos;s get connected</p>
             <a href="https://www.linkedin.com/in/renukapasam/" target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm font-medium text-[var(--ink)] hover:text-[var(--signal)]">LinkedIn ↗</a>
             <a href="mailto:pasamrenuka986@gmail.com" className="mt-1 block text-sm hover:text-[var(--signal)]">pasamrenuka986@gmail.com</a>
           </div>
           <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Footer">
            <a href="/work">Work</a>
            <a href="/experience">Experience</a>
            <a href="/skills">Skills</a>
            <a href="/education">Education</a>
            <a href="/contact">Contact</a>
          </nav>
      </div>
      </footer>
    </div>
  );
}
