function test(){
    const x=3;
    console.log(x); //True
}
test();

//Error
function test(){
    if(true){
        const a=100;
    }
    console.log(a); // Error
}
test();