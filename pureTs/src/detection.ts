
function provideId(id:string | null){   
    if(!id){
        console.log("No id provided");
        return;
    }
    return id;
}

function detectType(val: number | string){
    if(typeof val==="string"){
        return val.toLocaleLowerCase();
    }
    return val++;
}