'use client';

import { Tabs } from '@base-ui/react/tabs';

import { type Course, courseMetrics } from '@/app/explore/partnerships/utmb/utmb.data';

import { utmbCourseGuideStyles as styles } from './utmb.recipe';

/** UTMB, CCC, OCC 코스 데이터와 선택 탭을 표시합니다. (Displays UTMB, CCC, and OCC course data in selectable tabs.) */
export function UtmbCourseGuide({ courses }: { courses: readonly [Course, ...Course[]] }) {
  return (
    <section aria-labelledby="utmb-course-heading" className={styles.section}>
      <div className={styles.content}>
        <h2 id="utmb-course-heading" className={styles.heading}>
          코스 안내
        </h2>
        <Tabs.Root defaultValue={courses[0].id}>
          <Tabs.List aria-labelledby="utmb-course-heading" className={styles.list}>
            {courses.map(({ id, label }) => (
              <Tabs.Tab key={id} value={id} className={styles.tab}>
                <span>{label}</span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {courses.map(({ id, metrics }) => (
            <Tabs.Panel key={id} value={id} className={styles.panel}>
              <dl className={styles.metrics}>
                {courseMetrics.map((name, index) => {
                  const [value, detail] = metrics[index];
                  const [, number, suffix] = value.match(/^([\d.,a-z%]+)(.*)$/i) ?? [];

                  return (
                    <div key={name} className={styles.metric}>
                      <dt className={styles.name}>{name}</dt>
                      <dd className={styles.valueAndDetail}>
                        <span className={styles.value}>
                          {number ? (
                            <>
                              <span className={styles.number}>{number}</span>
                              {suffix}
                            </>
                          ) : (
                            value
                          )}
                        </span>
                        <span className={styles.detail}>
                          {detail.split(/(\d+(?:[,.]\d+)*)/).map((part, partIndex) =>
                            partIndex % 2 === 1 ? (
                              <span key={partIndex} className={styles.detailNumber}>
                                {part}
                              </span>
                            ) : (
                              part
                            ),
                          )}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
