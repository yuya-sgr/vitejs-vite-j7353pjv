import React, { useState } from 'react';
import {
  Play,
  CheckCircle2,
  ArrowRight,
  RefreshCcw,
  Hand,
  MinusCircle,
} from 'lucide-react';

// --- 問題データ（全18問） ---
const questions = [
  {
    text: 'りんごが ２こ あります。\n３こ もらいました。\nぜんぶで なんこに なったかな？',
    expression: '2 + 3',
    type: 'add',
    a: 2,
    b: 3,
    colorA: 'bg-red-500',
    colorB: 'bg-green-500',
    answer: 5,
  },
  {
    text: 'クッキーが ５まい あります。\n２まい たべました。\nのこりは なんまいに なったかな？',
    expression: '5 - 2',
    type: 'sub',
    a: 5,
    b: 2,
    colorA: 'bg-yellow-600',
    answer: 3,
  },
  {
    text: 'くるまが ４だい とまっています。\n２だい やってきました。\nぜんぶで なんだいに なったかな？',
    expression: '4 + 2',
    type: 'add',
    a: 4,
    b: 2,
    colorA: 'bg-blue-500',
    colorB: 'bg-sky-400',
    answer: 6,
  },
  {
    text: 'とりが ７わ います。\n３わ とんでいきました。\nのこりは なんわに なったかな？',
    expression: '7 - 3',
    type: 'sub',
    a: 7,
    b: 3,
    colorA: 'bg-teal-500',
    answer: 4,
  },
  {
    text: 'あめが ６こ あります。\n４こ もらいました。\nぜんぶで なんこに なったかな？',
    expression: '6 + 4',
    type: 'add',
    a: 6,
    b: 4,
    colorA: 'bg-pink-500',
    colorB: 'bg-purple-500',
    answer: 10,
  },
  {
    text: 'おはじきが １０こ あります。\n５こ おともだちに あげました。\nのこりは なんこに なったかな？',
    expression: '10 - 5',
    type: 'sub',
    a: 10,
    b: 5,
    colorA: 'bg-indigo-500',
    answer: 5,
  },
  {
    text: 'みかんが ３こ あります。\n４こ かってきました。\nぜんぶで なんこに なったかな？',
    expression: '3 + 4',
    type: 'add',
    a: 3,
    b: 4,
    colorA: 'bg-orange-500',
    colorB: 'bg-yellow-400',
    answer: 7,
  },
  {
    text: 'ケーキが ６こ あります。\n１こ たべました。\nのこりは なんこに なったかな？',
    expression: '6 - 1',
    type: 'sub',
    a: 6,
    b: 1,
    colorA: 'bg-rose-400',
    answer: 5,
  },
  {
    text: 'えんぴつが ５ほん あります。\n５ほん かってもらいました。\nぜんぶで なんほんに なったかな？',
    expression: '5 + 5',
    type: 'add',
    a: 5,
    b: 5,
    colorA: 'bg-emerald-500',
    colorB: 'bg-cyan-500',
    answer: 10,
  },
  {
    text: 'おはなが ８ぽん さいています。\n４ほん つみました。\nのこりは なんほんに なったかな？',
    expression: '8 - 4',
    type: 'sub',
    a: 8,
    b: 4,
    colorA: 'bg-fuchsia-500',
    answer: 4,
  },
  {
    text: 'えほんが １さつ あります。\n７さつ としょかんで かりました。\nぜんぶで なんさつに なったかな？',
    expression: '1 + 7',
    type: 'add',
    a: 1,
    b: 7,
    colorA: 'bg-amber-500',
    colorB: 'bg-lime-500',
    answer: 8,
  },
  {
    text: 'おもちゃが ９こ あります。\n６こ かたづけました。\nでているのは なんこに なったかな？',
    expression: '9 - 6',
    type: 'sub',
    a: 9,
    b: 6,
    colorA: 'bg-violet-500',
    answer: 3,
  },
  {
    text: 'いちごが ４こ あります。\n５こ もらいました。\nぜんぶで なんこに なったかな？',
    expression: '4 + 5',
    type: 'add',
    a: 4,
    b: 5,
    colorA: 'bg-red-600',
    colorB: 'bg-pink-400',
    answer: 9,
  },
  {
    text: 'どんぐりが １０こ あります。\n２こ おとしました。\nのこりは なんこに なったかな？',
    expression: '10 - 2',
    type: 'sub',
    a: 10,
    b: 2,
    colorA: 'bg-stone-500',
    answer: 8,
  },
  {
    text: 'ぼうしが ２こ あります。\n６こ あたらしく かいました。\nぜんぶで なんこに なったかな？',
    expression: '2 + 6',
    type: 'add',
    a: 2,
    b: 6,
    colorA: 'bg-sky-500',
    colorB: 'bg-blue-600',
    answer: 8,
  },
  {
    text: 'ふうせんが ５こ あります。\n４こ とんでいきました。\nのこりは なんこに なったかな？',
    expression: '5 - 4',
    type: 'sub',
    a: 5,
    b: 4,
    colorA: 'bg-red-400',
    answer: 1,
  },
  {
    text: 'ねこが ３びき います。\n３びき あそびに きました。\nぜんぶで なんびきに なったかな？',
    expression: '3 + 3',
    type: 'add',
    a: 3,
    b: 3,
    colorA: 'bg-orange-400',
    colorB: 'bg-yellow-500',
    answer: 6,
  },
  {
    text: 'おかしが ８こ あります。\n７こ たべました。\nのこりは なんこに なったかな？',
    expression: '8 - 7',
    type: 'sub',
    a: 8,
    b: 7,
    colorA: 'bg-amber-600',
    answer: 1,
  },
];

