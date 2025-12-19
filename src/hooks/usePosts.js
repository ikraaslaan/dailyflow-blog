import { useState, useEffect } from 'react';
import { PostService } from '../services/PostService';

export const usePosts = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const data = PostService.getAllPosts();
        setPosts(data);
    }, []);

    return { posts };
};