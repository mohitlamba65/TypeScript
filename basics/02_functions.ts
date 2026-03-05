
function addTwo(num: number):number{
    return num+2;
    // return "hello"
}

function getUpper(val: string){
    return val.toUpperCase()

}

function signUp(name: string,email:string,password:string, isPaid: boolean){

}

let loginUser = (name: string, email: string, isPaid:boolean=false)=>{}

// suiggly lines tell error that hey your arugument is not matching with the parameter type
addTwo("5")
getUpper("now")
signUp(1,2,3)
loginUser("Mohit","mohit@dev.com")

const heroes = ["Thor","SpiderMan","IronMan","Hulk"]

const getHero = (s:string):string=>{
    return ""
}

heroes.map( hero =>{
    return `hero is ${hero}`
})

function consoleError(errmsg: string):void{
    console.log(errmsg);
}

function handleError(errmsg: string): never{
    throw new Error(errmsg);
}
export {}