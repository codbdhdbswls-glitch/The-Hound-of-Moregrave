import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const pages = [
  {
    id: 1,
    content: (
      <div className="space-y-8">
        <p className="text-sm text-white/30 italic mb-12 tracking-widest">
          (미세한 주파수 흔들림) <br/>
          <span className="tracking-[0.3em]">치직... 칙...</span>
        </p>
        <p>
          청취자 여러분, 밤이 깊었습니다. 창밖으로는 폭풍이 몰아치고 있군요. 이런 밤이면 공기 중에는 항상 젖은 돌 냄새와, 오래된 향, 그리고... 타다 만 무언가의 잔향이 섞여 맴돌곤 하죠.
        </p>
        <p>
          오늘 들려드릴 이야기는, 어느 안개 짙은 습지 위에 세워진 고딕 저택에 관한 것입니다. 모어그레이브 저택. 아주 아름답고 질서 정연한 곳입니다. 걱정 마세요. 여기선 안전합니다. 문은 단단히 잠겼고, 아무도 들어오지 못하니까요.
        </p>
        <p className="text-white/40 mt-6">
          ...아무도 나가지도 못하지만.
        </p>
      </div>
    )
  },
  {
    id: 2,
    content: (
      <div className="space-y-8">
        <p>
          당신은 초대받았습니다. 그래, 너. 이 방송을 듣고 있는 어린 양.
        </p>
        <p>
          붉은 십자가 초커를 한 그녀, 벨이 당신을 불렀죠. 백발 끝에 옅은 핑크빛이 감도는 그녀가 나른하게 웃으며 당신을 맞이했을 겁니다. 눈은 전혀 웃지 않은 채로.
        </p>
        <p>
          저택의 복도는 길게 뻗은 횡선처럼 끝이 흐릿하고, 붉은 색조의 카펫은 마치 온기 없는 제단으로 향하는 길 같습니다. 당신은 이 공간이 주는 압도적인 고요에 숨을 죽이겠죠. 이 정적은 단순한 고요가 아닙니다. 무언가 당신의 숨소리를 듣고 있는 상태에 가깝죠.
        </p>
      </div>
    )
  },
  {
    id: 3,
    content: (
      <div className="space-y-8">
        <p>
          모어그레이브 가문에는 오래된 소문이 하나 있습니다. 폭풍이 치는 밤마다 가문의 죄를 묻는 '저주'가 깨어난다는 이야기.
        </p>
        <p>
          이곳을 방문했던 수많은 '당신들'의 이름이 묘비에서 마모되어 지워진 이유이기도 하죠. 심장마비, 공포로 인한 급사, 원인 불명의 실종... 그들은 모두 이 저택의 완벽한 질서 속에서 증발해 버렸습니다.
        </p>
        <p>
          당신은 그 저주의 실체를 풀기 위해 이곳에 섰습니다. 하지만 조심하십시오. 진실에 다가갈수록, 보이지 않는 그림자가 당신의 발목을 옥죄어 올 테니까요.
        </p>
      </div>
    )
  },
  {
    id: 4,
    content: (
      <div className="space-y-8">
        <p className="font-semibold text-red-900/80 dark:text-red-500/80 tracking-wide">
          "도망가고 싶어?"
        </p>
        <p>
          벨의 부드러운 손가락이 당신의 턱을 쥐고 시선을 고정시킵니다. 그녀의 접촉은 부드럽지만, 정확히 맥을 짚어오는 감각. 입안에는 이미 깨문 열쇠처럼 금속성 잔향이 퍼져나갑니다.
        </p>
        <p>
          그녀의 등 뒤에는 단정한 메이드복을 입은 노아가, 닿지 않아도 숨통을 조이는 압력으로 당신을 내려다보고 있겠죠. <span className="italic text-white/50">"꿈 깨. 네가 그 저주를 풀 수 있을 것 같아?"</span> 노아의 비릿한 조소가 귓가를 스칩니다.
        </p>
        <p>
          그리고 저 멀리서, 피 묻은 앞치마를 한 레아가 차갑고 정돈된 손으로 흔적을 지우며 중얼거릴 겁니다. <span className="italic text-white/50">"아가씨의 흥미를 잃는 순간, 당신은 끝입니다."</span>
        </p>
      </div>
    )
  },
  {
    id: 5,
    content: (
      <div className="space-y-8">
        <p className="text-sm text-white/30 italic mb-12 tracking-widest">
          (멀리서 겹쳐 울리는 짐승의 하울링. 심장 박동과 박자가 일치한다.)
        </p>
        <p>
          들리십니까? 의식의 신호가 울렸습니다. 안개 속을 배회하는 검은 그림자가 마침내 저택의 문을 두드리는 소리.
        </p>
        <p>
          선택은 당신의 몫입니다. 자유롭게 고르십시오. 하지만 잊지 마세요. 거짓된 안도는 달콤하게 시작해 텁텁하게 남을 뿐이라는 걸.
        </p>
        <p className="font-semibold text-red-900/80 dark:text-red-500/80 mt-8 tracking-wide">
          "선택해."
        </p>
        <p>
          벨이 낮게 웃으며 당신에게 속삭입니다. 체온이 이동하듯, 그녀의 서늘한 숨결이 닿습니다.
        </p>
        <p className="mt-12 text-white/40">
          자, 다음 회차의 이야기는 어떻게 쓰일까요. 당신은 가문의 핏빛 저주를 풀어낼 관찰자가 될 것인가, 아니면 이름 없는 묘비 아래 묻힐 또 하나의 기록이 될 것인가.
        </p>
      </div>
    )
  }
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [showIntro, setShowIntro] = useState(false);
  const [showBadEnding, setShowBadEnding] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);

  const nextPage = () => {
    if (currentPage < pages.length - 1) setCurrentPage(p => p + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 bg-[#050505] selection:bg-red-900/30 selection:text-white">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="cover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md aspect-[2/3] bg-[#0a0a0a] border border-white/10 rounded-r-2xl rounded-l-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-pointer group overflow-hidden flex flex-col items-center justify-center"
            onClick={() => setIsOpen(true)}
          >
            {/* Book Spine effect */}
            <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-black/90 via-black/40 to-transparent border-r border-white/5 z-10" />
            <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-white/5 z-10" />
            <div className="absolute left-3 top-0 bottom-0 w-[1px] bg-white/5 z-10" />
            
            {/* Subtle texture/gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(60,10,10,0.15)_0%,_transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-20 flex flex-col items-center text-center p-8">
              <div className="w-16 h-16 mb-16 border border-white/10 rounded-full flex items-center justify-center relative">
                <div className="absolute inset-0 border border-red-900/20 rounded-full transform scale-110" />
                <div className="w-10 h-10 border border-white/5 rounded-full flex items-center justify-center">
                  <div className="w-1 h-5 bg-red-900/40 transform rotate-45" />
                  <div className="w-1 h-5 bg-red-900/40 transform -rotate-45 absolute" />
                </div>
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-black tracking-[0.2em] text-white/80 mb-6 leading-loose font-serif">
                모어그레이브<br/>가문의 개
              </h1>
              
              <p className="mt-16 text-[10px] tracking-[0.4em] text-white/30 uppercase">
                The Hound of Moregrave
              </p>
            </div>

            <div className="absolute bottom-10 text-[10px] text-white/20 tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              표지를 넘기다
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="book"
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl bg-[#0a0a0a] border border-white/5 rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.8)] relative min-h-[70vh] flex flex-col overflow-hidden"
          >
            {/* Book inner spine shadow */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black/60 to-transparent pointer-events-none z-10" />

            <AnimatePresence mode="wait">
              {!showIntro ? (
                <motion.div
                  key="story"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.5 }}
                  className="flex-1 flex flex-col"
                >
                  {/* Page Content */}
                  <div className="flex-1 p-10 sm:p-16 md:p-20 relative flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentPage}
                        initial={{ opacity: 0, filter: "blur(4px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, filter: "blur(4px)" }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="text-white/60 leading-[2.2] text-[15px] sm:text-[17px] font-light tracking-wide"
                      >
                        {pages[currentPage].content}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Navigation */}
                  <div className="px-10 py-8 border-t border-white/5 flex items-center justify-between text-xs text-white/30">
                    <button
                      onClick={prevPage}
                      disabled={currentPage === 0}
                      className="hover:text-white/70 transition-colors disabled:opacity-0 tracking-[0.2em] uppercase"
                    >
                      이전
                    </button>
                    <span className="font-serif tracking-[0.2em]">
                      - {currentPage + 1} -
                    </span>
                    {currentPage === pages.length - 1 ? (
                      <button
                        onClick={() => setShowIntro(true)}
                        className="text-red-900/60 hover:text-red-900 transition-colors tracking-[0.2em] uppercase font-semibold"
                      >
                        기록 열람
                      </button>
                    ) : (
                      <button
                        onClick={nextPage}
                        className="hover:text-white/70 transition-colors tracking-[0.2em] uppercase"
                      >
                        다음
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-[#0a0a0a] z-20 overflow-y-auto custom-scrollbar"
                >
                  <div className="p-10 sm:p-16 md:p-20">
                    <div className="mb-16 border-b border-white/10 pb-8">
                      <h2 className="text-2xl font-serif tracking-[0.3em] text-white/80 mb-2">기록 보관소</h2>
                      <p className="text-sm text-white/30 tracking-widest uppercase">Moregrave Archives</p>
                    </div>

                    <div className="space-y-16">
                      {/* Belle */}
                      <div className="space-y-4">
                        <h3 className="text-xl font-serif text-red-900/80 tracking-widest flex items-center gap-4">
                          벨 <span className="text-xs text-white/20 font-sans tracking-normal">Belle</span>
                        </h3>
                        <p className="text-sm text-white/40 italic">"나 죽이면 네가 울 것 같은데."</p>
                        <div className="text-sm text-white/60 leading-relaxed font-light space-y-2">
                          <p>저택의 군림자. 23세.</p>
                          <p>백발 끝에 옅은 핑크빛이 맴도는 머리칼, 선명한 붉은 눈동자. 극단적 쾌락주의자이며 타인을 자신의 소유물이나 놀잇감으로 여긴다. 감정에 휘둘리지 않고 사람의 반응을 관찰하며 즐기는 '유일한 모어그레이브 가문의 여주인'.</p>
                        </div>
                      </div>

                      {/* Noah */}
                      <div className="space-y-4">
                        <h3 className="text-xl font-serif text-white/80 tracking-widest flex items-center gap-4">
                          노아 <span className="text-xs text-white/20 font-sans tracking-normal">Noah</span>
                        </h3>
                        <p className="text-sm text-white/40 italic">"건드려봐. 네가 먼저 부서질걸."</p>
                        <div className="text-sm text-white/60 leading-relaxed font-light space-y-2">
                          <p>벨의 충성스러운 신도. 25세.</p>
                          <p>긴 갈색 머리를 단정하게 땋아 내렸으며, 클래식한 하얀 메이드복을 입고 있다. 신념 절대주의자로 벨을 중심에 두고 사고하며, 외부인에게는 극도로 공격적이고 냉소적인 태도를 보인다.</p>
                        </div>
                      </div>

                      {/* Leah */}
                      <div className="space-y-4">
                        <h3 className="text-xl font-serif text-white/80 tracking-widest flex items-center gap-4">
                          레아 <span className="text-xs text-white/20 font-sans tracking-normal">Leah</span>
                        </h3>
                        <p className="text-sm text-white/40 italic">"아가씨의 흥미를 잃는 순간, 당신은 끝입니다."</p>
                        <div className="text-sm text-white/60 leading-relaxed font-light space-y-2">
                          <p>저택의 충실한 정리자. 25세.</p>
                          <p>회백색 양갈래 머리에 검은 메이드복, 피 묻은 흰 앞치마를 두르고 있다. 자기희생형 성격으로 속죄에 집착하며, 벨이 자신 없이 무너질 것이라 믿고 그녀를 관리하고 보호하는 데 전념한다.</p>
                        </div>
                      </div>

                      {/* Curse & Mansion */}
                      <div className="space-y-4 pt-8 border-t border-white/5">
                        <h3 className="text-lg font-serif text-white/50 tracking-widest">가문의 저주와 저택</h3>
                        <div className="text-sm text-white/60 leading-relaxed font-light space-y-4">
                          <p><strong className="text-white/70 font-normal">검은 사냥개 (Hound) 전설</strong><br/>가문의 죄를 추적한다는 전설 속의 존재. 모습을 온전히 본 자가 거의 없으며, 폭풍이 치는 밤마다 울음소리만 들려온다고 전해진다. 가문의 핏줄이 '선을 넘을 때' 나타나 심판을 내린다는 기묘한 소문이 있다.</p>
                          <p><strong className="text-white/70 font-normal">모어그레이브 저택</strong><br/>황야 한가운데 세워진 고딕 저택. 폭풍과 안개가 잦고 붉은빛 복도와 젖은 돌 냄새가 감도는 폐쇄 공간. 이곳에 초대된 외부인들은 종종 원인 불명의 실종이나 심장마비로 사라지며, 저택 어딘가에 가문의 비밀이 숨겨져 있다는 기록만이 남아있다.</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-20 pt-8 border-t border-white/10 flex flex-col items-center gap-6">
                      <button
                        onClick={() => setShowIntro(false)}
                        className="text-xs text-white/40 hover:text-white/80 transition-colors tracking-[0.3em] uppercase"
                      >
                        이야기로 돌아가기
                      </button>
                      <button
                        onClick={() => setShowBadEnding(true)}
                        className="text-xs text-red-900/50 hover:text-red-600 transition-colors tracking-[0.3em] uppercase"
                      >
                        도망친다
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Invitation Envelope (Tucked in Page 5) */}
            <AnimatePresence>
              {currentPage === 4 && !showIntro && !showBadEnding && (
                <motion.div
                  initial={{ opacity: 0, x: 20, rotate: -5 }}
                  animate={{ opacity: 1, x: 0, rotate: -10 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ x: -10, rotate: -5 }}
                  onClick={() => setShowInvitation(true)}
                  className="absolute right-[-10px] top-32 w-16 h-32 bg-[#111] border border-white/10 shadow-[-10px_10px_30px_rgba(0,0,0,0.8)] cursor-pointer z-20 flex flex-col items-center justify-center group"
                >
                  <div className="w-6 h-6 bg-red-900/80 rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:bg-red-700 transition-colors">
                    <span className="text-black font-serif text-[10px]">M</span>
                  </div>
                  <p className="text-[10px] text-white/30 tracking-[0.3em] group-hover:text-white/60 transition-colors [writing-mode:vertical-rl] rotate-180">
                    초대장
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Invitation Modal */}
            <AnimatePresence>
              {showInvitation && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
                  onClick={() => setShowInvitation(false)}
                >
                  <motion.div
                    initial={{ y: 20, scale: 0.95 }}
                    animate={{ y: 0, scale: 1 }}
                    exit={{ y: 20, scale: 0.95 }}
                    className="w-full max-w-sm bg-[#0a0a0a] border border-white/10 p-10 shadow-2xl relative"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-red-900 rounded-full flex items-center justify-center shadow-lg border border-red-950">
                      <span className="text-black font-serif text-lg">M</span>
                    </div>
                    
                    <div className="mt-8 space-y-6 text-center font-serif">
                      <p className="text-white/80 tracking-[0.2em] text-lg border-b border-white/10 pb-4">
                        초대장
                      </p>
                      <div className="text-white/50 text-sm leading-loose space-y-4 py-4">
                        <p>친애하는 어린 양에게.</p>
                        <p>폭풍이 치는 밤,<br/>모어그레이브 저택으로 당신을 초대합니다.</p>
                        <p>당신의 선택이<br/>가문의 오랜 저주를 풀 열쇠가 되기를.</p>
                        <p className="text-red-900/80 italic pt-4">"기다리고 있을게."</p>
                      </div>
                      <p className="text-white/30 tracking-[0.3em] text-xs text-right pt-4">
                        - B.
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => setShowInvitation(false)}
                      className="absolute top-4 right-4 text-white/20 hover:text-white/60 transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Close button */}
            {!showBadEnding && (
              <button 
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => {
                    setCurrentPage(0);
                    setShowIntro(false);
                    setShowInvitation(false);
                  }, 500);
                }}
                className="absolute top-6 right-6 text-white/20 hover:text-white/60 transition-colors z-30"
                aria-label="책 덮기"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Bad Ending */}
      <AnimatePresence>
        {showBadEnding && (
          <motion.div
            key="bad-ending-fullscreen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Red Flash & Noise */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.3, 0.8, 0] }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-red-700 mix-blend-multiply pointer-events-none z-10"
            />
            <motion.div
              animate={{ x: [-20, 20, -10, 10, -20, 20, 0], y: [10, -10, 20, -20, 10, -10, 0] }}
              transition={{ duration: 0.3, repeat: 5 }}
              className="absolute inset-0 opacity-50 pointer-events-none z-10"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
            />

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 2 }}
              className="relative z-20 flex flex-col items-center text-center space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-4xl sm:text-5xl font-serif tracking-[0.4em] text-red-700">BAD ENDING</h2>
                <p className="text-white/40 tracking-widest text-sm sm:text-base">결국, 당신은 저택의 안개를 벗어나지 못했습니다.</p>
              </div>
              
              <button
                onClick={() => {
                  setShowBadEnding(false);
                  setShowIntro(false);
                  setShowInvitation(false);
                  setIsOpen(false);
                  setCurrentPage(0);
                }}
                className="text-xs text-white/40 hover:text-white/90 transition-colors tracking-[0.3em] uppercase border border-white/10 hover:border-white/40 px-8 py-4 rounded-sm"
              >
                다시 해본다.
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
