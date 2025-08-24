function largestprefix(){
    // declaration
 t=parseInt(prompt("donnez la taille du tableau"),10);

let array=[];
if(t<=0 || isNaN(t)){
    console.log("veuillez entrer une taille valide");
    return array;
}

// remplissage
for(let i=0;i<t;i++){
    let value=prompt("donnez un cararctere ");
    if(value){
        array.push(value);
    }
}


let prefix = "";
for (let i = 0; i < array.length; i++) {
    if (array[i] === array[0]) {
        prefix += array[i] + " ";
    } else {
        break;
    }
}
console.log("le plus grand préfixe commun est:", prefix);
return array;
}