function rumusPertama(n, x) {
    let term2 = (n * x) / 1;
    let term3 = (n * (n - 1) * Math.pow(x, 2)) / 2;
    let hasil = 1 + term2 + term3;
    return hasil
}
module.exports = { rumusPertama };