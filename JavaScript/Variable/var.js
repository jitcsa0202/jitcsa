var a = 2;
function test() {
    console.log(a); // 2
}
test();
console.log(a); // 2


function test(){
    var b=3;
    console.log(b); //True
}
test();
console.log(b); //Error

//True
function test(){
    if(true){
        var c=4;
    }
    console.log(c); // 4
}
test();

