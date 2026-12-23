import { useEffect, useMemo, useState } from "react";
import { acrossRepos } from "../data/site";
import ExternalLink from "./ExternalLink";
import { buildContributionWeeks, monthLabelForWeek } from "../lib/contribWeeks";

const CONTRIB_API = `https://github-contributions-api.jogruber.de/v4/${acrossRepos.githubUsername}?y=last`;
const USER_API = `https://api.github.com/users/${acrossRepos.githubUsername}`;

export default function AcrossMyRepos() {
  const [contributions, setContributions] = useState([]);
  const [publicRepos, setPublicRepos] = useState(null);
  const [contributionsLastYear, setContributionsLastYear] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [contribRes, userRes] = await Promise.all([fetch(CONTRIB_API), fetch(USER_API)]);
        if (!contribRes.ok) throw new Error("contrib fetch failed");

        const data = await contribRes.json();

        let repos = null;
        if (userRes.ok) {
          const user = await userRes.json();
          repos = user.public_repos;
        }

        if (!cancelled) {
          setContributions(data.contributions ?? []);
          setContributionsLastYear(data.total?.lastYear ?? null);
          setPublicRepos(repos);
        }
      } catch {
        if (!cancelled) {
          setContributions([]);
          setContributionsLastYear(null);
          setPublicRepos(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    const id = window.setInterval(load, 60 * 60 * 1000);

    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  const weeks = useMemo(() => buildContributionWeeks(contributions), [contributions]);
  const monthLabels = useMemo(() => {
    const shown = new Set();
    return weeks.map((week, i) => monthLabelForWeek(week, i, weeks, shown));
  }, [weeks]);

  const statsLine =
    publicRepos != null && contributionsLastYear != null
      ? `${publicRepos} public repos · ${contributionsLastYear} contributions in the last year`
      : null;

  return (
    <section className="section" id="across-repos" aria-labelledby="across-heading">
      <h2 id="across-heading">{acrossRepos.heading}</h2>
      <p className="section-blurb">{acrossRepos.intro}</p>

      <div className="ship-log">
        <div className="ship-scroll">
          <div className="ship-inner">
            {loading && contributions.length === 0 ? (
              <p className="ship-loading">loading activity…</p>
            ) : (
              <>
                <div className="ship-months" aria-hidden="true">
                  {monthLabels.map((label, i) => (
                    <span key={`m-${i}`} className="ship-month">
                      {label}
                    </span>
                  ))}
                </div>
                <div
                  className="ship-grid"
                  role="img"
                  aria-label="github contribution activity for the last year"
                >
                  {weeks.map((week, wi) => (
                    <div key={`w-${wi}`} className="ship-week">
                      {week.map((day, di) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            className="ship-cell"
                            data-level={day.level}
                            title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                            aria-label={`${day.count} contributions on ${day.date}`}
                          />
                        ) : (
                          <span
                            key={`e-${wi}-${di}`}
                            className="ship-cell ship-cell-empty"
                            aria-hidden="true"
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <div className="ship-legend" aria-hidden="true">
          <span>less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className="ship-cell ship-cell-legend" data-level={level} />
          ))}
          <span>more</span>
        </div>
      </div>

      {statsLine ? <p className="ship-stats">{statsLine}</p> : null}

      <p className="ship-profile">
        <ExternalLink href={acrossRepos.profileUrl}>github.com/{acrossRepos.githubUsername}</ExternalLink>
      </p>
    </section>
  );
}