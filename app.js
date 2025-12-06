let image =  document.querySelector('.image').children[0]
let name =  document.querySelector('#name')
let job =  document.querySelector('#job')
let description =  document.querySelector('#description')
let nextChild =  document.querySelector('.arrows').children[1]
let num = 0

let data = [
    {
        name : "Ibad Ahmed", 
        job : 'Frontened Developer || Mern Stack Learner', 
        image : 'assests/ibad.jpeg',
        description: `Frontend ki duniya ka calm king — clean UI, 
        smooth animations, aur bug-free code ka shaukeen. Har project ko next-level banane ka aim rakhta hai.`
    },
    {
        name : "Turab", 
        job : 'Digital Content Creator | YouTube Producer', 
        image : 'assests/turab.jpg',
        description: `Entertainment ka full package! Camera on hotay hi energy double ho jati
         hai. Creative ideas, funny commentary aur powerful presence — ye banda content ka powerhouse hai`
        
    },
    {
        name : "kabeer Hussain", 
        job : 'Desiner || Mern Stack Learner', 
        image : 'assests/kabeer.jpg',
        description: `Design ka perfectionist — colors, layout aur creativity uski super powers.
         Coding aur designing dono ko balance kar ke stylish interfaces banata hai.`
    },
    {
        name : "Yusuf", 
        job : 'Mern Stack Learner', 
        image : 'assests/yusuf.jpeg',
        description: `Silent worker, strong logic! Backend ho ya frontend, concepts ko
         solid tarikay se samajh kar clean solutions banata hai. Team mai reliability ka symbol`
    },
    {
        name : "Ayan Sheikh", 
        job : '11th Year Student || Mern Stack Learner', 
        image : 'assests/ayan.jpg',
        description: `School + Coding = Double grind. Chota hai magar talent full size! 
        New technologies seekhna aur mini projects banana iska daily routine hai.`
    },
]

function dataManipulate(){
    image.src = data[num].image
name.textContent =  data[num].name
job.textContent =  data[num].job
description.textContent =  data[num].description
}
    
document.querySelector('.arrows').children[0].addEventListener("click" , function(){
if(num == 0){
  num = 4
}else{
    num--
}
 dataManipulate()
})
document.querySelector('.arrows').children[1].addEventListener("click" , function(){
if(num == 4){
  num = 0
}else{
    num++
}
 dataManipulate()

})

dataManipulate()