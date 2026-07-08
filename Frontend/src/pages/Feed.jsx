import React,{useState} from 'react'

const Feed=()=>{

    const[posts,setPosts]=useState([
        {
            _id:"1",
            image:"https://ik.imagekit.io/sameera1408/image_LcxD3BSsV.jpg?updatedAt=1783499513618",
            caption:"my krishna "
        }
    ])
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