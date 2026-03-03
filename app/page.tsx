"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Массив с настройками для каждого летающего сердечка
const floatingHeartsData = [
  { id: 1, left: "5%", size: 40, duration: 15, delay: 0 },
  { id: 2, left: "25%", size: 25, duration: 12, delay: 3 },
  { id: 3, left: "45%", size: 50, duration: 18, delay: 7 },
  { id: 4, left: "65%", size: 30, duration: 14, delay: 2 },
  { id: 5, left: "85%", size: 45, duration: 16, delay: 5 },
  { id: 6, left: "15%", size: 20, duration: 10, delay: 8 },
  { id: 7, left: "35%", size: 35, duration: 17, delay: 4 },
  { id: 8, left: "55%", size: 28, duration: 13, delay: 1 },
  { id: 9, left: "75%", size: 42, duration: 19, delay: 6 },
  { id: 10, left: "90%", size: 22, duration: 11, delay: 9 },
];

export default function Home() {
  const [showSecret, setShowSecret] = useState(false);

  return (
    <main className="max-w-[420px] mx-auto bg-[#FAFAFA] min-h-screen text-black pt-10 pb-20 font-sans overflow-x-hidden relative">
      
      {/* АНИМАЦИЯ ФОНА: Летающие сердечки */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden max-w-[420px] mx-auto">
        {floatingHeartsData.map((h) => (
          <motion.div
            key={h.id}
            className="absolute -bottom-[80px] opacity-20" // Полупрозрачные (opacity-20), чтобы не мешать тексту
            style={{ left: h.left, width: h.size, height: h.size }}
            animate={{
              y: ["0vh", "-120vh"], // Летят снизу за пределы экрана вверх
              x: [0, 15, -15, 0], // Слегка покачиваются влево-вправо
              rotate: [0, 20, -20, 0] // Слегка крутятся
            }}
            transition={{
              y: { duration: h.duration, repeat: Infinity, ease: "linear", delay: h.delay },
              x: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <Image src="/heart3.png" alt="Floating Heart" fill className="object-contain" />
          </motion.div>
        ))}
      </div>

      {/* ВЕСЬ КОНТЕНТ (z-10 чтобы быть поверх сердечек) */}
      <div className="relative z-10">
        
        {/* 2. Заголовок */}
        <div className="w-[372px] h-[132px] mx-auto leading-[1.05] relative">
          <h1 className="text-[36px] font-black text-[#4A4A4A] tracking-tight">
            Почему мы <br /> 
            любим <span className="bg-gradient-to-r from-[#FB00FF] to-[#FF0084] text-transparent bg-clip-text">Юлию</span> <br />
            <span className="bg-gradient-to-r from-[#FB00FF] to-[#FF0084] text-transparent bg-clip-text">Владимировну?</span>
          </h1>
        </div>

        {/* 3. Стрелка */}
        <div className="mt-[18px] ml-[26px] mb-[31px] relative w-[45px] h-[85px]">
          <Image src="/arrow.svg" alt="Стрелка" fill className="object-contain object-left-top" />
        </div>

        {/* ПЕРВАЯ СЕТКА */}
        <div className="flex gap-[15px] w-[356px] mx-auto">
          {/* Левая колонка - Фото */}
          <div className="relative rounded-[32px] overflow-hidden w-[170px] h-[310px]">
            <Image src="/photo1.jpg" alt="Юлия Владимировна" fill className="object-cover" />
          </div>
          {/* Правая колонка - Карточки */}
          <div className="flex flex-col gap-[14px]">
            {/* Верхняя карточка */}
            <div className="w-[171px] h-[113px] bg-[#FFFFFF66] border border-[#FFFFFF80] shadow-[0_5px_5.7px_4px_rgba(255,0,140,0.25)] backdrop-blur-md rounded-[24px] relative overflow-hidden">
              <div className="absolute top-[14px] left-[12px] w-[140px] z-10">
                <p className="font-black text-[13px] leading-[1.2]">
                  Она самая<br/>лучшая и<br/>самая<br/>любимая!!!
                </p>
              </div>
              <div className="absolute -bottom-[4px] -right-[6px] w-[65px] h-[65px] z-0">
                <Image src="/heart.png" alt="Сердечко" fill className="object-contain" />
              </div>
            </div>
            {/* Нижняя карточка */}
            <div className="w-[171px] h-[182px] bg-[#FFFFFF66] border border-[#FFFFFF80] shadow-[0_5px_5.7px_4px_rgba(255,0,140,0.25)] backdrop-blur-md rounded-[24px] relative overflow-hidden">
              <div className="absolute top-[16px] left-[12px] w-[145px] z-10">
                <p className="font-black text-[11px] leading-[1.2]">
                  Мы любим её за то<br/>какая она добрая,<br/>милая, красивая,<br/>смешная, мемная,<br/>милая, классная,<br/>молодежная, веселая,<br/>привлекательная и<br/>вообще мы её любим<br/>за то, что она есть
                </p>
              </div>
              <div className="absolute -bottom-[4px] -left-[6px] w-[55px] h-[55px] z-0">
                <Image src="/heart1.png" alt="Сердечко" fill className="object-contain" />
              </div>
            </div>
          </div>
        </div>

        {/* СРЕДНИЙ БЛОК: Широкое фото */}
        <div className="w-[356px] mx-auto mt-[15px] relative rounded-[32px] overflow-hidden h-[240px]">
          <Image src="/photo2.jpg" alt="Группа с Дедом Морозом" fill className="object-cover" />
        </div>

        {/* Текст под широким фото */}
        <div className="w-[356px] mx-auto mt-[25px] mb-[20px]">
          <h2 className="text-[36px] font-black text-[#4A4A4A] leading-[1.05] tracking-tight">
            Мы любим вас <br />
            за то, что вы <br />
            есть у нас!!!
          </h2>
        </div>

        {/* НИЖНЯЯ СЕТКА */}
        <div className="flex gap-[15px] w-[356px] mx-auto">
          {/* Левая колонка */}
          <div className="flex flex-col gap-[15px] w-[171px]">
            {/* Третья карточка */}
            <div className="w-[171px] h-[195px] bg-[#FFFFFF66] border border-[#FFFFFF80] shadow-[0_5px_5.7px_4px_rgba(255,0,140,0.25)] backdrop-blur-md rounded-[24px] relative overflow-hidden">
                <div className="absolute top-[16px] left-[12px] w-[145px] z-10">
                  <p className="font-black text-[11px] leading-[1.2]">
                    Мы счастливы, что у<br/>нас такой прекрасный<br/>преподаватель!<br/>Оставайтесь такой же<br/>классной, энергичной и<br/>просто великолепной!!!<br/>Мы любим вас за всё,<br/>что вы делаете для<br/>нас!!!
                  </p>
                </div>
                <div className="absolute -bottom-[4px] -right-[6px] w-[55px] h-[55px] z-0">
                  <Image src="/heart.png" alt="Сердечко" fill className="object-contain" />
                </div>
            </div>
            {/* Квадратное фото */}
            <div className="relative rounded-[32px] overflow-hidden w-[171px] h-[171px]">
              <Image src="/photo3.jpg" alt="Обнимашки с Дедом Морозом" fill className="object-cover" />
            </div>
          </div>

          {/* Правая колонка - Высокое фото */}
          <div className="relative rounded-[32px] overflow-hidden w-[170px] h-[381px]">
            <Image src="/photo4.jpg" alt="Юлия Владимировна" fill className="object-cover" />
          </div>
        </div>

        {/* КНОПКА И СЕКРЕТНОЕ СООБЩЕНИЕ */}
        <div className="w-[356px] mx-auto mt-[40px] relative">
          <button 
            onClick={() => setShowSecret(!showSecret)}
            className="w-full bg-[#FF0084] text-white font-black text-[22px] py-[18px] rounded-[24px] shadow-[0_5px_15px_rgba(255,0,132,0.4)] transition-transform hover:scale-105 active:scale-95 relative z-20"
          >
            Нажми на меня
          </button>

{/* Анимация появления прямоугольника */}
          <AnimatePresence>
            {showSecret && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 15, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.4, type: "spring", bounce: 0.4 }}
                className="absolute top-full left-0 w-full bg-[#FFFFFFE6] border border-[#FFFFFF] shadow-[0_5px_15px_rgba(255,0,140,0.3)] backdrop-blur-xl rounded-[24px] p-6 text-center z-10"
              >
                <p className="font-black text-[24px] uppercase text-[#4A4A4A] leading-tight">
                  Посмотри на <br/>
                  <span className="bg-gradient-to-r from-[#FB00FF] to-[#FF0084] text-transparent bg-clip-text">любимку</span> ❤️
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}