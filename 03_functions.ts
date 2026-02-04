//1. Call Signature :defines the parameter types and return type of a function

//typescript can infer the return type of a function
const add = (a:number, b:number) => a+b;

console.log(add(1,3))

//defining types via call signature
type Add = (a:number, b:number) => number; // Allows defining the function type without defining the function itself

const add_2: Add = (a,b) => a+b; //typescript infers the type from the call signature
console.log(add_2(1,3))


//2.Overloading : allows a function to have multiple signatures

type Add_Overloaded = {
    (a:number, b:number): number;
    (a:number, b:string): string;
}

const add_overloaded: Add_Overloaded = (a,b) => {
    if(typeof a === 'number' && typeof b === 'number') {
        return a+b;
    } else if (typeof b === 'string') {
        return a;
    }
}

//realstic use cases of overloading : in nextjs we can send a string or a custom class to the page component and the page component will handle it accordingly
type Config = {
    url: string;
    method: 'GET' | 'POST';
    data?: string;
}

type PushConfig = {
    (path: string): void;
    (config: Config): void;
}

const push: PushConfig = (config) => {
    if(typeof config === 'string') {
        console.log(`Doing some string operation with ${config}`);
    } else {
        console.log(`Doing some config operation with ${config.url} and ${config.method}`);
    }
}

// you can overload the function to take different number of parameters
type OverloadedFunction = {
    (a:number, b:number): number;
    (a:number, b:number, c:number): number;
}

const overloaded: OverloadedFunction = (a,b,c?) => {
    if(c) {
        return a+b+c;
    }
    return a+b;
}

//3. Generics : allows a function to take a generic type parameter
//we can use generics to define call signatures that can be used with different types
type GenericFunction = {
    <T>(arr: T[]): T;
}

const arrPrinter: GenericFunction = (arr) => {
    arr.forEach(item => console.log(item));
    return arr[0];
}

arrPrinter([1,2,3]);
arrPrinter(['Hello', 'World']);
arrPrinter([true, false]);
arrPrinter([1,2, true, "hello"]);