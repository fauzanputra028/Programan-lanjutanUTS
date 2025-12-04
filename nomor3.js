const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function hitungFm(r) {
    return Math.PI * Math.pow(r, 2);
}

function hitungFh(a, b) {
    let sudut = 0.5 * (a + b);
    let hasil = 2 * Math.sin(sudut) * Math.cos(sudut);
    return hasil;
}

function hitungFn(r, a, b) {
    let hasilFm = hitungFm(r);
    let hasilFh = hitungFh(a, b);
    return hasilFh + hasilFm;
}

function main() {
    console.log("==============================================");
    console.log(" Program untuk Nim Ganjil (JavaScript) ");
    console.log("==============================================");

    rl.question("Masukkan nilai r (untuk f(m)): ", (rInput) => {
        let r = parseFloat(rInput);

        console.log("\nUntuk f(h), pastikan input a dan b dalam satuan RADIAN!");
        
        rl.question("Masukkan nilai a (radian): ", (aInput) => {
            let a = parseFloat(aInput);
            
            rl.question("Masukkan nilai b (radian): ", (bInput) => {
                let b = parseFloat(bInput);
                
                let nilaiFn = hitungFn(r, a, b);
                let nilaiFm = hitungFm(r);
                let nilaiFh = hitungFh(a, b);

                console.log("\n----HASIL ----")
                console.log(`f(m) = ${nilaiFm.toFixed(4)}`);
                console.log(`f(h) = ${nilaiFh.toFixed(4)}`);
                console.log(`f(n) = f(h) + f(m) = ${nilaiFn.toFixed(4)}`);
                console.log("-----------------------------------");

                rl.close();
            });
        });
    });
}

main();