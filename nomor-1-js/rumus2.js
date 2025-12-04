function rumusKedua(a, b) {
    let sudut = 0.5 * (a + b);
    let hasil = 2 * Math.sin(sudut) * Math.cos(sudut);
    return hasil
}
module.exports = { rumusKedua };