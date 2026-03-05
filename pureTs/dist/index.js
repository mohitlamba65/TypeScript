"use strict";
// class User {
//     public email:string;
//     public password:string;
//     private city:string = "delhi"
//     constructor(email: string, password: string){
//         this.email = email;
//         this.password = password;
//     }
// }
// shortcut
// if i put access modifiers in the constructor then 
// i don't need to set the values of variblea usin 'this' i.e no need of thi.email = email
class User {
    email;
    password;
    city;
    _courseCount = 1;
    constructor(email, password, city = "delhi") {
        this.email = email;
        this.password = password;
        this.city = city;
        // this.email = email;
        // this.password = password;
    }
    get courseCount() {
        return this._courseCount;
    }
    set courseCount(courseNum) {
        if (courseNum <= 1) {
            throw new Error("Course count should be greater than 1");
        }
        this._courseCount = courseNum;
    }
}
class SubUser extends User {
    isFamily = true;
    changeCourseCount() {
        this._courseCount = 5;
    }
}
const mohit = new User("ml@gmail.com", "1234");
//# sourceMappingURL=index.js.map