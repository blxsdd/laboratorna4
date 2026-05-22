let str = "Доброго дня! Я хотів би замовити ці джинси. Де я можу це зробити?";

function strikeStr(str) {

    let words = str.split(" ");

    return words.slice(0, 2).join(" ") + "\n" + words.slice(2, 8).join(" ") + "\n" + words.slice(8).join(" ");
}

console.log(strikeStr(str));