type _User = {
    name: string
    id: number
    isActive: boolean
}

type Admin = {
    name: string
    id: number
    isActive: boolean
    role: string
}

let mohit: _User | Admin = { name: "mohit", id: 23, isActive: true}

let random: string | number = "44"


function getDbId( id: number | string){
    //making API calls
    console.log(`DB id is ${id}`)
}

function getId(id: number | string){
    if( typeof id === "string"){
        id.toLocaleLowerCase()
    }
}

const data: (string | number | boolean )[] = ["1",34, true]

let seatAllotment: "aisle" | "window" | "middle"

seatAllotment = "aisle"
seatAllotment = "crew"

