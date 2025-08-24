let num=parseInt(prompt("donner un nombre"),10);
for(let i=0;i<=num;i++){
    if((i%3)==0){
        console.log("clap");
    }else if((i%5)==0){
        console.log("snap");
    }else if(((i%5)==0) && ((num%3)==0) ){
        console.log("clapsnap");
    }else{
        console.log(i);
    }

    }
