    function checkSpam(str) {
        str = str.toLowerCase();

        if (str.includes("росі")) {
            return true;
        } else if (str.includes("ххх")) {
            return true;
        } else {
            return false;
        }
    }

console.log(checkSpam("поїхати до росії"));
console.log(checkSpam("ХХХ"));
console.log(checkSpam("привіт"));