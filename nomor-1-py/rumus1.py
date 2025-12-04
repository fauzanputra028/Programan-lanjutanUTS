def rumuspertama(n, x):
    term2 = (n * x) / 1
    term3 = (n * (n - 1) * (x ** 2)) / 2
    hasilPertama = 1 + term2 + term3
    return hasilPertama