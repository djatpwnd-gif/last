import React, { useState, useEffect } from 'react';

/**
 * [최종 완성본 - CSS 애니메이션 버전]
 * 원본은 framer-motion을 사용했으나, 이 배포 환경에서는 지원되지 않아
 * 모든 모션을 순수 CSS 키프레임/트랜지션으로 재구현했습니다.
 * 1. 타이포그래피: Lora (Headings), Inter (Body), 자간 -2.46px
 * 2. 애니메이션: Fade-Rise, Planet Floating, Parallax Stars(마우스 추적), Shimmer Liquid Glass
 */

const PLANET_CONTENTS = [
  {
    id: 1, name: '소개', title: '플랫폼 소개',
    img: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46dadc?w=400',
    desc: '아펠리온은 LLM 기반 마인드맵 학습·연구 통합 플랫폼입니다. 학습 경로와 연구 경로가 지금까지 서로 분리되어 있었다는 문제의식에서 출발해, 학습자와 연구자가 하나의 지식 그래프 안에서 공존하는 구조를 만들었습니다. 같은 개념 노드를 학습자는 배움의 대상으로, 연구자는 논문·프로젝트로 채워가는 방식입니다.',
  },
  {
    id: 2, name: '학습자', title: '아이디어 발상 동기 — 학습자',
    img: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400',
    desc: '높은 대학 진학률 대비 낮은 대학원 진학률 현상에서 시작했습니다. 근본 원인은 휴학·병역 등으로 생긴 학습 공백을 개인 맞춤으로 메워줄 시스템의 부재였습니다. 기존 학습 자료는 학기 진도에 맞춘 정적인 커리큘럼일 뿐, 개인의 현재 수준에서 목표까지를 안내해주지 않았습니다.',
  },
  {
    id: 3, name: '연구자', title: '아이디어 발상 동기 — 연구자',
    img: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=400',
    desc: '국내 연구자 네트워크는 오프라인 학회·협회 활동에 머물러 있고, 온라인 채널은 검색용일 뿐 상호작용 용도가 아닙니다. ResearchGate 같은 해외 사례도 국내에는 자리잡지 못했고, 있다 해도 기존 연구자끼리의 네트워크에 그쳐 신진 인재의 진입 장벽이 남아 있습니다.',
  },
  {
    id: 4, name: '기능', title: '핵심 기능',
    img: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400', hasRing: true,
    desc: '학습자를 위한 AI 강의, LLM 채팅 기반 시각적 학습 내비게이션, 개념 연관 논문·프로젝트 정보를 제공합니다. 연구자를 위해서는 최신 논문·프로젝트 공고 시각화 및 프로필 기능을 제공하여 마인드맵 형태로 개념 간 연결을 시각화하고 완료율(%)로 진도를 관리할 수 있습니다.',
  },
  {
    id: 5, name: '차별성', title: '차별성',
    img: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400', isSun: true,
    desc: '범용 LLM은 개인의 학습 이력을 기억하지 못하지만, 아펠리온은 개인의 구체적인 정보를 저장하고 지속적으로 업데이트합니다. 단순 검색을 넘어 체계적인 가이드와 내비게이션, 온라인 상호작용 및 협업 커뮤니티까지 하나의 플랫폼 안에 모두 담았습니다.',
  },
];

const LIQUID_GLASS_STYLE = `
  relative overflow-hidden
  bg-white/[0.05] backdrop-blur-[25px]
  border border-white/10
  shadow-[inset_0_1px_2px_rgba(255,255,255,0.1),0_20px_50px_rgba(0,0,0,0.5)]
  before:absolute before:inset-0 before:p-[1px] before:bg-gradient-to-b before:from-white/25 before:to-transparent before:-z-10
  after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/[0.03] after:to-transparent after:pointer-events-none
`;

