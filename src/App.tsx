/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DeviceColorKey } from './types/iphone';
import { DEVICE_COLORS } from './data/specsData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ColorExperience } from './components/ColorExperience';
import { A20ProThermal } from './components/A20ProThermal';
import { CameraApertureSimulator } from './components/CameraApertureSimulator';
import { UdirDynamicIsland } from './components/UdirDynamicIsland';
import { BatteryAndFastCharging } from './components/BatteryAndFastCharging';
import { TmoneyPaymentDemo } from './components/TmoneyPaymentDemo';
import { PricingSimulator } from './components/PricingSimulator';
import { SpecMatrixAndWhitepaper } from './components/SpecMatrixAndWhitepaper';
import { ReservationModal } from './components/ReservationModal';

export default function App() {
  const [currentColorKey, setCurrentColorKey] = useState<DeviceColorKey>('burgundy');
  const [activeTab, setActiveTab] = useState<'showcase' | 'whitepaper'>('showcase');
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState<{
    model: string;
    sim: string;
    storage: string;
    color: string;
    totalPrice: number;
    monthlyPrice: number;
    hasAppleCare: boolean;
    tradeInDevice: string;
    tradeInDiscount: number;
  } | null>(null);

  const currentColor = DEVICE_COLORS[currentColorKey];

  const handleColorChange = (key: DeviceColorKey) => {
    setCurrentColorKey(key);
  };

  const handleJumpToEstimator = () => {
    const el = document.getElementById('estimate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    setActiveTab('showcase');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleOpenReservation = (details: {
    model: string;
    sim: string;
    storage: string;
    color: string;
    totalPrice: number;
    monthlyPrice: number;
    hasAppleCare: boolean;
    tradeInDevice: string;
    tradeInDiscount: number;
  }) => {
    setOrderDetails(details);
    setIsReservationOpen(true);
  };

  const handleQuickPreOrder = () => {
    setOrderDetails({
      model: 'iPhone 18 Pro (6.3형)',
      sim: 'eSIM 전용 모델 (4,288 mAh)',
      storage: '256GB',
      color: `${currentColor.nameKo} (${currentColor.nameEn})`,
      totalPrice: 1990000,
      monthlyPrice: Math.round(1990000 / 24),
      hasAppleCare: false,
      tradeInDevice: '선택 안 함',
      tradeInDiscount: 0,
    });
    setIsReservationOpen(true);
  };

  return (
    <div 
      className="min-h-screen bg-[#070709] text-neutral-100 selection:bg-rose-600 selection:text-white transition-colors duration-700"
      style={{
        '--accent-glow': currentColor.accentGlow,
        '--accent-border': currentColor.accentBorder,
        '--accent-text': currentColor.accentText,
        '--accent-bg': currentColor.accentBg,
      } as React.CSSProperties}
    >
      {/* Dynamic Background Glow Gradient */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle 800px at 50% 200px, ${currentColor.hex}, transparent 80%)`
        }}
      />

      {/* Navigation Bar */}
      <Navbar
        currentColor={currentColor}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenOrder={handleQuickPreOrder}
      />

      <main className="relative z-10">
        {activeTab === 'showcase' ? (
          <>
            {/* 01. Hero Visual & Color Switcher */}
            <HeroSection
              currentColor={currentColor}
              onColorChange={handleColorChange}
              onJumpToEstimator={handleJumpToEstimator}
            />

            {/* 02. Finish & Color Experience */}
            <ColorExperience
              currentColor={currentColor}
              onColorChange={handleColorChange}
            />

            {/* 03. Performance & Thermal A20 Pro */}
            <A20ProThermal currentColor={currentColor} />

            {/* 04. Optical Revolution & Mechanical Variable Aperture */}
            <CameraApertureSimulator currentColor={currentColor} />

            {/* 05. Display & UDIR Dynamic Island */}
            <UdirDynamicIsland currentColor={currentColor} />

            {/* 06. Battery & AVS 60W Ultra-Fast Charging */}
            <BatteryAndFastCharging currentColor={currentColor} />

            {/* 07. Localized Ecosystem: Apple Pay T-money Transit */}
            <TmoneyPaymentDemo currentColor={currentColor} />

            {/* 08. Custom Build & Pricing Simulator */}
            <PricingSimulator
              currentColor={currentColor}
              onColorChange={handleColorChange}
              onOpenReservationModal={handleOpenReservation}
            />
          </>
        ) : (
          <SpecMatrixAndWhitepaper
            currentColor={currentColor}
            onJumpToSection={handleJumpToSection}
          />
        )}
      </main>

      {/* Quiet Apple-Style Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-neutral-950 py-12 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 text-[11px] leading-relaxed text-neutral-500 border-b border-white/5 pb-6">
            <p>1. 배터리 사용 시간은 네트워크 구성 및 기타 여러 요인에 따라 달라지며 실제 결과는 다를 수 있습니다. eSIM 전용 모델 기준 최대 36시간 연속 비디오 재생이 측정되었습니다.</p>
            <p>2. AVS(Adjustable Voltage Supply) 60W 초고속 충전은 공인 60W 이상 전원 어댑터 및 전용 USB-C 케이블 사용 시 작동합니다.</p>
            <p>3. Apple Pay 티머니 익스프레스 대중교통 기능은 수도권 지하철 및 전국 시내버스 교통카드 규격을 지원하며, 방전 후 최대 5시간 예비 전력 카드로 동작합니다.</p>
            <p>4. C2PA 기반 Apple 레퍼런스 픽셀 서명은 A20 Pro Secure Enclave 암호화 하드웨어를 통해 생성됩니다.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400 border-b border-white/5 pb-8">
            <div className="flex items-center gap-2">
              <span className="font-bold text-neutral-300">iPhone 18 Pro Concept Showcase</span>
              <span>·</span>
              <span>Interactive Web Showcase &amp; Spec Document</span>
            </div>

            <div className="flex items-center gap-6">
              <button 
                onClick={() => setActiveTab(activeTab === 'showcase' ? 'whitepaper' : 'showcase')}
                className="hover:text-white transition-colors"
              >
                {activeTab === 'showcase' ? '기획 명세서 모드로 보기' : '쇼케이스 모드로 보기'}
              </button>
              <a href="#estimate" className="hover:text-white transition-colors">견적 시뮬레이터</a>
              <button onClick={handleQuickPreOrder} className="hover:text-white transition-colors">사전 예약</button>
            </div>
          </div>

          {/* ================================================================= */}
          {/* CREDITS SECTION (BOTTOM OF PAGE)                                  */}
          {/* ================================================================= */}
          <div id="credits" className="pt-2 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-xs font-mono font-bold tracking-[0.22em] uppercase text-neutral-200">
                CREDITS
              </h2>
              <span className="text-[11px] font-mono text-neutral-500">
                Project Attribution · Sources · AI Visual Disclosure
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-[11px] leading-relaxed">
              {/* 1. 내가 한 일 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-rose-400 block">
                  01. 내가 한 일 (Creator)
                </span>
                <h3 className="text-xs font-bold text-white">기획 및 디자인 수정</h3>
                <ul className="space-y-1 text-neutral-400 list-disc list-inside">
                  <li>프로젝트 전체 콘셉트 및 인터랙티브 웹 기획 총괄</li>
                  <li>UI/UX 디자인 방향 설정 및 세부 비주얼 수정·검수</li>
                  <li>4종 컬러 명칭 정리(실버·블랙·글레이셔·버건디) 및 로고·3D 비율·후면 디테일 보완 지시</li>
                </ul>
              </div>

              {/* 2. AI가 한 일 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400 block">
                  02. AI가 한 일 (AI Collaboration)
                </span>
                <h3 className="text-xs font-bold text-white">프론트엔드 구현 &amp; 3D 인터랙션 개발</h3>
                <ul className="space-y-1 text-neutral-400 list-disc list-inside">
                  <li>React · TypeScript · Tailwind CSS 기반 웹 UI 구축</li>
                  <li>360° 양면 3D iPhone 유니바디 모델 및 미러 로고 셰이더 구현</li>
                  <li>가변 조리개·Dynamic Island·티머니·견적 시뮬레이터 및 GitHub Pages 배포 설정</li>
                </ul>
              </div>

              {/* 3. 출처 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 block">
                  03. 출처 (Sources &amp; Stack)
                </span>
                <h3 className="text-xs font-bold text-white">기획 레퍼런스 및 사용 기술</h3>
                <ul className="space-y-1 text-neutral-400 list-disc list-inside">
                  <li>기획 원안: 사용자 제공 iPhone 18 Pro 웹 기획 명세서</li>
                  <li>로고 실루엣: 사용자 제공 공식 심볼 이미지(3D 광택 마스크 적용)</li>
                  <li>오픈소스: React 19, Vite, Tailwind CSS, Lucide Icons, Pretendard / Plus Jakarta Sans</li>
                </ul>
              </div>

              {/* 4. AI로 만든 이미지 표시 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 block">
                  04. AI로 만든 이미지 표시 (AI Images)
                </span>
                <h3 className="text-xs font-bold text-white">AI 생성 비주얼 안내</h3>
                <ul className="space-y-1 text-neutral-400 list-disc list-inside">
                  <li>
                    <span className="text-neutral-200">[A20 Pro 섹션]</span> 2nm 칩셋 및 3배 베이퍼 챔버 아키텍처 이미지 — <span className="text-emerald-400 font-medium">AI 생성 이미지</span>
                  </li>
                  <li>
                    <span className="text-neutral-200">[티머니 섹션]</span> 수도권 지하철 Apple Pay NFC 태그 연출 이미지 — <span className="text-emerald-400 font-medium">AI 생성 이미지</span>
                  </li>
                  <li className="text-neutral-500">
                    * 상단 3D iPhone 모형 및 조리개 그래픽은 코드(CSS/SVG)로 실시간 렌더링됩니다.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Reservation Pass & Checkout Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        orderDetails={orderDetails}
        currentColor={currentColor}
      />
    </div>
  );
}
