let baris = 6
for(let i = 1; i <= baris; i++){
    let s = '';
    for(let j = 0; j <= baris - 1 - i; j++){
        s += ' ';
    }
    for(let j = 1; j < i; j++ ){
        s += '* ';
    }
    console.log(s)
}

let b = 6 
for(let i = 3; i <= b; i++){
    let s = '';
    for(let j = 10; j <= b + 1 + i; j++ ){
        s += ' ';
    }
    for(let j = 6; j >= i; j-- ){
        s += '* ';
    }
    console.log(s)
}