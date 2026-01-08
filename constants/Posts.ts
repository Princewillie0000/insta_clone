export interface PostType {
    id: string,
    messages: string,
    images: string,
    likes: number,
    postedAt: string,
    video: string,

    user: {
        id: string,
        avatar_url: string,
        username: string,
        image_url: string
    }
}