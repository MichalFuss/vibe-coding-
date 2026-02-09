import React, { useState } from 'react';
import { Trophy, Shuffle, CheckCircle, BookOpen, Sparkles, List, Eye, Check, X, ArrowRight } from 'lucide-react';

// Mock Psalms data
const PSALMS_DATA = {
  1: "אַשְׁרֵי־הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים וּבְדֶרֶךְ חַטָּאִים לֹא עָמָד וּבְמוֹשַׁב לֵצִים לֹא יָשָׁב",
  2: "לָמָּה רָגְשׁוּ גוֹיִם וּלְאֻמִּים יֶהְגּוּ־רִיק",
  3: "יְהוָה מָה־רַבּוּ צָרַי רַבִּים קָמִים עָלָי",
  4: "לַמְנַצֵּחַ בִּנְגִינוֹת מִזְמוֹר לְדָוִד",
  5: "לַמְנַצֵּחַ לַנְּחִילוֹת מִזְמוֹר לְדָוִד",
  6: "יְהוָה אַל־בְּאַפְךָ תוֹכִיחֵנִי וְאַל־בַּחֲמָתְךָ תְּיַסְּרֵנִי",
  7: "שִׁגָּיוֹן לְדָוִד אֲשֶׁר שָׁר לַיהוָה עַל־דִּבְרֵי־כוּשׁ בֶּן־יְמִינִי",
  8: "לַמְנַצֵּחַ עַל־הַגִּתִּית מִזְמוֹר לְדָוִד",
  9: "אוֹדְךָ יְהוָה בְּכָל־לִבִּי אֲסַפְּרָה כָּל־נִפְלְאוֹתֶיךָ",
   10: "לָמָּה יְהוָה תַּעֲמֹד בְּרָחוֹק תִּשְׁתַּתֵּר בְּעִתּוֹת צָרָה"
  };


// Helper to get psalm content
const getPsalmContent = (chapterNumber) => {
  return PSALMS_DATA[chapterNumber] || `${getHebrewChapterLabel(chapterNumber)} - תהילים\n\n(תוכן הפרק)`;
};
// ...existing code...
// All lucide-react imports are used in components below

