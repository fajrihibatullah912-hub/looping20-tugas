const prompt = require('prompt-sync')()
let jumlah = Number(prompt('Masukkan jumlah perkalian: '))

let header = '*\t';
for(let i = 1; i <= jumlah; i++){
    header += i + '\t';
}
console.log(header)

for(let baris = 1; baris <= jumlah; baris++){
    let hasilBaris = baris + '\t';

    for(let kolom = 1; kolom <= jumlah; kolom++){
        hasilBaris += (baris * kolom) + '\t';
    }
    console.log(hasilBaris)
}