import math

def hitung_fm(r):
    return math.pi * (r ** 2)

def hitung_fh(a, b):
    sudut = 0.5 * (a + b)
    hasil = 2 * math.sin(sudut) * math.cos(sudut)
    return hasil

def hitung_fn(r, a, b):
    hasil_fm = hitung_fm(r)
    hasil_fh = hitung_fh(a, b)
    return hasil_fh + hasil_fm

def main():
    print("==============================================")
    print(" Program untuk Nim Ganjil (Paython) ")
    print("==============================================")
    
    r_input = input("Masukkan nilai r (untuk f(m)): ")
    r = float(r_input)
    
    print("\nUntuk f(h), pastikan input a dan b dalam satuan RADIAN!")
    a_input = input("Masukkan nilai a (radian): ")
    b_input = input("Masukkan nilai b (radian): ")
    a = float(a_input)
    b = float(b_input)
    
    nilai_fn = hitung_fn(r, a, b)
    nilai_fm = hitung_fm(r)
    nilai_fh = hitung_fh(a, b)
    
    print("\n----HASIL ----")
    print(f"f(m) = {nilai_fm:.4f}")
    print(f"f(h) = {nilai_fh:.4f}")
    print(f"f(n) = f(h) + f(m) = {nilai_fn:.4f}")
    print("-----------------------------------")
    
main()