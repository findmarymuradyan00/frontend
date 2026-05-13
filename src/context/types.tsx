export interface User{
    id:number
    name:string
    age:number
    salary:number 
    
}

export interface Context{
    users:User[]
    addUser:(data:User)=>void
    deleteUser:(id:number)=>void
    salaryUp:(id:number)=>void
    salaryDown:(id:number)=>void
}