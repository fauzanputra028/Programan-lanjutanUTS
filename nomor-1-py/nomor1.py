from rumus1 import rumuspertama
from rumus2 import rumuskedua

while True:
    print("\nPilih Menu: ")
    print("1. Rumus Pertama")
    print("2. Rumus Kedua")
    print("3. Keluar")

    pilihan = input("pilih angka 1 -3: ")

    if pilihan == "1":
        n = float(input("Masukan nilai n:"))
        x = float(input("Masukan nilai x:"))
        hasil_akhir = rumuspertama(n, x)
        print(f"Hasil perhitungan: {hasil_akhir}")
    
    elif pilihan == "2":
        a = float(input("Masukan nilai a: "))
        b = float(input("Masukan nilai B: "))
        hasil_akhir = rumuskedua(a, b)
        print(f"Hasil perhitungan: {hasil_akhir}")
    
    elif pilihan == "3":
        print("Program selesai")
        break
    
    else:
        print("Masukan Pilihan yang sesuai")
