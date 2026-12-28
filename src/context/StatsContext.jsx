import { useState, useEffect } from "react";

import { StatsContext } from "./hooks";

const formatSubmissionCalendar = (submissionCalendar) => {
  const data = [];
  const today = new Date();

  // 1. Generate empty entries for the last 365 days
  for (let i = 365; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const dateString = `${yyyy}-${mm}-${dd}`;

    data.push({
      date: dateString,
      count: 0,
      level: 0,
    });
  }

  // 2. Map submission timestamp counts into the calendar array
  if (submissionCalendar) {
    Object.entries(submissionCalendar).forEach(([timestamp, count]) => {
      const date = new Date(parseInt(timestamp) * 1000);
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, "0");
      const dd = String(date.getDate()).padStart(2, "0");
      const dateString = `${yyyy}-${mm}-${dd}`;

      // Update matching date entry
      const dayEntry = data.find((d) => d.date === dateString);
      if (dayEntry) {
        dayEntry.count = count;
        if (count === 0) dayEntry.level = 0;
        else if (count <= 2) dayEntry.level = 1;
        else if (count <= 5) dayEntry.level = 2;
        else if (count <= 10) dayEntry.level = 3;
        else dayEntry.level = 4;
      }
    });
  }

  return data;
};

const formatGithubCalendar = (contributions) => {
  const data = [];
  const today = new Date();

  // 1. Generate empty entries for the last 365 days
  for (let i = 365; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const dateString = `${yyyy}-${mm}-${dd}`;

    data.push({
      date: dateString,
      count: 0,
      level: 0,
    });
  }

  // 2. Map contributions into the calendar array
  if (Array.isArray(contributions)) {
    contributions.forEach((c) => {
      // Find matching date entry
      const dayEntry = data.find((d) => d.date === c.date);
      if (dayEntry) {
        dayEntry.count = c.count;
        dayEntry.level = c.level;
      }
    });
  }

  return data;
};