// Hebrew chapter labels (1-150)
const hebrewLetters = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'יא', 'יב', 'יג', 'יד', 'טו', 'טז', 'יז', 'יח', 'יט', 'כ',
  'כא', 'כב', 'כג', 'כד', 'כה', 'כו', 'כז', 'כח', 'כט', 'ל', 'לא', 'לב', 'לג', 'לד', 'לה', 'לו', 'לז', 'לח', 'לט', 'מ',
  'מא', 'מב', 'מג', 'מד', 'מה', 'מו', 'מז', 'מח', 'מט', 'נ', 'נא', 'נב', 'נג', 'נד', 'נה', 'נו', 'נז', 'נח', 'נט', 'ס',
  'סא', 'סב', 'סג', 'סד', 'סה', 'סו', 'סז', 'סח', 'סט', 'ע', 'עא', 'עב', 'עג', 'עד', 'עה', 'עו', 'עז', 'עח', 'עט', 'פ',
  'פא', 'פב', 'פג', 'פד', 'פה', 'פו', 'פז', 'פח', 'פט', 'צ', 'צא', 'צב', 'צג', 'צד', 'צה', 'צו', 'צז', 'צח', 'צט', 'ק',
  'קא', 'קב', 'קג', 'קד', 'קה', 'קו', 'קז', 'קח', 'קט', 'קי', 'קיא', 'קיב', 'קיג', 'קיד', 'קטו', 'קטז', 'קיז', 'קיח', 'קיט', 'קכ',
  'קכא', 'קכב', 'קכג', 'קכד', 'קכה', 'קכו', 'קכז', 'קכח', 'קכט', 'קל', 'קלא', 'קלב', 'קלג', 'קלד', 'קלה', 'קלו', 'קלז', 'קלח', 'קלט', 'קמ',
  'קמא', 'קמב', 'קמג', 'קמד', 'קמה', 'קמו', 'קמז', 'קמח', 'קמט', 'קנ'
];
function getHebrewChapterLabel(num) {
  return `פרק ${hebrewLetters[num - 1]}`;
}

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm" dir="rtl">
      <div className="max-w-5xl mx-auto px-4 py-4">
        <div className="flex items-center justify-center gap-4">
          {/* Logo with Icon - Gradient Background */}
          <div className="bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl p-2.5 flex-shrink-0 shadow-lg shadow-amber-200/50">
            <BookOpen className="text-white" size={32} strokeWidth={1.5} />
          </div>
          
          {/* Title and Subtitle */}
          <div className="flex flex-col items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-br from-amber-400 to-amber-500 bg-clip-text text-transparent">תהילים ביחד</h1>
            <div className="flex items-center gap-1 mt-1">
              <Sparkles className="text-gray-500" size={16} strokeWidth={1.5} />
              <span className="text-gray-500 text-sm">הגרלת פרקי תהילים</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatCard = ({ icon: Icon, title, value, borderColor, iconBg, iconColor }) => {
  return (
    <div className={`bg-white rounded-xl p-4 flex flex-row-reverse items-center border-2 ${borderColor} shadow min-w-[220px] h-20 gap-4`} dir="rtl">
      <div className={`rounded-full p-2 ${iconBg} flex-shrink-0`}>
        <Icon className={iconColor} size={32} />
      </div>
      <div className="flex-1 text-right" dir="rtl">
        <div className="text-gray-500 text-sm mb-1" dir="rtl">{title}</div>
        <div className="text-2xl font-bold text-gray-900" dir="rtl">{value}</div>
      </div>
    </div>
  );
};

const ReadingTracker = ({ chaptersCompleted = 0, chaptersInReadingCount = 0 }) => {
  // New order: Chapters In Reading, Chapters Read, Remaining to Draw, Books Completed
  const stats = [
    {
      icon: BookOpen,
      title: 'פרקים בקריאה',
      value: chaptersInReadingCount.toString(),
      borderColor: 'border-blue-200',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      icon: CheckCircle,
      title: 'פרקים שנקראו',
      value: `${chaptersCompleted} מתוך 150`,
      borderColor: 'border-green-200',
      iconBg: 'bg-green-50',
      iconColor: 'text-green-500',
    },
    {
      icon: Shuffle,
      title: 'נשארו להגרלה',
      value: `${150 - chaptersCompleted}`,
      borderColor: 'border-yellow-200',
      iconBg: 'bg-yellow-50',
      iconColor: 'text-yellow-500',
    },
    {
      icon: Trophy,
      title: 'ספרים שהושלמו',
      value: '0',
      borderColor: 'border-purple-200',
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-500',
    },
  ];

  return (
    <div className="w-full px-4 md:px-12" dir="rtl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            title={stat.title}
            value={stat.value}
            borderColor={stat.borderColor}
            iconBg={stat.iconBg}
            iconColor={stat.iconColor}
          />
        ))}
      </div>
    </div>
  );
};