export default function AphelionFinal() {
  const [activePlanet, setActivePlanet] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // 패럴랙스 배경 효과용 (마우스 위치 추적)
  useEffect(() => {
    const moveBackground = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener('mousemove', moveBackground);
    return () => window.removeEventListener('mousemove', moveBackground);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#020204] text-white overflow-hidden relative font-['Inter'] selection:bg-blue-500/40">
      {/* 폰트 및 애니메이션 주입 (framer-motion 대체 CSS 포함) */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500&family=Inter:wght@300;400;600&display=swap');
        .font-lora { font-family: 'Lora', serif; }
        .letter-tight { letter-spacing: -2.46px; }

        @keyframes shimmer { 0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); } 100% { transform: translateX(100%) translateY(100%) rotate(45deg); } }
        .shimmer::after { content: ''; position: absolute; top: 0; left: 0; width: 200%; height: 200%; background: linear-gradient(45deg, transparent, rgba(255,255,255,0.05), transparent); animation: shimmer 8s infinite; }

        .orbit-rotate { animation: orbitRotate 30s linear infinite; }
        @keyframes orbitRotate { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }

        /* 로고 진입 */
        @keyframes logoIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        .logo-in { opacity: 0; animation: logoIn 0.8s ease forwards; }

        /* Fade-Rise: 히어로 타이틀 */
        @keyframes fadeRise {
          from { opacity: 0; transform: translateY(24px); filter: blur(4px); }
          to   { opacity: 1; transform: translateY(0);     filter: blur(0px); }
        }
        .fade-rise { opacity: 0; animation: fadeRise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        /* 행성 진입 */
        @keyframes planetIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
        .planet-in { opacity: 0; animation: planetIn 0.5s ease forwards; }

        /* 행성 부유 애니메이션 (개별 duration은 inline style로) */
        @keyframes floatPlanet { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .planet-float { animation: floatPlanet 4s ease-in-out infinite; transition: transform 0.4s ease; }
        .planet-float:hover { transform: scale(1.2); z-index: 30; }

        @keyframes ringPulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        .ring-pulse { animation: ringPulse 2s ease-in-out infinite; }

        /* 카드 등장 */
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(40px) scale(0.95); filter: blur(20px); }
          to   { opacity: 1; transform: translateY(0) scale(1);       filter: blur(0px); }
        }
        .card-in { animation: cardIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        @keyframes titleIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        .title-in { opacity: 0; animation: titleIn 0.5s ease forwards; }

        @keyframes lineGrow { from { width: 0; } to { width: 100%; } }
        .line-grow { width: 0; animation: lineGrow 1s ease forwards; animation-delay: 0.4s; }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .fade-in { opacity: 0; animation: fadeIn 0.6s ease forwards; }
      `}} />

      {/* 배경 장식 (별무대 + 패럴랙스 광원, 마우스 움직임에 따라 이동) */}
      <div
        className="fixed inset-0 z-0 opacity-40 pointer-events-none transition-transform duration-100 ease-out"
        style={{
          backgroundImage: `radial-gradient(circle, #fff 0.5px, transparent 1px)`,
          backgroundSize: '80px 80px',
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
        }}
      />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_80%_40%,_#1a1a3a_0%,_transparent_60%)] opacity-50" />

      {/* [1] 왼쪽 상단 로고 */}
      <nav className="relative z-50 p-8 md:p-12">
        <div className="relative inline-block logo-in">
          <span className="font-lora text-3xl md:text-4xl font-medium tracking-tighter px-4 relative z-10">Aphelion</span>
          <div className="absolute top-1/2 left-1/2 w-[150%] h-[75%] border border-white/30 rounded-[50%] orbit-rotate -z-10" />
          <div className="absolute top-0 right-1 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_12px_#fff]" />
        </div>
      </nav>

      <main className="relative z-10 max-w-[1400px] mx-auto px-6 flex flex-col justify-center min-h-[85vh]">
        {/* [2] 히어로 섹션 */}
        <div className="w-full mb-12 md:mb-16">
          <div className="fade-rise" style={{ animationDelay: '0.1s' }}>
            <p className="font-lora text-sm md:text-lg text-white/40 mb-6 tracking-[0.4em] uppercase">
              A higher orbit for your study system
            </p>
            <h1 className="font-lora leading-[1.1] letter-tight text-[clamp(2.1rem,6vw,5.5rem)] font-medium">
              <span className="text-[#9CA3AF]">&lt;오펠리온&gt;</span><br />
              그대의 궤도를 더 높게<br />모셔드리겠습니다
            </h1>
          </div>
        </div>

        {/* [3] 행성 시스템 */}
        <section className="w-full relative py-12 md:py-20">
          <div className="flex items-center justify-between gap-2 md:gap-4 lg:gap-12">
            {PLANET_CONTENTS.map((planet, idx) => (
              <div
                key={planet.id}
                className="flex-1 flex flex-col items-center group relative planet-in"
                style={{ animationDelay: `${0.6 + idx * 0.1}s` }}
              >
                <button
                  onClick={() => setActivePlanet(planet)}
                  className={`
                    relative cursor-pointer planet-float
                    w-12 h-12 sm:w-20 sm:h-20 md:w-32 md:h-32 lg:w-40 lg:h-40
                    ${planet.isSun ? 'shadow-[0_0_80px_#f59e0b]' : 'shadow-2xl'}
                    ${activePlanet?.id === planet.id ? 'ring-2 ring-white/50 ring-offset-8 ring-offset-black' : ''}
                  `}
                  style={{ animationDuration: `${4 + idx}s` }}
                  aria-label={`${planet.name} 자세히 보기`}
                >
                  <img src={planet.img} alt={planet.name} className="w-full h-full object-cover rounded-full mix-blend-lighten" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-white/20 rounded-full" />

                  {/* 토성 고리 재현 */}
                  {planet.hasRing && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[25%] border-[3px] border-white/20 rounded-[50%] rotate-[25deg] pointer-events-none" />
                  )}

                  {/* 선택 시 발산 효과 */}
                  {activePlanet?.id === planet.id && (
                    <div className="absolute -inset-4 md:-inset-8 border border-white/20 rounded-full ring-pulse" />
                  )}
                </button>
                <span className="mt-6 text-[10px] md:text-xs font-light tracking-[0.4em] text-white/30 uppercase group-hover:text-white transition-colors">
                  {planet.name}
                </span>
              </div>
            ))}
          </div>
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 -z-10" />
        </section>

        {/* [4] 설명 카드 (Shimmer Liquid Glass) */}
        <section className="w-full max-w-5xl mx-auto h-[450px] flex items-start justify-center pt-8">
          {activePlanet ? (
            <div
              key={activePlanet.id}
              className={`w-full p-10 md:p-16 rounded-[40px] md:rounded-[56px] shimmer card-in ${LIQUID_GLASS_STYLE}`}
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="font-lora text-3xl md:text-5xl font-medium tracking-tight title-in">
                  {activePlanet.title}
                </h2>
                <button
                  onClick={() => setActivePlanet(null)}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white/50 hover:text-white"
                  aria-label="닫기"
                >
                  ✕
                </button>
              </div>
              <p className="text-white/70 leading-[1.8] text-lg md:text-2xl font-light break-keep">
                {activePlanet.desc}
              </p>
              <div className="h-[1px] bg-gradient-to-r from-white/30 to-transparent mt-12 line-grow" />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 mt-16 fade-in">
              <div className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent" />
              <p className="text-white/20 text-xs md:text-sm tracking-[0.6em] uppercase">Orbit Exploration</p>
            </div>
          )}
        </section>
      </main>

      {/* 우측 하단 장식 별 */}
      <div className="fixed bottom-12 right-12 flex flex-col gap-6 opacity-30 pointer-events-none">
        <div className="w-4 h-4 bg-white rotate-45 shadow-[0_0_15px_#fff]" />
        <div className="w-3 h-3 bg-white rotate-45 translate-x-8 shadow-[0_0_10px_#fff]" />
      </div>
    </div>
  );
}
