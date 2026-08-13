 let inp=document.querySelector("input");
        let cont=document.querySelector(".container");
        let maintainer = document.querySelector(".maintainer");

         let users = [
    {
        name: "Ayaan Khan",
        role: "Frontend Developer",
        img: "https://randomuser.me/api/portraits/men/1.jpg",
        
    },
    {
        name: "Sara Ali",
        role: "UI/UX Designer",
        img: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
        name: "Rahul Sharma",
        role: "Backend Developer",
        img: "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
        name: "Fatima Noor",
        role: "Frontend Developer",
        img: "https://randomuser.me/api/portraits/women/4.jpg"
    },
    {
        name: "Arjun Verma",
        role: "UI/UX Designer",
        img: "https://randomuser.me/api/portraits/men/5.jpg"
    },
    {
        name: "Zoya Sheikh",
        role: "UI/UX Designer",
        img: "https://randomuser.me/api/portraits/women/6.jpg"
    },
    {
        name: "Kabir Singh",
        role: "Backend Developer",
        img: "https://randomuser.me/api/portraits/men/7.jpg"
    },
    {
        name: "Ananya Gupta",
        role: "Frontend Developer",
        img: "https://randomuser.me/api/portraits/women/8.jpg"
    } 
];

function maker(arr) {

    maintainer.innerHTML = "";

    arr.forEach(function(user) {

        let card = document.createElement("div");
        card.classList.add("card");

        let img = document.createElement("img");
        img.src = user.img;

        let h2 = document.createElement("h2");
        h2.textContent = user.name;

        let p = document.createElement("p");
        p.textContent = user.role;

        let inp=document.querySelector("input");





        let btn = document.createElement("button");
        btn.textContent = "View Profile";

        btn.addEventListener("click",function(){
            
            
            let mart=document.createElement("div");
            mart.classList.add("cart");

            let back_btn=document.createElement("button");
            back_btn.classList.add("back-btn")
            back_btn.textContent="Back"
            back_btn.addEventListener("click",function(){
                maker(users);
                let audio = new Audio("https://pixabay.com/sound-effects/film-special-effects-simple-whoosh-382724/")
                audio.currentTime = 0;
                 audio.play();
                
            
            })



        //     let card = document.createElement("div");
        // card.classList.add("card");

        let img = document.createElement("img");
        img.src = user.img;

        let h2 = document.createElement("h2");
        h2.textContent = user.name;

        let p = document.createElement("p");
        p.textContent = user.role;
         

       
       mart.appendChild(img);
        mart.appendChild(h2);
        mart.appendChild(p);
        mart.appendChild(back_btn);
        maintainer.innerHTML = "";
        maintainer.appendChild(mart);




         

           
        })


        card.appendChild(img);
        card.appendChild(h2);
        card.appendChild(p);
        card.appendChild(btn);

        maintainer.appendChild(card);
        
    });
}

maker(users);
inp.addEventListener("input",function(){
    let search=inp.value.toLocaleLowerCase();

    // let filter=users.filter(function(num){
    //     return (num.name.toLowerCase().includes(search)||
    //             num.role.toLowerCase().includes(search));


    


    // })
    let found=users.some(function(num){
        return (num.name.toLowerCase().includes(search)||
                num.role.toLowerCase().includes(search));
    })
    if(!found){
        let sart=document.createElement("div");
        sart.classList.add("watt");
        sart.textContent="CARD IS NOT AVALBALE"
        maintainer.appendChild(sart)
    }else{
         let filter=users.filter(function(num){
        return (num.name.toLowerCase().includes(search)||
                num.role.toLowerCase().includes(search))

    



         })
          maker(filter);
         }
        


    })
    


 

let btn1=document.querySelector(".btn1");
btn1.addEventListener("click",function(){
    let forntenend=users.filter(function(num){
        return num.role==="Frontend Developer";

    })
    maker(forntenend);
    
})

let btn2=document.querySelector(".btn2");
btn2.addEventListener("click",function(){
    let UIANDUX=users.filter(function(num){
        return num.role==="UI/UX Designer";

    })
    maker(UIANDUX);
    
})

let btn3=document.querySelector(".btn3");
btn3.addEventListener("click",function(){
    let BACKEND=users.filter(function(num){
        return num.role==="Backend Developer";

    })
    maker(BACKEND);
    
})


        