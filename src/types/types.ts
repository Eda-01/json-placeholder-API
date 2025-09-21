export interface UserTypes {
    id: number;
    name: string;
}

export interface UserDetailTypes {
    id: number; 
    name: string;   
    email: string;
    username: string;
    
} 


export interface UserPostTypes {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface UserAlbumTypes {
    userId: number;
    id: number;
    title: string;
}

export interface UserTodoTypes {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}