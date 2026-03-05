interface User {
    name: string,
    email: string,
    isActive: boolean,
    googleId?: string
    startTrail(): string,
    getCoupon(couponName: string, value: number): number
}

const mohit: User = {
    name: "Mohit",
    email: "ml@gmail.com",
    isActive: true,
    startTrail: () => "Trail started",
    getCoupon: (name: "mohit", value: 10) => 10,
    gitHubToken: "git@123"
}

interface User{
    gitHubToken: string
}

interface Admin extends User{
    role: "admin" | "ta" | "learner"
}