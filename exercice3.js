let char=parseInt(prompt("donner un charactere"));

 char=char.lowwerCase();
 let cptc=0;
 let a =0;
 let b=0;
 let cpta=0;
let cons="qwrtpsdfghjklzxcvbnm";
let voy="euioay";
for(let i=0;i<=char.length-1;i++){
    if(char[i]==cons[a]){
cptc++;
    
}else if(char[a]==voy[b]){
    cpta++;
}
a++;
b++;
console.log(`le nombre des consonnes du mot${char} est ${cptc} et le nomre des voyelles est ${cpta}`);

}