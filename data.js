// מאגר המשרתים
const mshartim = {
    munach: { name: "מונח", char: "\u05A3", type: "משרת" },
    mercha: { name: "מרכא", char: "\u05A5", type: "משרת" },
    mahapach: { name: "מהפך", char: "\u05A4", type: "משרת" },
    kadma: { name: "קדמא", char: "\u05A8", type: "משרת" },
    yerachBenYomo: { name: "ירח-בן-יומו", char: "\u05AA", type: "משרת" },
    darga: { name: "דרגא", char: "\u05A2", type: "משרת" },
    telishaKtana: { name: "תלישא קטנה", char: "\u05A9", type: "משרת", rule: "מופיע תמיד כאחריו משרת אחר" },
    merchaKfula: { name: "מרכא כפולה", char: "\u05A6", type: "משרת" }
};

// רשימת המפסיקים עם ה-ID לאודיו
const taamim = [
    // --- קיסרים ---
    { id: "etnachta", name: "אתנחתא", char: "\u0591", group: "קיסר", servants: [mshartim.munach] },
    { id: "sof_pasuk", name: "סוף פסוק", char: "\u05BD", group: "קיסר", servants: [mshartim.mercha] },
    
    // --- מלכים ---
    { id: "tipcha", name: "טיפחא", char: "\u0596", group: "מלך", servants: [mshartim.mercha, mshartim.merchaKfula] },
    { id: "zakef_katon", name: "זקף קטון", char: "\u0594", group: "מלך", servants: [mshartim.munach] },
    { id: "zakef_gadol", name: "זקף גדול", char: "\u0595", group: "מלך", servants: [mshartim.munach] },
    { id: "segol", name: "סגול", char: "\u0592", group: "מלך", servants: [mshartim.munach] },
    { id: "shalshelet", name: "שלשלת", char: "\u0593", group: "מלך", servants: [mshartim.munach] },
    
    // --- משנה למלך ---
    { id: "tevir", name: "תביר", char: "\u059B", group: "משנה למלך", servants: [mshartim.mercha, mshartim.darga] },
    { id: "pashta", name: "פשטא", char: "\u0599", group: "משנה למלך", servants: [mshartim.mahapach] },
    { id: "zarka", name: "זרקא", char: "\u05AE", group: "משנה למלך", servants: [mshartim.munach] },
    { id: "revia", name: "רביע", char: "\u0597", group: "משנה למלך", servants: [mshartim.munach] },
    { id: "yativ", name: "יתיב", char: "\u059A", group: "משנה למלך", servants: [mshartim.munach] },
    
    // --- שלישים ---
    { id: "azla", name: "אזלא", char: "\u059C", group: "שליש", servants: [mshartim.kadma] },
    { id: "gershayim", name: "גרשיים", char: "\u059E", group: "שליש", servants: [mshartim.munach] },
    { id: "munach_legarmia", name: "מונח לגרמיה", char: "\u05A3\u05C0", group: "שליש", servants: [mshartim.munach] },
    { id: "karnei_para", name: "קרני פרה", char: "\u059F", group: "שליש", servants: [mshartim.yerachBenYomo] },
    { id: "pazer", name: "פזר", char: "\u05A1", group: "שליש", servants: [mshartim.munach] },
    { id: "telisha_gdola", name: "תלשא גדולה", char: "\u05A0", group: "שליש", servants: [mshartim.munach] }
];

const allTaamimList = [...taamim, ...Object.values(mshartim)];