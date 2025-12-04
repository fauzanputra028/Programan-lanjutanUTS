def normalisasi(data):
    min_val = min(data)
    max_val = max(data)
    selisih = max_val - min_val
    return [round((x - min_val) / selisih, 2) for x in data]

tinggi_badan = [150, 152, 155, 158, 160, 162, 165, 168, 170, 172]
hasil = normalisasi(tinggi_badan)

print("Tinggi_badan", tinggi_badan)
print("Hasil Normalisasi", hasil)