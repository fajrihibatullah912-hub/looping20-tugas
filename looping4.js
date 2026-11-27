let baris = '';
let jumlah = 0;
for(let i = 1; i <= 5; i++){
    baris += i + ' ';
    baris += i == 5 ? '= ' : '+ ';
    jumlah += i;
}
 console.log(`${baris} ${jumlah}`)