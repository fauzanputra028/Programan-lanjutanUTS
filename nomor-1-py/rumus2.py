import math

def rumuskedua(a,b):
    sudut = 0.5 * (a + b)
    hasilKedua = 2 * math.sin(sudut) * math.cos(sudut)
    return hasilKedua