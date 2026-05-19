export interface Comment {
    id: number;
    name: string;
    rating: number;
    text: string;
}
export interface Product{
    id:number
    title:string
    author:string
     photo:string
    price:number
    comments: Comment []
}

