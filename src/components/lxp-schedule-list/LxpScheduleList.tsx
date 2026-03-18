import { useState } from 'react';
import styles from './LxpScheduleList.module.css';

interface Schedule {
  round: string;
  title: string;
  period: string;
  enrollPeriod: string;
  remaining: number;
  total: number;
  location: string;
  duration: string;
  instructor?: string;
  fee?: string;
}

interface LxpScheduleListProps {
  schedules?: Schedule[];
}

const defaultSchedules: Schedule[] = [
  {
    round: '1차수',
    title: '스마트제조를 위한 스마트공장 구축',
    period: '2026-01-01 ~ 2026-01-31',
    enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59',
    remaining: 7,
    total: 500,
    location: '온라인 비대면',
    duration: '2시간 33분',
  },
  {
    round: '2차수',
    title: '스마트제조를 위한 스마트공장 구축 및 추진실무 - MES 구축',
    period: '2026-02-01 ~ 2026-02-28',
    enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59',
    remaining: 7,
    total: 500,
    location: '온라인 비대면',
    duration: '2시간 33분',
    instructor: '현대리 사외강사',
    fee: '1인당 50,000원',
  },
  {
    round: '3차수',
    title: '스마트제조를 위한 스마트공장 구축 및 추진실무',
    period: '2026-03-01 ~ 2026-03-31',
    enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59',
    remaining: 7,
    total: 500,
    location: '온라인 비대면',
    duration: '2시간 33분',
  },
];

export function LxpScheduleList({ schedules = defaultSchedules }: LxpScheduleListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.list}>
      {schedules.map((s, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className={styles.card}>
            {/* 헤더: 기간|차수 + 과정명 + 신청버튼 */}
            <div className={styles.heading}>
              <div className={styles.headingInfo}>
                <div className={styles.dateRow}>
                  <span className={styles.dateText}>{s.period}</span>
                  <span className={styles.separator} />
                  <span className={styles.roundText}>{s.round}</span>
                </div>
                <div className={styles.title}>{s.title}</div>
              </div>
              <button className={styles.applyButton}>
                <span>신청하기</span>
              </button>
            </div>

            {/* 상세 정보 */}
            {isOpen && (
              <div className={styles.details}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>수강신청 기간</span>
                  <span className={styles.detailDivider} />
                  <span className={styles.detailValue}>{s.enrollPeriod}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>잔여석</span>
                  <span className={styles.detailDivider} />
                  <span className={styles.detailValue}>
                    {s.remaining} / {s.total} (잔여 {s.total - s.remaining > 0 ? s.remaining : s.remaining})
                  </span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>장소</span>
                  <span className={styles.detailDivider} />
                  <span className={styles.detailValueLink}>{s.location}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>학습시간</span>
                  <span className={styles.detailDivider} />
                  <span className={styles.detailValue}>{s.duration}</span>
                </div>
                {s.instructor && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>강사</span>
                    <span className={styles.detailDivider} />
                    <span className={styles.detailValue}>{s.instructor}</span>
                  </div>
                )}
                {s.fee && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>교육비</span>
                    <span className={styles.detailDivider} />
                    <span className={styles.detailValue}>{s.fee}</span>
                  </div>
                )}
              </div>
            )}

            {/* 펼치기/접기 */}
            <div className={styles.toggleArea}>
              <button
                className={styles.toggleButton}
                data-open={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span>{isOpen ? '접기' : '펼치기'}</span>
                <svg viewBox="0 0 16 16" fill="none">
                  <path d="M4 6l4 4 4-4" stroke="#545454" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
