import { motion } from "framer-motion";
import { skills, skillCategories } from "../data/skills";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

// Static imports for all skill icons
import { FaReact, FaHtml5, FaPython, FaChartBar, FaFileCsv, FaGitAlt, FaGithub, FaLayerGroup, FaServer, FaChartArea, FaTools } from "react-icons/fa";
import { SiJavascript, SiTypescript, SiTailwindcss, SiVite, SiFramer, SiChartdotjs, SiFastapi, SiSwagger, SiPydantic, SiPostgresql, SiSqlite, SiPandas, SiNumpy, SiVercel, SiDocker, SiLinux, SiCodesandbox } from "react-icons/si";

const iconComponents = {
  FaReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiFramer,
  SiChartdotjs,
  FaHtml5,
  FaPython,
  SiFastapi,
  SiSwagger,
  SiPydantic,
  SiPostgresql,
  SiSqlite,
  SiPandas,
  SiNumpy,
  FaChartBar,
  FaFileCsv,
  FaGitAlt,
  FaGithub,
  SiVercel,
  SiDocker,
  SiLinux,
  SiCodesandbox,
  FaLayerGroup,
  FaServer,
  FaChartArea,
  FaTools,
};

function SkillIcon({ iconName, className = "w-5 h-5" }) {
  const IconComponent = iconComponents[iconName];
  if (!IconComponent) return null;
  return <IconComponent className={className} aria-hidden="true" />;
}

function SkillTag({ skill, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <span className="tag group flex items-center gap-1.5">
        <SkillIcon iconName={skill.icon} className="w-4 h-4" />
        {skill.name}
      </span>
    </Reveal>
  );
}

function CategoryCard({ category, skills: categorySkills, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <div className="card p-6 h-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-accent-bg)] border border-[var(--color-accent-border)] flex items-center justify-center">
            <SkillIcon iconName={category.icon} className="w-5 h-5 text-[var(--color-accent)]" />
          </div>
          <h3 className="text-lg font-semibold text-[var(--color-text)]">{category.label}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {categorySkills.map((skill, i) => (
            <SkillTag key={skill.name} skill={skill} delay={index * 0.1 + i * 0.03} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function Skills() {
  const categorizedSkills = skillCategories.map((cat) => ({
    ...cat,
    skills: skills.filter((s) => s.category === cat.key),
  }));

  return (
    <section
      id="skills"
      className="section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <Reveal delay={0.1}>
          <SectionLabel>skills</SectionLabel>
        </Reveal>

        <Reveal delay={0.2}>
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-3"
          >
            Technical Skills
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="text-[var(--color-text-muted)] mb-10 max-w-2xl">
            Technologies I work with across the stack. Always learning, always
            shipping.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categorizedSkills.map((cat, i) => (
              <CategoryCard
                key={cat.key}
                category={cat}
                skills={cat.skills}
                index={i}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}