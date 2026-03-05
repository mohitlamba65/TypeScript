
function createUser({name:string, email:string,  isActive:boolean=false}){}

createUser({
    name:"mohit",
    email:"mohit@dev"
});

function createCourse():{name:string, isPaid:boolean}{
    return {name:"Java Spring Boot", isPaid:true};
}

type User={
    readonly _id : number
    name: string
    email: string
    isActive: boolean
    creditCardDetails?: number
}

function createNewUser(user: User):User{
    return {_id:NaN ,name:"", email:"", isActive:false}
}

createNewUser({_id:23,name:"mohit", email:"mohit@google.com", isActive:false})

let myUser: User ={
    _id: 1234,
    name: "someone",
    email: "someone@google.com",
    isActive: true
}

