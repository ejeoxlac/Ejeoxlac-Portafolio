'use client'

import { SKILLS, TECH_STACK_GROUPS } from '@/lib/portfolio'
import { useI18n } from '@/lib/i18n'
import styles from '@/styles/portfolio.module.css'
import Section from './Section'
import SkillBar from './SkillBar'

export default function Skills() {
  const { t } = useI18n()

  return (
    <Section id="skills">
      <div className="container">
        <p className={styles.sectionLabel}>{t.skills.label}</p>
        <h2 className={styles.sectionTitle}>{t.skills.title}</h2>

        <div className={styles.skillsGrid}>
          {SKILLS.map((skill, index) => (
            <SkillBar
              key={skill.id}
              name={t.skills.names[skill.id] ?? skill.id}
              level={t.skills.levels[skill.level]}
              pct={skill.pct}
              index={index}
            />
          ))}
        </div>

        <div className={styles.techCategories}>
          {TECH_STACK_GROUPS.map((group) => (
            <div key={group.id} className={styles.techCategory}>
              <p className={styles.techCategoryLabel}>{t.skills.groups[group.id]}</p>
              <div className={styles.techCategoryTags}>
                {group.items.map((tech) => (
                  <span key={tech.name} className={styles.techCategoryTag}>
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