export const StatsProvider = ({ children }) => {
  // --- GITHUB STATES ---
  const [githubStats, setGithubStats] = useState(null);
  const [githubCalendar, setGithubCalendar] = useState([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [githubError, setGithubError] = useState(null);
  const [leetcodeData, setLeetcodeData] = useState(null);
  const [leetcodeCalendar, setLeetcodeCalendar] = useState([]);
  const [leetcodeContest, setLeetcodeContest] = useState(null);
  const [leetcodeBadges, setLeetcodeBadges] = useState(null);
  const [leetcodeLoading, setLeetcodeLoading] = useState(true);
  const [leetcodeError, setLeetcodeError] = useState(null);

  // Fetch GitHub stats
  useEffect(() => {
    let active = true;

    const fetchGithubStats = async () => {
      try {
        setGithubLoading(true);
        setGithubError(null);

        const headers = { Accept: "application/vnd.github.v3+json" };

        const results = await Promise.allSettled([
          fetch("https://api.github.com/users/Abhi-Trivedi05", { headers }),
          fetch(
            "https://api.github.com/users/Abhi-Trivedi05/repos?per_page=100",
            { headers },
          ),
          fetch(
            "https://api.github.com/search/issues?q=author:Abhi-Trivedi05+type:pr",
            { headers },
          ),
          fetch("https://github-contributions-api.jogruber.de/v4/Abhi-Trivedi05"),
        ]);

        const profileRes = results[0].status === "fulfilled" ? results[0].value : null;
        const reposRes = results[1].status === "fulfilled" ? results[1].value : null;
        const prsRes = results[2].status === "fulfilled" ? results[2].value : null;
        const contribsRes = results[3].status === "fulfilled" ? results[3].value : null;

        const githubApiFailed = (!profileRes || !profileRes.ok) && (!reposRes || !reposRes.ok);
        if (githubApiFailed && (!contribsRes || !contribsRes.ok)) {
          throw new Error("GitHub API rate limit exceeded or network request failed.");
        }

        let profile = { public_repos: 0, followers: 0 };
        if (profileRes && profileRes.ok) {
          try {
            profile = await profileRes.json();
          } catch (e) {
            console.error("Error parsing profile:", e);
          }
        }

        let repos = [];
        if (reposRes && reposRes.ok) {
          try {
            repos = await reposRes.json();
          } catch (e) {
            console.error("Error parsing repos:", e);
          }
        }

        let prs = { total_count: 0 };
        if (prsRes && prsRes.ok) {
          try {
            prs = await prsRes.json();
          } catch (e) {
            console.error("Error parsing prs:", e);
          }
        }

        let totalStars = 0;
        const langCounts = {};
        let totalReposWithLang = 0;
        if (Array.isArray(repos) && repos.length > 0) {
          totalStars = 0;
          repos.forEach((repo) => {
            totalStars += repo.stargazers_count || 0;
            if (repo.language) {
              langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
              totalReposWithLang++;
            }
          });
        }

        const sortedLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .map(([name, count]) => ({
            name,
            count,
            percentage:
              totalReposWithLang > 0 ? (count / totalReposWithLang) * 100 : 0,
          }));

        const sortedRepos = Array.isArray(repos) 
          ? [...repos]
              .filter((r) => r.created_at)
              .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
          : [];

        const monthlyRepoCounts = {};
        sortedRepos.forEach((repo) => {
          const date = new Date(repo.created_at);
          const monthLabel = date.toLocaleDateString("en-US", {
            month: "short",
            year: "2-digit",
          });
          monthlyRepoCounts[monthLabel] = (monthlyRepoCounts[monthLabel] || 0) + 1;
        });

        const githubHistoryLabels = [];
        const githubHistoryData = [];
        let runningTotal = 0;

        if (sortedRepos.length > 0) {
          const startDate = new Date(sortedRepos[0].created_at);
          const endDate = new Date();
          
          let current = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
          while (current <= endDate) {
            const label = current.toLocaleDateString("en-US", {
              month: "short",
              year: "2-digit",
            });
            const countInMonth = monthlyRepoCounts[label] || 0;
            runningTotal += countInMonth;
            
            githubHistoryLabels.push(label);
            githubHistoryData.push(runningTotal);
            
            current.setMonth(current.getMonth() + 1);
          }
        }

        const cachedStr = localStorage.getItem("abhi_githubStats");
        const cachedStats = cachedStr ? JSON.parse(cachedStr) : null;

        let contributionsData = null;
        let contributions = cachedStats?.contributions || 0;
        let contributionsByYear = cachedStats?.contributionsByYear || {};
        if (contribsRes && contribsRes.ok) {
          try {
            contributionsData = await contribsRes.json();
            if (contributionsData?.total && typeof contributionsData.total === "object") {
              contributionsByYear = contributionsData.total;
              const total = Object.values(contributionsData.total).reduce((a, b) => a + b, 0);
              if (total > 0) contributions = total;
            }
          } catch (e) {
            console.error("Error parsing contributions:", e);
          }
        }

        const contribHistoryLabels = [];
        const contribHistoryData = [];

        if (contributionsData && Array.isArray(contributionsData.contributions)) {
          const sortedContribs = [...contributionsData.contributions].sort(
            (a, b) => new Date(a.date) - new Date(b.date)
          );

          const monthlyContribCounts = {};
          const monthOrder = [];
          const today = new Date();

          sortedContribs.forEach((c) => {
            const date = new Date(c.date);
            if (date > today) return;

            const monthLabel = date.toLocaleDateString("en-US", {
              month: "short",
              year: "2-digit",
            });

            if (monthlyContribCounts[monthLabel] === undefined) {
              monthlyContribCounts[monthLabel] = 0;
              monthOrder.push(monthLabel);
            }
            monthlyContribCounts[monthLabel] += c.count;
          });

          monthOrder.forEach((label) => {
            contribHistoryLabels.push(label);
            contribHistoryData.push(monthlyContribCounts[label]);
          });
        } else {
          if (cachedStats && Array.isArray(cachedStats.contribHistoryLabels) && cachedStats.contribHistoryLabels.length > 0) {
            contribHistoryLabels.push(...cachedStats.contribHistoryLabels);
            contribHistoryData.push(...cachedStats.contribHistoryData);

          }
        }

        const compiledStats = {
          publicRepos: (profileRes && profileRes.ok) ? profile.public_repos : (cachedStats?.publicRepos || 0),
          followers: (profileRes && profileRes.ok) ? profile.followers : (cachedStats?.followers || 0),
          totalStars: (reposRes && reposRes.ok) ? totalStars : (cachedStats?.totalStars || 0),
          prsCount: (prsRes && prsRes.ok) ? prs.total_count : (cachedStats?.prsCount || 0),
          languages: sortedLanguages.slice(0, 4),
          otherLanguagesCount: sortedLanguages.length > 0
            ? sortedLanguages.slice(4).reduce((sum, item) => sum + item.count, 0)
            : (cachedStats?.otherLanguagesCount !== undefined ? cachedStats.otherLanguagesCount : 0),
          totalLanguagesCount: (reposRes && reposRes.ok) ? totalReposWithLang : (cachedStats?.totalLanguagesCount || 0),
          contributions,
          contributionsByYear,
          repoHistoryLabels: githubHistoryLabels.length > 0 ? githubHistoryLabels : (cachedStats?.repoHistoryLabels || []),
          repoHistoryData: githubHistoryData.length > 0 ? githubHistoryData : (cachedStats?.repoHistoryData || []),
          contribHistoryLabels,
          contribHistoryData,
        };

        if (sortedLanguages.length > 4) {
          const otherCount = compiledStats.otherLanguagesCount;
          compiledStats.languages.push({
            name: "Other",
            count: otherCount,
            percentage:
              totalReposWithLang > 0
                ? (otherCount / totalReposWithLang) * 100
                : 0,
          });
        }

        if (active) {
          setGithubStats(compiledStats);
          if (contributionsData && Array.isArray(contributionsData.contributions)) {
            setGithubCalendar(formatGithubCalendar(contributionsData.contributions));
          }
          if (githubApiFailed) {
            setGithubError("GitHub API rate limit exceeded; showing cached repo stats with live contribution counts.");
          }
          try {
            localStorage.setItem("abhi_githubStats", JSON.stringify(compiledStats));
            if (contributionsData && Array.isArray(contributionsData.contributions)) {
              localStorage.setItem("abhi_githubCalendar", JSON.stringify(contributionsData.contributions));
            }
          } catch (e) {
            console.error("Error caching GitHub stats:", e);
          }
          setGithubLoading(false);
        }
      } catch (err) {
        if (active) {
          console.error("Github stats fetch error:", err);
          setGithubError(err.message);
          setGithubLoading(false);
        }
      }
    };

    fetchGithubStats();

    return () => {
      active = false;
    };
  }, []);

  // Fetch LeetCode stats
  useEffect(() => {
    let active = true;

    const fetchLeetcodeStats = async () => {
      try {
        setLeetcodeLoading(true);
        setLeetcodeError(null);

        const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        // Fetch full profile info (includes solved stats, calendar, reputation, etc.)
        const profileRes = await fetch("https://alfa-leetcode-api.onrender.com/4Z9uB0nG4c/profile");
        if (!profileRes.ok) throw new Error("Failed to fetch LeetCode profile data");
        const data = await profileRes.json();

        // Stagger requests to prevent burst rate-limiting (HTTP 429) from Render
        await delay(200);

        let contestData = null;
        try {
          const contestRes = await fetch(
            "https://alfa-leetcode-api.onrender.com/userContestRankingInfo/4Z9uB0nG4c"
          );
          if (contestRes.ok) {
            contestData = await contestRes.json();
          }
        } catch (e) {
          console.error("Contest rating fetch failed:", e);
        }

        await delay(200);

        let badgesData = null;
        try {
          const badgesRes = await fetch(
            "https://alfa-leetcode-api.onrender.com/4Z9uB0nG4c/badges"
          );
          if (badgesRes.ok) {
            badgesData = await badgesRes.json();
          }
        } catch (e) {
          console.error("Badges fetch failed:", e);
        }

        if (active) {
          if (data && data.submissionCalendar) {
            let submissionCalendar = data.submissionCalendar;
            if (typeof submissionCalendar === "string") {
              try {
                submissionCalendar = JSON.parse(submissionCalendar);
              } catch (e) {
                console.error("Error parsing submissionCalendar string:", e);
              }
            }
            const formattedCalendar = formatSubmissionCalendar(submissionCalendar);
            setLeetcodeCalendar(formattedCalendar);
          }

          // Ensure robust fallbacks for all fields if they are missing from the API response
          const mergedData = {
            totalSolved: data.totalSolved || 0,
            easySolved: data.easySolved || 0,
            mediumSolved: data.mediumSolved || 0,
            hardSolved: data.hardSolved || 0,
            totalQuestions: data.totalQuestions || 0,
            totalEasy: data.totalEasy || 0,
            totalMedium: data.totalMedium || 0,
            totalHard: data.totalHard || 0,
            ranking: data.ranking || 0,
            reputation: data.reputation || 0,
            contributionPoint: data.contributionPoint || data.contributionPoints || 0,
          };

          setLeetcodeData(mergedData);
          if (contestData) setLeetcodeContest(contestData);
          if (badgesData) setLeetcodeBadges(badgesData);

          // Cache successful response in localStorage for offline fallback
          try {
            localStorage.setItem("abhi_leetcodeData", JSON.stringify(mergedData));
            if (data && data.submissionCalendar) {
              const formattedCalendar = formatSubmissionCalendar(data.submissionCalendar);
              localStorage.setItem("abhi_leetcodeCalendar", JSON.stringify(formattedCalendar));
            }
            if (contestData) localStorage.setItem("abhi_leetcodeContest", JSON.stringify(contestData));
            if (badgesData) localStorage.setItem("abhi_leetcodeBadges", JSON.stringify(badgesData));
          } catch (e) {
            console.error("Error caching LeetCode stats:", e);
          }

          setLeetcodeLoading(false);
        }
      } catch (err) {
        if (active) {
          console.error("LeetCode stats fetch error:", err);
          setLeetcodeError(err.message);
          setLeetcodeLoading(false);
        }
      }
    };

    fetchLeetcodeStats();

    return () => {
      active = false;
    };
  }, []);

  return (
    <StatsContext.Provider
      value={{
        githubStats,
        githubCalendar,
        githubLoading,
        githubError,
        leetcodeData,
        leetcodeCalendar,
        leetcodeContest,
        leetcodeBadges,
        leetcodeLoading,
        leetcodeError,
      }}
    >
      {children}
    </StatsContext.Provider>
  );
};
