export interface User {
    firstName:string
    lastName:string
    username:string
    password:string

}

export interface LoginUser{
    username:string
    password:string
}

export interface Account extends User{
    id:number
    isAccountPrivate:boolean
    followers: Account[]
    followings: Account[]
    avatar:string
    bio:string
    posts: []
    

}

export interface Context{
    user:Account
    setUser:(user:Account)=>void
}

export interface NavItem{
    to:string
    label:string
    icon:string
}