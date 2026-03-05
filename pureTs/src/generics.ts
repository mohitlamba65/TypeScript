const score: Array<number>=[]
const names: Array<string>=[]

function identityOne(arg: number | boolean): number | boolean{
    return arg;
}

function identitytwo(arg: any):any{
    return arg;
}

function identitythree<Type>(arg:Type):Type{
    return arg;
}

identitythree("3")

function identityfour<T>(arg:T):T{
    return arg;
}

interface Bottle{
    type: number,
    brand: string
}

identityfour<Bottle>({type:1,brand:"ml"})


function getSearchProducts<T>(products: T[]): T|undefined {
    const myIndex = 3;
    return products[myIndex];
}

const getProducts = <T>(products: T[]):T|undefined =>{
    return products[4];
}

interface Database{
    connection: string,
    username: string,
    password: string
}
function anotherFunction<T,U extends Database>(val1:T, val2:U): object{
    return{
        val1,
        val2
    }
}

anotherFunction(3,{connection:"",username:"",password:""});

interface Quiz{
    name: string,
    type: string
}

interface Course{
    name: string,
    author: string,
    subject: string
}

class Sellable<T>{
    public cart: T[] = [];
    
    addToCart(product: T){
        this.cart.push(product);
    }
}