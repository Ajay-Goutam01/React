import Card from './components/Card'

import React from 'react'

const App = () => {
   const users = [
  {
    id: 1,
    name: "Iron Man",
    alias: "Tony Stark",
    team: "Avengers",
    about:
      "Genius billionaire who built a powered armor suit. Uses it to protect the world from threats no one else can handle.",
    likes: 142800,
    followers: 2100000,
    following: false,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1612036781124-d28c4f00dc44?w=400&q=80",
  },
  {
    id: 2,
    name: "Spider-Man",
    alias: "Peter Parker",
    team: "Avengers",
    about:
      "Bitten by a radioactive spider, this young hero swings through NYC using wit, science, and heart to fight crime.",
    likes: 198400,
    followers: 3800000,
    following: true,
    liked: true,
    image:
      "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&q=80",
  },
  {
    id: 3,
    name: "Black Panther",
    alias: "T'Challa",
    team: "Avengers",
    about:
      "King of Wakanda and protector of his people. Enhanced by the heart-shaped herb, T'Challa commands both a nation and the battlefield.",
    likes: 167200,
    followers: 2900000,
    following: false,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80",
  },
  {
    id: 4,
    name: "Thor",
    alias: "Thor Odinson",
    team: "Avengers",
    about:
      "God of Thunder and Asgardian prince. Wields Mjolnir with the power to summon lightning and battle cosmic threats.",
    likes: 134500,
    followers: 2400000,
    following: false,
    liked: true,
    image:
      "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=400&q=80",
  },
  {
    id: 5,
    name: "Captain America",
    alias: "Steve Rogers",
    team: "Avengers",
    about:
      "A super-soldier from WWII who embodies courage, justice, and sacrifice. The moral compass of every team he is part of.",
    likes: 189300,
    followers: 3100000,
    following: true,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1624213111452-35e8d3d5cc18?w=400&q=80",
  },
  {
    id: 6,
    name: "Black Widow",
    alias: "Natasha Romanoff",
    team: "S.H.I.E.L.D.",
    about:
      "World's greatest spy, elite assassin, and founding Avenger. Her superpower is her mind and she always has a plan.",
    likes: 155000,
    followers: 2700000,
    following: false,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=400&q=80",
  },
  {
    id: 7,
    name: "Doctor Strange",
    alias: "Stephen Strange",
    team: "Sorcerers",
    about:
      "Former neurosurgeon turned Sorcerer Supreme. Safeguards Earth from magical and dimensional threats across the multiverse.",
    likes: 121000,
    followers: 1800000,
    following: true,
    liked: true,
    image:
      "https://images.unsplash.com/photo-1559163499-413811fb2344?w=400&q=80",
  },
  {
    id: 8,
    name: "Hulk",
    alias: "Bruce Banner",
    team: "Avengers",
    about:
      "A brilliant scientist whose gamma radiation accident turned him into the strongest creature on Earth — the incredible Hulk.",
    likes: 176600,
    followers: 2500000,
    following: false,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&q=80",
  },
  {
    id: 9,
    name: "Scarlet Witch",
    alias: "Wanda Maximoff",
    team: "Avengers",
    about:
      "One of the most powerful beings in existence. Able to reshape reality itself with chaos magic and probability manipulation.",
    likes: 210400,
    followers: 4200000,
    following: true,
    liked: false,
    image:
      "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=400&q=80",
  },
  {
    id: 10,
    name: "Wolverine",
    alias: "Logan",
    team: "X-Men",
    about:
      "A mutant with an adamantium skeleton, regenerative healing factor, and retractable claws. Lived through a century of conflict.",
    likes: 183700,
    followers: 3300000,
    following: false,
    liked: true,
    image:
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400&q=80",
  },
];
return (
  <div className='flex flex-wrap justify-center p-5 bg-gray-100 min-h-screen'>

    {users.map((user) => (
      <Card key={user.id} user={user} />
    ))}

  </div>
)
}


export default App
