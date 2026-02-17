import Card from './components/Card'
import React from 'react'

const App = () => {
  const users = [
    {
      fullName: "Tony Stark",
      title: "Iron Man",
      profile: "https://images.unsplash.com/photo-1657558045738-21507cf53606?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      coverImage: "https://images.unsplash.com/photo-1634656833509-b997bde2ba70?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      likesCount: 12500,
      postCount: 245,
      viewCount: 560000,
      followed: true
    },
    {
      fullName: "Steve Rogers",
      title: "Captain America",
      profile: "https://images.unsplash.com/photo-1626278664285-f796b9ee7806?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      coverImage: "https://images.unsplash.com/photo-1626278664285-f796b9ee7806?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      likesCount: 9800,
      postCount: 190,
      viewCount: 420000,
      followed: false
    },
    {
      fullName: "Thor Odinson",
      title: "Thor",
      profile: "https://images.pexels.com/photos/10682514/pexels-photo-10682514.jpeg",
      coverImage: "https://images.pexels.com/photos/13032492/pexels-photo-13032492.jpeg",
      likesCount: 15000,
      postCount: 210,
      viewCount: 610000,
      followed: true
    },
    {
      fullName: "Bruce Banner",
      title: "Hulk",
      profile: "https://images.unsplash.com/photo-1657558045738-21507cf53606?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      coverImage: "https://images.pexels.com/photos/25000648/pexels-photo-25000648.jpeg",
      likesCount: 8700,
      postCount: 160,
      viewCount: 350000,
      followed: false
    },
    {
      fullName: "Natasha Romanoff",
      title: "Black Widow",
      profile: "https://images.pexels.com/photos/3019613/pexels-photo-3019613.jpeg",
      coverImage: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg",
      likesCount: 11200,
      postCount: 200,
      viewCount: 480000,
      followed: true
    },
    {
      fullName: "Peter Parker",
      title: "Spider-Man",
      profile: "https://images.pexels.com/photos/11142424/pexels-photo-11142424.jpeg",
      coverImage: "https://images.pexels.com/photos/10392443/pexels-photo-10392443.jpeg",
      likesCount: 18000,
      postCount: 310,
      viewCount: 720000,
      followed: true
    }
  ];




  return (
    <div className="flex flex-wrap justify-center gap-4 p-4">
      {users.map((user, index) => (
        <Card key={index} user={user} />
      ))}
    </div>
  )
}

export default App
