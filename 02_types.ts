

//type을 모를때 : unknown
let a: unknown 

let b = 1;
// a+b; //error

if(typeof a === 'number') {
    a+b; //ok
}

if (typeof a === 'string') {
    a.toUpperCase(); //ok
}


//never : 
function neverFunction(name:string|number) {
    if(typeof name === 'string') {
        return name.toUpperCase();
    } else if (typeof name === 'number') {
        return name.toFixed(2);
    } else {
        return neverFunction(name);
    }
    return neverFunction(name);
}

//void : 함수가 종료되지 않을 때
function voidReturn(): void {
    return undefined;
}