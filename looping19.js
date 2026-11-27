const prompt = require('prompt-sync')()
let jumlahData = Number(prompt('Masukkan jumlah data : '))
let total = 0;

for(let i = 1; i <= jumlahData; i++){
  let nilai = Number(prompt('Masukkan nilai ke-' + i + '; '));
  total = total + nilai;
}

let rataRata = total / jumlahData

console.log('jumlah nilai: ' + total);
console.log('Rata-rata nilai: ' + rataRata);