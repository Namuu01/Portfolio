function square(x){
    return function(y){  // anonymous function initiatialized using sq below
        return x*y;
    };
}
// this let is used to store the function y, x is already sored in th econsole.log
let sq = square(2)
console.log(sq(2))

// if we dont give a value to sq it stores it as NAN (not a number). NAN*2=NAN
