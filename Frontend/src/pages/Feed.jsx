import React,{useState,useEffect} from 'react'
import axios from 'axios'
const Feed=()=>{

    const[posts,setPosts]=useState([
        {
            _id:"1",
            image:"https://ik.imagekit.io/sameera1408/image_LcxD3BSsV.jpg?updatedAt=1783499513618",
            caption:"my krishna "
        }
    ])

    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setPosts(res.data.posts)
        })
    },[])

    return (
        <section className='feed-section'>
            {
            posts.length>0?(
                posts.map((post)=>(
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption}></img>
                        <p>{post.caption}</p>
                    </div>
                ))
            ):(
                <h1>No Posts Available</h1>
            )    
            }
        </section>
    )
}
export default Feed;