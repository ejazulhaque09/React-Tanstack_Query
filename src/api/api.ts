export const fetchPosts = async () => {
    const response = await fetch('http://localhost:3000/posts')
    const postData = await response.json();
    return postData;
}

