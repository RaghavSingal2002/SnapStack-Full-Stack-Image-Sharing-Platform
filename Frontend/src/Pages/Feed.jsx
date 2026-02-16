import React, {useState, useEffect}from "react";
import axios from "axios";

const Feed = () =>{
    const [posts, setPosts] = useState([
        {
        _id: 1,
        image: "https://media.istockphoto.com/id/1172427455/photo/beautiful-sunset-over-the-tropical-sea.jpg?s=612x612&w=0&k=20&c=i3R3cbE94hdu6PRWT7cQBStY_wknVzl2pFCjQppzTBg=",
        caption: "Beautiful sunset!",
        }
    ]);

    useEffect(() => {

        axios.get("http://localhost:3000/posts")
        .then((res) => {
            setPosts(res.data.posts)
        })
    },[])

    return(
        <section className="feed-section">
            {
                posts.length > 0 ? (
                    posts.map((post) => (
                        <div key={post._id} className="post-card">
                            <img src={post.image} alt="Post" className="post-image" />
                            <p className="post-caption">{post.caption}</p>
                        </div>
                    ))
                ) : (
                    <p>No posts available.</p>
                )
            }
        </section>
    )
}

export default Feed;    