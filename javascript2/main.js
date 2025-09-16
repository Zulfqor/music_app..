// fetch('https://jsonplaceholder.typicode.com/users')
//     .then(response => response.json())
//     .then(json => console.log(json))
// async function FetchUsers() {
//     try{
//         const respose = await fetch('https://dummyjson.som/users')
//         const data = await Response.json()


//         console.log(data);

//         const usersContainer = document.getElementById("users")
//         data.users.forEach(users =>{
//             const card = document.createElement("div")
//             card.style.width = "250px"
//             card.style.height = "250px"
//             card.style.backgroundColor = "Lightblue"
//             card.style.margin = "10px"
//             card.style.padding = "10px"
//             card.innerHTML = `
//             <img src="${users.img}" width="100" height="100" />
//             <h3>${users.firstName} ${users.lastName}</h3>
//             <p>${users.email}</p>
//             `
//             usersContainer.appendChild(card)
//         })




//     }
//     catch(error){
//         console.log(error)
//     }
// }
// FetchUsers()




// let users_container = document.querySelector(".users_container")
// const FetchData = () => {
//     fetch('https://dummyjson.com/users')
//         .then(res => res.json())
//         .then(data => {
//             data.users.map((v) => {
//                 let users = document.createElement('div')
//                 users.innerHTML = `<div class="flex justify-between items-center"><div class = "flex items-center"><img class = "rounded-[600px] w-[50px]" src="${v.image}" alt=""><p>${v.firstName}</p><p>${v.lastName}</p></div><div class ="flex flex-col items-center"><p>${v.email}</p></div><div class = "flex items-center gap-[20px] "><p>${v.age}</p><p>${v.ein}</p></div></div>`


//                 users_container.appendChild(users)
//             })
//         }
//         )
// }

// FetchData()




// let form = document.querySelector('form')
// let result = document.querySelector('.result')

// const SearchUser = () => {
//     fetch(`https://api.nationalize.io/?name=${form[0].value}`)
//     .then(res => res.json())
//     .then(data => {
//         result.innerHTML += `<div class="flex flex-col gap-[5px] "> <p><b>Имя:</b> ${data.name}</p ${data.country.map(c => `<p>Страна: ${c.country_id}, вероятность: ${(c.probability * 100).toFixed(2)}%</p>`).join('')} </div>  `
//     })
// }

// form[1].addEventListener('click', () => {
//     SearchUser()
// })



const CACHE_NAME = "music-app-v2";
let baza = [
    {
        id: 1,
        artistImg: "./data/artist/macan.jpg",
        artistName :"Macan",
        title: "Останься образом",
        music: "./data/music/MACAN - Останься образом (official video).mp3"
    }
    , {
        id: 2,
        artistImg: "./data/artist/Macanxcho.jpg",
        artistName :"Macan Xcho",
        title: "Memories",
        music: "./data/music/Xcho   MACAN - Memories (Official Video).mp3"
    },
     {
        id: 3,
        artistImg: "./data/artist/eminem.jpg",
        artistName :"Eminem",
        title: "Without Me",
        music: "./data/music/Eminem - Without Me (Lyrics).mp3"
    },
    {
        id: 4,
        artistImg: "./data/artist/Superman.jpg",
        artistName :"Eminem",
        title: "Superman",
        music: "./data/music/Eminem - Superman (Clean Version) ft. Dina Rae.mp3"
    },
     {
        id: 5,
        artistImg: "./data/artist/maxresdefault.jpg",
        artistName :"Ния / Bir Kyz",
        title: "Horosha",
        music: "./data/music/Horosha.mp3"
    },
    {
        id: 6,
        artistImg: "./data/artist/HammAli & Navai..jpg",
        artistName :"HammAli & Navai",
        title: "Где ты теперь и с кем",
        music: "./data/music/Баста,_HammAli_Navai_Где_ты_теперь_и_с_кем.mp3"
    },
    {
        id: 6,
        artistImg: "./data/artist/MiyaGi_Эндишпель.jpg",
        artistName :"MiyaGi & Эндишпель",
        title: "Люби меня",
        music: "./data/music/MiyaGi_Эндшпиль_ft_Симптом_Люби_меня_Премьера_трека,_2016.mp3"
    }
]


let wrapper_music = document.querySelector('.wrapper_music')


const IterationMusic = () => {
    baza.map((v) => {
        let musicCard = document.createElement('div')

        musicCard.innerHTML = ` <div class = "flex justify-between items-center   "><img class = "w-[350px] rounded-[100px]"
         src="${v.artistImg}" alt=""><div class = "flex flex-col jusify-center items-center"><p class = "font-bold text-5xl">
         ${v.artistName}</p><h2 class = "font-bold text-2xl">${v.title}</h2> </div><div class = "bg-black  w-[310px] h-[70px] 
         flex justify-center items-center rounded-[20px]"><audio controls src="${v.music}"></audio></div></div>`
        wrapper_music.appendChild(musicCard)
    })



}


IterationMusic()
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(() => {
    console.log("Service Worker зарегистрирован");
  });
}