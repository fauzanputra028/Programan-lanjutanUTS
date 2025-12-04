const readline = require('readline');
const { rumusPertama } = require('./rumus1');
const { rumusKedua } = require('./rumus2'); 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function input(pertanyaan) {
    return new Promise((resolve) => {
        rl.question(pertanyaan, (jawaban) => {
            resolve(jawaban);
        });
    });
}

async function pilihan() {
    while (true) {
        console.log("\n--- Pilih Menu ---");
        console.log("1. Rumus Pertama");
        console.log("2. Rumus Kedua");
        console.log("3. Keluar");
        
        const pilihan = await input("Pilih angka 1 - 3: ");

        if (pilihan === "1") {
            const n = parseFloat(await input("Masukan nilai n: "));
            const x = parseFloat(await input("Masukan nilai x: "));
            
            const hasil = rumusPertama(n, x);
            console.log(`Hasil perhitungan: ${hasil}`);

        } else if (pilihan === "2") {
            const a = parseFloat(await input("Masukan nilai a: "));
            const b = parseFloat(await input("Masukan nilai b: "));
            
            const hasil = rumusKedua(a, b);
            console.log(`Hasil perhitungan: ${hasil}`);

        } else if (pilihan === "3") {
            console.log("Program selesai");
            rl.close();
            process.exit(0);
            
        } else {
            console.log("Masukan Pilihan yang sesuai");
        }
    }
}
pilihan();