// --- おはじきコンポーネント ---
const Ohajiki = ({ color, crossedOut }) => {
  return (
    <div
      className={`relative w-14 h-14 md:w-16 md:h-16 rounded-full mx-1 shadow-md flex items-center justify-center transition-all duration-500 ease-in-out ${color} ${
        crossedOut ? 'opacity-30 scale-90' : 'scale-100'
      }`}
    >
      {/* おはじきの光沢を表現 */}
      <div className="absolute top-2 left-2 w-4 h-4 bg-white rounded-full opacity-40"></div>

      {/* 引き算の時のバツ印 */}
      {crossedOut && (
        <div className="absolute inset-0 flex items-center justify-center animate-in zoom-in duration-300">
          <span className="text-red-600 font-bold text-5xl md:text-6xl drop-shadow-lg">
            ×
          </span>
        </div>
      )}
    </div>
  );
};

// --- アプリ本体 ---
export default function App() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  // フェーズ管理: textOnly(文章のみ) -> expression(式) -> hint1(おはじき表示) -> hint2(引き算の×をつける) -> answer(答え表示) -> finish(終了)
  const [phase, setPhase] = useState('textOnly');

  const handleStart = () => {
    setStarted(true);
    setCurrentIndex(0);
    setPhase('textOnly');
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setPhase('textOnly');
    } else {
      setPhase('finish');
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setPhase('textOnly');
  };

  // 1. スタート画面
  if (!started) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4 font-sans text-gray-800">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center border-4 border-orange-200">
          <h1 className="text-4xl md:text-5xl font-black text-orange-600 mb-6 leading-tight">
            ５さいの さんすう
            <br />
            <span className="text-2xl md:text-3xl text-orange-500">
              〜えずかいで わかる！ たしざん・ひきざん〜
            </span>
          </h1>

          <div className="bg-orange-100 p-6 rounded-2xl mb-8 text-left text-orange-900 shadow-inner">
            <h2 className="font-bold text-xl mb-3 flex items-center gap-2">
              <Hand className="text-orange-600" /> おうちのかたへ
            </h2>
            <p className="mb-2 leading-relaxed">
              この教材は、計算の「やり方」だけでなく、
              <strong>式と実際の量（本質）の結びつき</strong>
              を理解するためのものです。
            </p>
            <p className="leading-relaxed">
              ひきざんでは、「ぜんぶで何個あるか」を確認してから、「○こ
              ひく！」ボタンで取り除く（×をつける）ステップを踏むことで、減る感覚を視覚的に育てます。
            </p>
          </div>

          <button
            onClick={handleStart}
            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 px-10 rounded-full text-3xl shadow-lg transform transition hover:scale-105 active:scale-95"
          >
            <Play className="w-10 h-10 fill-current" />
            スタート！
          </button>
        </div>
      </div>
    );
  }

  // 3. 終了画面
  if (phase === 'finish') {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4 font-sans text-gray-800">
        <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-10 text-center border-4 border-orange-200 animate-in zoom-in duration-500">
          <div className="text-8xl mb-6">🌸</div>
          <h1 className="text-5xl font-black text-red-500 mb-6">
            よくできました！
          </h1>
          <p className="text-2xl text-gray-600 mb-10">
            １８もん ぜんぶ クリアしました！
            <br />
            おはじきで しっかり かんがえられたね。すごいです！
          </p>
          <button
            onClick={restart}
            className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 px-8 rounded-full text-xl shadow-md transform transition hover:scale-105 active:scale-95"
          >
            <RefreshCcw className="w-6 h-6" />
            もういちど やる
          </button>
        </div>
      </div>
    );
  }

  // 2. 問題画面
  const q = questions[currentIndex];

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-4 md:p-8 font-sans text-gray-800">
      {/* ヘッダー（進捗） */}
      <div className="w-full max-w-4xl mb-4 flex justify-between items-center px-4">
        <span className="bg-white px-4 py-2 rounded-full font-bold text-blue-600 shadow-sm text-lg">
          だい {currentIndex + 1} もん
        </span>
        <span className="text-gray-400 font-bold text-lg">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {/* メインカード */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-6 md:p-10 border-4 border-blue-100 flex flex-col items-center">
        {/* 1. 文章題 */}
        <div className="w-full bg-slate-50 p-6 rounded-2xl mb-6 border border-slate-100">
          <p className="text-2xl md:text-3xl font-bold text-slate-700 leading-relaxed text-center">
            {q.text.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* 2. 数式 */}
        <div
          className={`text-6xl md:text-8xl font-black text-gray-800 tracking-widest my-4 flex items-center justify-center gap-4 transition-opacity duration-500 ${
            phase !== 'textOnly'
              ? 'opacity-100'
              : 'opacity-0 pointer-events-none'
          }`}
        >
          <span>{q.a}</span>
          <span className="text-blue-500">
            {q.type === 'add' ? '＋' : '－'}
          </span>
          <span>{q.b}</span>
          <span className="text-blue-500">＝</span>
          {phase === 'answer' ? (
            <span className="text-red-500 animate-bounce block bg-yellow-100 px-6 py-2 rounded-2xl border-4 border-yellow-400">
              {q.answer}
            </span>
          ) : (
            <span className="text-gray-300 bg-gray-50 px-6 py-2 rounded-2xl border-4 border-dashed border-gray-200">
              ？
            </span>
          )}
        </div>

        {/* 3. おはじき図解エリア (hint1 以上で表示) */}
        <div
          className={`w-full min-h-[220px] my-6 flex items-center justify-center transition-opacity duration-700 ${
            phase !== 'textOnly' && phase !== 'expression'
              ? 'opacity-100'
              : 'opacity-0 invisible'
          }`}
        >
          {phase !== 'textOnly' && phase !== 'expression' && (
            <div className="flex flex-col items-center">
              {q.type === 'add' ? (
                // 足し算の図解（最初から左右両方のおはじきを表示）
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex flex-wrap justify-center gap-2 bg-blue-50 p-4 md:p-6 rounded-3xl border-2 border-blue-100 shadow-inner">
                    {Array.from({ length: q.a }).map((_, i) => (
                      <Ohajiki key={`a-${i}`} color={q.colorA} />
                    ))}
                  </div>
                  <div className="text-5xl font-bold text-blue-300">＋</div>
                  <div className="flex flex-wrap justify-center gap-2 bg-blue-50 p-4 md:p-6 rounded-3xl border-2 border-blue-100 shadow-inner">
                    {Array.from({ length: q.b }).map((_, i) => (
                      <Ohajiki key={`b-${i}`} color={q.colorB} />
                    ))}
                  </div>
                </div>
              ) : (
                // 引き算の図解
                <div className="flex flex-wrap justify-center gap-2 md:gap-3 bg-blue-50 p-6 md:p-8 rounded-3xl border-2 border-blue-100 shadow-inner max-w-3xl">
                  {Array.from({ length: q.a }).map((_, i) => {
                    // hint2 か answer のときに後ろの q.b 個にバツをつける
                    const isCrossedOut =
                      (phase === 'hint2' || phase === 'answer') &&
                      i >= q.a - q.b;
                    return (
                      <Ohajiki
                        key={`sub-${i}`}
                        color={q.colorA}
                        crossedOut={isCrossedOut}
                      />
                    );
                  })}
                </div>
              )}

              {/* 操作を促すメッセージ */}
              {phase === 'hint1' && q.type === 'add' && (
                <p className="mt-6 text-xl font-bold text-gray-500 animate-pulse">
                  👆 ぜんぶで いくつに なるかな？ かぞえてみよう！
                </p>
              )}
              {phase === 'hint1' && q.type === 'sub' && (
                <p className="mt-6 text-xl font-bold text-gray-500 animate-pulse">
                  👆 まずは {q.a}こ。ここから {q.b}こ ひくよ！
                </p>
              )}
              {phase === 'hint2' && q.type === 'sub' && (
                <p className="mt-6 text-xl font-bold text-gray-500 animate-pulse">
                  👆 ×が ついていない のこりは いくつかな？
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4. アクションボタン */}
        <div className="mt-2 h-24 flex items-center justify-center">
          {/* 文章のみ -> 式を作る */}
          {phase === 'textOnly' && (
            <button
              onClick={() => setPhase('expression')}
              className="inline-flex items-center gap-3 bg-indigo-400 hover:bg-indigo-500 text-white font-bold py-4 px-8 md:px-12 rounded-full text-2xl md:text-3xl shadow-[0_8px_0_rgb(67,56,202)] hover:shadow-[0_4px_0_rgb(67,56,202)] hover:translate-y-1 transition-all"
            >
              <div className="text-4xl">✏️</div>
              しきを つくる
            </button>
          )}

          {/* 式提示時 -> おはじきを出す */}
          {phase === 'expression' && (
            <button
              onClick={() => setPhase('hint1')}
              className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-4 px-8 md:px-12 rounded-full text-2xl md:text-3xl shadow-[0_8px_0_rgb(180,83,9)] hover:shadow-[0_4px_0_rgb(180,83,9)] hover:translate-y-1 transition-all"
            >
              <div className="text-4xl">🔴</div>
              おはじきを だす
            </button>
          )}

          {/* ヒント1（引き算の場合） -> Xこ ひく！ */}
          {phase === 'hint1' && q.type === 'sub' && (
            <button
              onClick={() => setPhase('hint2')}
              className="inline-flex items-center gap-3 bg-red-400 hover:bg-red-500 text-white font-bold py-4 px-8 md:px-12 rounded-full text-2xl md:text-3xl shadow-[0_8px_0_rgb(153,27,27)] hover:shadow-[0_4px_0_rgb(153,27,27)] hover:translate-y-1 transition-all"
            >
              <MinusCircle className="w-8 h-8 md:w-10 md:h-10" />
              {q.b}こ ひく！
            </button>
          )}

          {/* 答えを見るボタン（足し算はhint1から、引き算はhint2から） */}
          {((phase === 'hint1' && q.type === 'add') || phase === 'hint2') && (
            <button
              onClick={() => setPhase('answer')}
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 md:px-12 rounded-full text-2xl md:text-3xl shadow-[0_8px_0_rgb(21,128,61)] hover:shadow-[0_4px_0_rgb(21,128,61)] hover:translate-y-1 transition-all"
            >
              <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10" />
              こたえを みる
            </button>
          )}

          {/* 答え表示時 -> 次へ */}
          {phase === 'answer' && (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 md:px-12 rounded-full text-2xl md:text-3xl shadow-[0_8px_0_rgb(29,78,21)] hover:shadow-[0_4px_0_rgb(29,78,21)] hover:translate-y-1 transition-all animate-bounce"
            >
              つぎへ すすむ
              <ArrowRight className="w-8 h-8 md:w-10 md:h-10" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