// ...existing code...
// Remove LotterySection (not used)
// ChapterLottery component implementation
const ChapterLottery = ({ onAddChapter, previewChapter, onShowPreview, onAcceptPreview }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [chooseInputOpen, setChooseInputOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Draw random chapter
  const handleLottery = () => {
    setIsDrawing(true);
    setTimeout(() => {
      const randomChapter = Math.floor(Math.random() * 150) + 1;
      setIsDrawing(false);
      onShowPreview(randomChapter);
    }, 1400);
  };

  // Draw another
  const handleDrawAnother = () => {
    setIsDrawing(true);
    setTimeout(() => {
      const randomChapter = Math.floor(Math.random() * 150) + 1;
      setIsDrawing(false);
      onShowPreview(randomChapter);
    }, 1400);
  };

  // Filter chapters for dropdown
  const filtered = Array.from({ length: 150 }, (_, i) => i + 1)
    .filter(num => getHebrewChapterLabel(num).includes(search));

  // Preview state
  if (previewChapter !== null) {
    return (
      <div className="w-full flex justify-center">
        <div className="w-full max-w-4xl mx-auto mt-8 px-2">
          <div className="bg-yellow-50 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-2 border-yellow-300 flex flex-col items-center w-full px-4 py-6 md:px-8 md:py-8">
            <div className="flex justify-center mb-6">
              <div className="bg-[#FFF9EE] rounded-full border border-amber-100 px-4 py-2 flex items-center gap-2">
                <Sparkles className="text-[#B45309]" size={18} strokeWidth={1.5} />
                <span className="text-[#B45309] font-bold text-sm">הגרלת פרקים</span>
              </div>
            </div>
            <p className="text-gray-600 text-center font-medium text-lg mb-6">הפרק שהוגרל:</p>
            <div className="bg-white border-2 border-amber-400 rounded-2xl p-8 mb-8 text-center">
              <p className="text-5xl font-bold text-amber-600">{getHebrewChapterLabel(previewChapter)}</p>
            </div>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center items-center mt-2 w-full max-w-md mx-auto">
              <button 
                onClick={handleDrawAnother}
                className="bg-white border border-gray-300 text-gray-700 font-bold py-3.5 px-8 rounded-2xl flex items-center justify-center gap-2 transition-colors text-lg shadow-sm min-w-[200px] h-[56px]"
                style={{ fontSize: '1.1rem' }}
                disabled={isDrawing}
              >
                {isDrawing ? (
                  <Shuffle className="animate-spin text-gray-700" size={24} />
                ) : (
                  <>
                    <Shuffle size={20} strokeWidth={1.5} />
                    הגרילו פרק אחר
                  </>
                )}
              </button>
              <button 
                onClick={() => onAcceptPreview(previewChapter)}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 px-8 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg text-lg min-w-[200px] h-[56px]"
                style={{ fontSize: '1.1rem' }}
              >
                <Check size={20} strokeWidth={1.5} />
                אני לוקח את הפרק
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main lottery UI
  return (
    <div className="w-full flex justify-center" dir="rtl">
      <div className="w-full max-w-4xl mx-auto mt-8 px-2">
        <div className="bg-yellow-50 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-2 border-yellow-300 flex flex-col items-center w-full px-4 py-6 md:px-8 md:py-8">
          <div className="flex justify-center mb-6">
            <div className="bg-[#FFF9EE] rounded-full border border-amber-100 px-4 py-2 flex items-center gap-2">
              <Sparkles className="text-[#B45309]" size={18} strokeWidth={1.5} />
              <span className="text-[#B45309] font-bold text-sm">הגרלת פרקים</span>
            </div>
          </div>
          <p className="text-gray-600 text-center font-medium text-lg mb-6">לחצו להגרלת פרק תהילים אקראי או בחרו פרק מסוים</p>
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center items-center mt-2 w-full max-w-md mx-auto">
            <button
              onClick={handleLottery}
              className="bg-[#EF9612] hover:bg-[#D98410] text-white font-bold py-3 px-6 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-200/50 text-base min-w-[160px] h-[48px] md:text-lg md:min-w-[200px] md:h-[56px]"
              style={{ fontSize: '1.05rem' }}
              disabled={isDrawing}
            >
              {isDrawing ? (
                <Shuffle className="animate-spin text-white" size={24} />
              ) : (
                <>
                  <Shuffle size={20} strokeWidth={1.5} />
                  הגרילו פרק
                </>
              )}
            </button>
            <button
              onClick={() => setChooseInputOpen(true)}
              className="bg-white hover:bg-sky-50 text-[#0F5A82] font-bold py-3 px-6 rounded-2xl flex items-center justify-center gap-2 border border-sky-200 transition-colors text-base min-w-[160px] h-[48px] md:text-lg md:min-w-[200px] md:h-[56px]"
              style={{ fontSize: '1.05rem' }}
              disabled={isDrawing || chooseInputOpen}
            >
              <List size={20} strokeWidth={1.5} />
              בחרו פרק מסוים
            </button>
          </div>
          {chooseInputOpen && (
            <div className="mt-4 w-full flex justify-center">
              <div className="w-full md:w-1/2">
                <button
                  onClick={() => setDropdownOpen((open) => !open)}
                  className="w-full min-h-[48px] inline-flex items-center justify-between rounded-2xl bg-white text-[#0F5A82] font-bold text-lg border-[1.5px] border-sky-200 transition-colors mb-2 mx-auto md:mx-0"
                >
                  <span className="text-gray-400">בחרו פרק מהרשימה...</span>
                  <span className="ml-2"><List size={20} strokeWidth={1.5} /></span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 left-0 md:left-auto md:right-auto md:w-[300px] z-20 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-72 overflow-y-auto mx-auto md:mx-0">
                    <input
                      type="text"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="בחרו פרק מהרשימה..."
                      className="w-full px-4 py-2 border-b border-gray-200 focus:outline-none"
                    />
                    {filtered.length === 0 && (
                      <div className="p-4 text-gray-400 text-center">לא נמצאו פרקים</div>
                    )}
                    {filtered.map(num => (
                      <button
                        key={num}
                        onClick={() => {
                          onAddChapter(num);
                          setDropdownOpen(false);
                          setChooseInputOpen(false);
                          setSearch("");
                        }}
                        className="w-full text-right px-4 py-2 hover:bg-amber-50 border-b last:border-b-0 transition-colors"
                      >
                        {getHebrewChapterLabel(num)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Dropdown-style chapter selector modal
const ChapterSelector = ({ isOpen, onClose, onSelect }) => {
  const [search, setSearch] = useState("");
  if (!isOpen) return null;

  // Filter chapters by search
  const filtered = Array.from({ length: 150 }, (_, i) => i + 1)
    .filter(num => getHebrewChapterLabel(num).includes(search));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" dir="rtl">
      <div className="bg-white rounded-2xl p-6 shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">בחרו פרק מהרשימה</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="חפשו פרק..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <div className="max-h-72 overflow-y-auto border rounded-lg">
          {filtered.length === 0 && (
            <div className="p-4 text-gray-400 text-center">לא נמצאו פרקים</div>
          )}
          {filtered.map(num => (
            <button
              key={num}
              onClick={() => { onSelect(num); onClose(); }}
              className="w-full text-right px-4 py-2 hover:bg-amber-50 border-b last:border-b-0 transition-colors"
            >
              {getHebrewChapterLabel(num)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const ChaptersInReading = ({ chapters, onChapterDone, selectedChapterId, onSelectChapter }) => {

  const [viewedChapter, setViewedChapter] = useState(null);
  return (
    <div className="w-full max-w-5xl mx-auto mt-8 mb-8">
      <div className="bg-white rounded-2xl shadow-md overflow-hidden border-2 border-dashed border-gray-200 p-10 max-w-5xl mx-auto w-full mt-8 flex flex-col md:flex-row items-start justify-center gap-8" dir="rtl">
        {/* Left: Chapters List */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          {chapters.length === 0 ? (
            <>
              <BookOpen size={48} className="text-gray-300 mb-4" />
              <p className="text-xl font-bold text-gray-600 mb-2">עדיין לא נבחרו פרקים לקריאה</p>
              <p className="text-lg text-gray-400">הגרילו פרק כדי להתחיל</p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-blue-400" />
                פרקים בקריאה
                <span className="bg-blue-50 text-blue-600 rounded-full px-2 py-0.5 text-xs font-bold ml-2">{chapters.length}</span>
              </h3>
              {chapters.map((chapter, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-blue-50 border border-sky-300 rounded-2xl p-3 mb-2 w-full"
                  dir="rtl"
                  style={{ fontSize: '1.05rem' }}
                >
                  {/* Chapter name and badge - rightmost, styled */}
                  <div className="flex items-center gap-2">
                    <span className="bg-sky-500 text-white rounded-xl px-4 py-2 text-base font-bold min-w-[44px] text-center" style={{letterSpacing: '0.02em'}}>
                      {hebrewLetters[chapter - 1]}
                    </span>
                    <span className="text-gray-800 font-bold text-base">{getHebrewChapterLabel(chapter)}</span>
                  </div>
                  {/* Action buttons */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setViewedChapter(chapter)}
                      className="flex items-center gap-1 text-sky-600 hover:bg-sky-100 font-bold px-2 py-1 rounded-lg transition-colors text-base"
                      style={{fontSize: '1rem'}}
                    >
                      <Eye size={20} />
                      צפייה
                    </button>
                    <button
                      onClick={() => {
                        onChapterDone(index);
                        if (viewedChapter === chapter) setViewedChapter(null);
                      }}
                      className="flex items-center gap-1 text-green-600 hover:bg-green-50 font-bold px-2 py-1 rounded-lg transition-colors text-base"
                      style={{fontSize: '1rem'}}
                    >
                      <Check size={20} />
                      סיימתי
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
        {/* Right: Viewed Chapter Content */}
        <div className="w-full md:w-1/2">
          {viewedChapter !== null && (
            <div className="bg-gray-50 rounded-lg p-6 border border-blue-200 relative">
              <button
                onClick={() => setViewedChapter(null)}
                className="absolute top-4 left-4 text-gray-500 hover:text-gray-700"
                style={{ position: 'absolute', top: 16, left: 16 }}
              >
                <X size={24} />
              </button>
              <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">{getHebrewChapterLabel(viewedChapter)}</h2>
              <div className="min-h-[120px] text-right">
                <p className="text-gray-700 leading-relaxed">
                  {getPsalmContent(viewedChapter)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [chaptersInReading, setChaptersInReading] = useState([]);
  const [chaptersCompleted, setChaptersCompleted] = useState(0);
  const [selectedChapterId, setSelectedChapterId] = useState(-1);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [previewChapter, setPreviewChapter] = useState(null);

  const handleAddChapter = (chapterNumber) => {
    setChaptersInReading([...chaptersInReading, chapterNumber]);
    setSelectedChapterId(chaptersInReading.length);
  };

  const handleChapterDone = (index) => {
    setChaptersCompleted(chaptersCompleted + 1);
    setChaptersInReading(chaptersInReading.filter((_, i) => i !== index));
    setSelectedChapterId(-1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff9ee] via-[#fff] to-white flex flex-col">
      <Header />
      <main className="flex-1 w-full flex flex-col items-center mt-8 px-4 py-6 md:px-8 md:py-10">
        <ReadingTracker chaptersCompleted={chaptersCompleted} chaptersInReadingCount={chaptersInReading.length} />
        <ChapterLottery
          onAddChapter={handleAddChapter}
          previewChapter={previewChapter}
          onShowPreview={setPreviewChapter}
          onAcceptPreview={(chapter) => {
            handleAddChapter(chapter);
            setPreviewChapter(null);
          }}
        />
        <ChaptersInReading
          chapters={chaptersInReading}
          onChapterDone={handleChapterDone}
          selectedChapterId={selectedChapterId}
          onSelectChapter={setSelectedChapterId}
        />
      </main>
      <footer className="w-full border-t border-gray-200 py-4 bg-white text-center text-gray-500 font-medium">
        יהי רצון שתפילותינו יתקבלו לרצון
      </footer>
    </div>
  );
}

export default App;
