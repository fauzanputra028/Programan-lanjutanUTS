function normalisasi(data) {
    const min_val = Math.min(...data);
    const max_val = Math.max(...data);
    const selisih = max_val - min_val;

    return data.map(x => {
        let hasil = (x - min_val) / selisih;
        return Number(hasil.toFixed(2));
    });
}

const tinggi_badan = [150, 152, 155, 158, 160, 162, 165, 168, 170, 172];
const hasil = normalisasi(tinggi_badan);

console.log("Tinggi badan     :", tinggi_badan);
console.log("Hasil Normalisasi:", hasil);