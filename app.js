// ============================================================
// 101.Funksiya butun son qabul qilsa, 1dan ushbu butun
// son gacha bo’lgan sonlar yig’indisini qaytarsin.
// Namuna:
// namuna(3) 6
// //1+2+3=6
// namuna(10) 55
// //1+2+3+...+10=55
// namuna(7) 28
// //1+2+3+...+7=28


function namuna(n) {
    return (n * (n + 1)) / 2;
}

console.log(namuna(3));
console.log(namuna(10));
console.log(namuna(7));


// ============================================================
// 102.Funskiya son va object qabul qiladi. Objectni ichida min va
// max degan propertilar mavjud. Agar ushbu son min va maxni
// oralig’ida bo’lsa funksiya true qaytarsin,aks holda false
// Namuna:
// Namuna(4,{min:0,max:5}) true
// Namuna(4,{min:4,max:5}) true
// Namuna(4,{min:6,max:10}) false
// Namuna(5,{min:5,max:5}) true


function soon(son, oraliq) {
    return son >= oraliq.min && son <= oraliq.max;
}

console.log(soon(4, { min: 0, max: 5 }));
console.log(soon(4, { min: 4, max: 5 }));
console.log(soon(4, { min: 6, max: 10 }));
console.log(soon(5, { min: 5, max: 5 }));


// ============================================================
// 103.Funksiya son qabul qiladi, agar ushbu sonni kvadratga
// ko’tarsak,ushbu natijaning oxirigi qiymati sonning o’ziga teng
// bo’lsa funksiya true qaytarsin,aks holda false.
// Namuna:
// Namuna(1) true
// Namuna(3) false
// //3^2=9
// Namuna(6) true
// //6^2=36(endswith6)
// Namuna(95) false
// //95^2=9025 (doesnotendwith95)


function qiymat(son) {
    return String(son ** 2).endsWith(String(son));
}

console.log(qiymat(1));
console.log(qiymat(3));
console.log(qiymat(6));
console.log(qiymat(95));


// ============================================================
// 104.Funksiya massiv qabul qiladi. Funksiya massivning elementlari
// ga o’sha elementning indexini qo’shgan holda yangi
// massiv qaytarsin.
// Namuna:
// Namuna([0,0,0,0,0]) [0,1,2,3,4]
// // Namuna([1,2,3,4,5]) [1,3,5,7,9]
// // Namuna([5,4,3,2,1]) [5,5,5,5,5]   


function massiv(arr) {
    return arr.map((element, index) => element + index);
}

console.log(massiv([0, 0, 0, 0, 0]));
console.log(massiv([1, 2, 3, 4, 5]));
console.log(massiv([5, 4, 3, 2, 1]));


// ============================================================
// 105.Funksiya ichimliklarmassiviniqabul qiladi. Funksiya
// ichida shakari yo’q ichimliklarini ginaqaytarishi kerak. Ichida
// shakari bor ichimliklar ro’yxati:
// cola,fanta
// Namuna:
// Namuna(["fanta","cola","water"]) ["water"]
// Namuna(["fanta","cola"]) []
// Namuna(["lemonade","beer","water"]) ["lemonade",
// "beer","water"]


function shakar(ichimliklar) {
    return ichimliklar.filter(
        ichimlik => ichimlik !== "cola" && ichimlik !== "fanta"
    );
}

console.log(shakar(["fanta", "cola", "water"]));
console.log(shakar(["fanta", "cola"]));
console.log(shakar(["lemonade", "beer", "water"]));


// ============================================================
// 106.Funksiya son qabul qilsa,Funksiya ushbu sonda nechta
// raqam borligini qaytarsin.
// Namuna:
// Namuna(123) 3
// // Namuna(56) 2
// Namuna(7154) 4
// Namuna(61217311514) 11
// Namuna(0) 1


function raqam(son) {
    return String(Math.abs(son)).length;
}

console.log(raqam(123));
console.log(raqam(56));
console.log(raqam(7154));
console.log(raqam(61217311514));
console.log(raqam(0));


// ============================================================
// 107.Funksiya son qabul qilsa,ushbu funksiya sonning raqamlari
// o’rni istalgancha almashtirib eng katta hosil bo’lishi mumkin
// bo’lgan sonni qaytarsin.
// Namuna:
// Namuna(123) 321
// Namuna("001") 100
// Namuna(999) 999
// Namuna(784) 874


function orni(son) {
    return Number(String(son).split("").sort((a, b) => b - a).join(""));
}

console.log(orni(123));
console.log(orni("001"));
console.log(orni(999));
console.log(orni(784));


// ============================================================
// 108.Funksiya 2ta sonlar oralig’ini qabul qiladi.Funksiya ushbu
// oraliqdan bironta random son qaytarsin.
// Namuna:
// Namuna(5,9) 7
// Namuna(5,9) 9
// Namuna(5,9) 5


function oraliq(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(oraliq(5, 9));


// ============================================================
// 109.Funksiyasonqabulqiladi.Ushbufunksiyaushbusonnaris
// sistiksonbo’lsatrueqaytarsin,aksholdafalse.Narissistikson
// deganisonningharbirraqaminisonninguzunligimiqdorida
// darajagako’taribqo’shibchiqilgandao’zigatengbo’lganson.
// Namuna:
// Namuna(153) true
// //1^3+5^3+ 3^3=1+125+27=153
// Namuna(370) true
// Namuna(1652) false


function namu(son) {
    const raqamlar = String(son).split("");
    const daraja = raqamlar.length;

    const yigindi = raqamlar.reduce(
        (sum, raqam) => sum + Number(raqam) ** daraja,
        0
    );

    return yigindi === son;
}

console.log(namu(153));
console.log(namu(370));
console.log(namu(1652));


// ============================================================
// 110.Funksiya string qabul qiladi.Funksiya ushbu stringda
// nechtakattaharfishtiroketganinqaytarsin.
// Namuna:
// Namuna("fvLzpxmgXSDrobbgMVrc") 6
// Namuna("JMZWCneOTFLWYwBWxyFw") 14
// Namuna("mqeytbbjwqemcdrdsyvq") 0


function harf(str) {
    if (typeof str !== "string") {
        return 0;
    }

    let son = 0;

    for (const belgi of str) {
        if (belgi >= "A" && belgi <= "Z") {
            son++;
        }
    }

    return son;
}

console.log(harf("fvLzpxmgXSDrobbgMVrc")); // 6
console.log(harf("JMZWCneOTFLWYwBWxyFw")); // 14
console.log(harf("mqeytbbjwqemcdrdsyvq")); // 0

// ============================================================