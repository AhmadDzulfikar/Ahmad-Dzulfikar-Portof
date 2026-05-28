import { achievements, type AchievementCategory } from "./achievements";

export type AchievementStat = {
  id: string;
  label: string;
  value: number;
  icon: "trophy" | "target" | "badge" | "bug" | "star";
  category?: AchievementCategory;
};

const countCategory = (category: AchievementCategory) =>
  achievements.filter((achievement) => achievement.category === category).length;

export const achievementStats: AchievementStat[] = [
  {
    id: "total",
    label: "Total Achievements",
    value: achievements.length,
    icon: "trophy",
  },
  {
    id: "competitions",
    label: "Competitions",
    value: countCategory("competition"),
    icon: "target",
    category: "competition",
  },
  {
    id: "certifications",
    label: "Certifications",
    value: countCategory("certification"),
    icon: "badge",
    category: "certification",
  },
  {
    id: "bug-bounty",
    label: "Bug Bounty",
    value: countCategory("bug-bounty"),
    icon: "bug",
    category: "bug-bounty",
  },
  {
    id: "awards-recognition",
    label: "Awards / Recognition",
    value: achievements.filter((achievement) => ["award", "recognition"].includes(achievement.category)).length,
    icon: "star",
  },
];
