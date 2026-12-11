export const profile = {
  name: "Ricardo Tortoledo",
  short: "RT",
  email: "tortoledoricardo@gmail.com",
  linkedin: "https://www.linkedin.com/in/ricardo-tortoledo-3547102ab/",
  github: "https://github.com/RicardoT1201",
};

export const marquee = [
  "Software Developer",
  "Freelance",
  "Java",
  "Python",
  "Kotlin",
  "SwiftUI",
  "MySQL",
  "Oracle",
  "HTML",
  "CSS",
];

export type SkillLevel = "solid" | "strong" | "learning";

export const skills = [
  {
    id: "html",
    name: "HTML",
    color: "#e34f26",
    level: "strong" as SkillLevel,
    tags: ["Semantic", "Forms", "A11y"],
  },
  {
    id: "css",
    name: "CSS",
    color: "#1572b6",
    level: "strong" as SkillLevel,
    tags: ["Layout", "Responsive", "UI"],
  },
  {
    id: "java",
    name: "Java",
    color: "#ed8b00",
    level: "solid" as SkillLevel,
    tags: ["OOP", "Backend", "Apps"],
  },
  {
    id: "python",
    name: "Python",
    color: "#3776ab",
    level: "solid" as SkillLevel,
    tags: ["Scripts", "Logic", "Automation"],
  },
  {
    id: "kotlin",
    name: "Kotlin",
    color: "#7f52ff",
    level: "learning" as SkillLevel,
    tags: ["JVM", "Mobile", "Modern"],
  },
  {
    id: "swiftui",
    name: "SwiftUI",
    color: "#f05138",
    level: "learning" as SkillLevel,
    tags: ["iOS", "UI", "Apple"],
  },
  {
    id: "mysql",
    name: "MySQL",
    color: "#4479a1",
    level: "solid" as SkillLevel,
    tags: ["SQL", "Schema", "Queries"],
  },
  {
    id: "oracle",
    name: "Oracle",
    color: "#f80000",
    level: "solid" as SkillLevel,
    tags: ["DB", "SQL", "Enterprise"],
  },
];
