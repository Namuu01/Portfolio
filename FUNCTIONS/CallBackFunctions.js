// passing the functions in terms of arguments is called callback functions
// we use the keyword CallBack 

function calculate(a,b){
    //unimplemented empty function 
}
function calculate1(a,b,callback){
    let Result = a+b;
    callback(Result)
}
calculate1 (10,20,function(output){ 
    console.log("Result is:", output)
})