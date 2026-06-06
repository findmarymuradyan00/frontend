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
    followers: Follower[]
    followings: Following[]
    avatar:string
    bio:string
    posts: Post[]
}
export interface Follower {
    sender: Account
}
export interface Following {
    reciever:Account
}
export interface FollowRequest{
    id:number
    sender:Account
}
export interface RequestAccount {
    id:number 
    username:string
    avatar:string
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
export interface Post {
    id:number
    title:string
    description:string
    postImage:string
}