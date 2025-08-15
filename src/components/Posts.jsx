import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [posts,setPosts] = useState(postData);
  console.log(posts);
  
  const handlingClick = (action,id) => {
    let addValue = 0;
    switch (action) {
      case "like":
        addValue = 1;
        break;
      case "dislike":
        addValue = -1;
        break;
      default:
        addValue = 0;
    }
    const newPosts = [...posts];
    for (let post of newPosts) {
      if (post.id === id && !(addValue===-1&&post.likes===0)) {post.likes+=addValue}
    }
    setPosts(newPosts)
    }

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {posts.map((item,index)=>(
          <div class="post-item" key={item.id}>
            <div class="post-header">
              <h2>{item.title}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{item.likes}</span>
              </div>
            </div>
            <p class="post-content">
              {item.content}
            </p>
            <div class="post-actions">
              <button class="like-button" onClick={()=>handlingClick("like",item.id)}>Like</button>
              <button class="dislike-button" onClick={()=>handlingClick("dislike",item.id)}>Dislike</button>
            </div>
          </div>
        ))}

        {/* <div class="post-item">
          <div class="post-header">
            <h2>Post Title #1</h2>
            <div class="post-social-media-stats">
              <span class="stats-topic">Likes: </span>
              <span class="post-likes">10</span>
            </div>
          </div>
          <p class="post-content">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
            vel turpis vestibulum, aliquet ipsum vitae, auctor risus. Morbi
            tincidunt, leo non molestie consectetur, elit libero faucibus
            tellus, sed fringilla tortor libero sit amet odio. Maecenas sed ante
            condimentum mauris euismod pellentesque eu eu justo...
          </p>
          <div class="post-actions">
            <button class="like-button">Like</button>
            <button class="dislike-button">Dislike</button>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default Posts;
