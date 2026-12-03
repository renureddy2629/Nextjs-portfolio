import { DataCard, SectionShell } from "@/components/section-shell";

const groups = [["Automation", "Selenium WebDriver · Appium · Cucumber · BDD/TDD · TestNG · JUnit"], ["Services", "REST Assured · Postman · SoapUI · ReadyAPI · Groovy · REST · SOAP · GraphQL"], ["Cloud & mobile", "AWS · Azure · Sauce Labs · iOS · Android · macOS · Cross-browser testing"], ["CI/CD", "Jenkins · TeamCity · Maven · GitHub · Selenium Grid"], ["Languages", "Java · Python · C# · SQL · JavaScript · Node.js · HTML5"], ["Observability", "Datadog · Log analysis · Dashboards · Alerting · Performance monitoring"]];

export default function SkillsPage() {
  return <SectionShell eyebrow="Skills / The toolkit" title="Systems that keep moving." intro="The tools I use to turn a requirement into a repeatable check, a passing build, and a release the team can trust.">
    <div className="grid gap-4 md:grid-cols-2">{groups.map(([name, items]) => <DataCard key={name} label={name}><p className="text-lg leading-relaxed">{items}</p></DataCard>)}</div>
  </SectionShell>;
}
