import { ArrowUpRight, GitMerge } from "lucide-react";
import {
  communityContributions,
  contributionStats,
  featuredContributions,
  mergedContributions,
  organizationContributions,
  type Contribution,
} from "@/data/contributions";
import { Reveal } from "./motion";

const pad = (value: number) => String(value).padStart(2, "0");

function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${isoDate}T00:00:00Z`))
    .toUpperCase();
}

function ContributionRow({ item, showRepo = true }: { item: Contribution; showRepo?: boolean }) {
  return (
    <a
      className="oss-row"
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title} — ${item.repo} pull request #${item.number}, merged ${formatDate(item.mergedAt)}`}
    >
      <span className="oss-row-num">#{item.number}</span>
      <div className="oss-row-main">
        {showRepo && (
          <span className="oss-row-repo">
            <b>{item.org}</b>
            <i>/</i>
            {item.project}
          </span>
        )}
        <h4>{item.title}</h4>
        <p>{item.summary}</p>
        <ul className="oss-row-tags" aria-label="Topics">
          {item.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="oss-row-meta">
        <span className="oss-row-status"><GitMerge size={13} strokeWidth={1.8} aria-hidden="true" />MERGED</span>
        <time dateTime={item.mergedAt}>{formatDate(item.mergedAt)}</time>
        <span className="oss-row-diff" aria-label={`${item.additions} additions, ${item.deletions} deletions`}>
          <b>+{item.additions}</b><i>−{item.deletions}</i>
        </span>
      </div>
      <ArrowUpRight className="oss-row-arrow" size={22} strokeWidth={1.6} aria-hidden="true" />
    </a>
  );
}

export function OpenSourceLedger() {
  return (
    <section className="oss-ledger" aria-labelledby="contributions-title">
      <Reveal className="oss-head">
        <div>
          <span className="field-label">OPEN SOURCE / MERGED PULL REQUESTS</span>
          <h2 id="contributions-title">CONTRIBUTIONS<span className="heading-count"> / {pad(contributionStats.merged)}</span></h2>
        </div>
        <p>Focused fixes and features merged upstream into the tools I build with — from HoloViz Panel to independent Python projects. Every entry opens the merged pull request on GitHub.</p>
      </Reveal>

      <Reveal className="oss-stats" delay={0.05}>
        <div><strong>{pad(contributionStats.merged)}</strong><span>MERGED PRs</span></div>
        <div><strong>{pad(contributionStats.repositories)}</strong><span>REPOSITORIES</span></div>
        <div><strong>{pad(contributionStats.organizations)}</strong><span>ORGANIZATIONS</span></div>
        <div><strong>{contributionStats.additions.toLocaleString("en-US")}</strong><span>LINES ADDED</span></div>
      </Reveal>

      <Reveal className="oss-feature">
        <div className="oss-feature-head">
          <span className="field-label">01 / FEATURED ORGANIZATION</span>
          <div className="oss-feature-title">
            <h3>HOLOVIZ</h3>
            <div className="oss-feature-meta">
              <span className="oss-feature-project">PANEL</span>
              <p>Data exploration &amp; web apps in Python.</p>
              <div className="oss-feature-numbers">
                <span><b>{pad(featuredContributions.length)}</b> MERGED PRs</span>
                <span><b>5,844</b> GITHUB STARS</span>
              </div>
              <a href="https://github.com/holoviz/panel" target="_blank" rel="noopener noreferrer">holoviz/panel <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <p className="oss-feature-desc">Panel is HoloViz&rsquo;s open-source framework for building data exploration apps in Python. Five pull requests landed in Tabulator filtering, generator loading states, DatetimeRangePicker validation and DataFrame pane alignment.</p>
        </div>
        <div className="oss-rows oss-rows-feature">
          {featuredContributions.map(item => <ContributionRow key={item.url} item={item} showRepo={false} />)}
        </div>
      </Reveal>

      <Reveal className="oss-group">
        <div className="oss-group-head">
          <div>
            <span className="field-label">02 / ORGANIZATIONS</span>
            <h3>MERGED UPSTREAM</h3>
          </div>
          <span className="oss-group-count">{pad(organizationContributions.length)} MERGED PRs</span>
        </div>
        <div className="oss-rows">
          {organizationContributions.map(item => <ContributionRow key={item.url} item={item} />)}
        </div>
      </Reveal>

      <Reveal className="oss-group">
        <div className="oss-group-head">
          <div>
            <span className="field-label">03 / INDEPENDENT &amp; COMMUNITY</span>
            <h3>MAINTAINER PROJECTS</h3>
          </div>
          <span className="oss-group-count">{pad(communityContributions.length)} MERGED PRs</span>
        </div>
        <div className="oss-rows">
          {communityContributions.map(item => <ContributionRow key={item.url} item={item} />)}
        </div>
      </Reveal>

      <Reveal className="oss-foot">
        <p>Merged contributions only — open pull requests and work in personal repositories are not counted. {mergedContributions.length} pull requests across {contributionStats.repositories} repositories, verified from GitHub in December 2026.</p>
        <a href="https://github.com/khushalx" target="_blank" rel="noopener noreferrer">ALL ACTIVITY ON GITHUB <ArrowUpRight size={18} aria-hidden="true" /></a>
      </Reveal>
    </section>
  );
}
