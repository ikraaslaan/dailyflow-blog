import { BLOG_POSTS } from '../data/posts';

// İleride API'ye geçilirse sadece burası değişecek
export const PostService = {
    getAllPosts: () => {
        return BLOG_POSTS;
    },
    getPostById: (id) => {
        return BLOG_POSTS.find(post => post.id === id);
    }
};