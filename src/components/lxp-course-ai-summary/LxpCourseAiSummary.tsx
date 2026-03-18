interface LxpCourseAiSummaryProps {
  title?: string;
  summary?: string;
  keywords?: string[];
}

export function LxpCourseAiSummary({
  title = 'AI 핵심내용',
  summary = '이 과정은 스마트 제조 환경에서의 스마트공장 구축 및 추진 실무에 대해 다루며, MES 시스템 구축과 데이터 기반 의사결정 역량을 키울 수 있습니다.',
  keywords = ['스마트제조 개론', '공장 자동화', 'MES 시스템 구축', '데이터 분석 실무', '품질관리 혁신', 'IoT 활용', '생산성 향상 전략', '디지털 트랜스포메이션'],
}: LxpCourseAiSummaryProps) {
  return (
    <div className="rounded-[10px] bg-[#FAFAFA] px-8 py-6" style={{ gap: 16 }}>
      <div className="flex flex-col gap-4">
        {/* AI Label */}
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L10 5.5L15 6.5L11.5 10L12.5 15L8 12.5L3.5 15L4.5 10L1 6.5L6 5.5L8 1Z" fill="url(#ai-gradient)" />
              <defs>
                <linearGradient id="ai-gradient" x1="8" y1="1" x2="8" y2="15" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#BE1EE6" />
                  <stop offset="1" stopColor="#0056FF" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="text-lg font-bold text-[#8333E6]">{title}</span>
        </div>

        {/* Summary text */}
        <p className="text-[15px] leading-[22px] text-[#111]">{summary}</p>
      </div>

      {/* Keyword chips */}
      {keywords.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {keywords.map((keyword, i) => (
            <button
              key={i}
              className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1 text-xs text-[#545454] hover:border-[#8333E6] hover:text-[#8333E6]"
            >
              {keyword}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
