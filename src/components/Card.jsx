import React from 'react'

const Card = (props) => {
    return (
        <div>

            <div className="card relative w-70 h-100 p-3 text-center bg-red flex flex-col border-transparent shadow-lg rounded-lg">
                <div className="relative">

                    {/* Cover Image */}
                    <img
                        className="h-35 w-full object-cover rounded-lg"
                        src={props.user.coverImage}
                        alt=""
                    />

                    {/* Profile Image */}
                    <img
                        className="h-24 w-24 rounded-full border-4 border-white absolute -bottom-12 left-1/2 -translate-x-1/2"
                        src={props.user.profile}
                        alt=""
                    />

                </div>

                <h1 className='text-xl font-[650] mt-14'>{props.user.fullName}</h1>
                <h3 className='font-[400]'>{props.user.title}</h3>

                <div className="social-count text-center flex gap-7 pl-9 mt-4 justify-space-between outline outline-1 outline-gray-300 p-3 rounded-lg bg-oklch(92.8% 0.006 264.531) shadow-lg">
                    <div className="likes">
                        <h2 className='font-[650]'>{props.user.likesCount}</h2>
                        <h3>Likes</h3>
                    </div>
                    <div className="posts">
                        <h2 className='font-[650]'>{props.user.postCount}</h2>
                        <h3>Posts</h3>
                    </div>
                    <div className="views">
                        <h2 className='font-[650]'>{props.user.viewCount}</h2>
                        <h3>Views</h3>
                    </div>

                </div>

                {/* <div className="icons">

                </div> */}

            </div>


        </div>
    )
}

export default Card
