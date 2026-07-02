let crsr=document.querySelector(".cursor")
let crsrBlur=document.querySelector(".cursorBlur")
document.addEventListener("mousemove",function(dets){
        crsr.style.left=dets.x-10+"px";
        crsr.style.top=dets.y-10+"px";   
        //150 is half of he ight and width of cursorBlur
        crsrBlur.style.left=dets.x-200+"px";
        crsrBlur.style.top=dets.y-200+"px";  
})

// we can write to or from as our wish
gsap.to(".nav", {
    backgroundColor: "black",
    duration: 0.5,
    height: "110px",
    scrollTrigger: {
        trigger: ".nav",
        scroller: "body",
        // markers: true,
        start:"top -10%",
        end:"top -11%",
        scrub:1
    }
})
gsap.to(".main",{
    backgroundColor:"#000",
    scrollTrigger:{
        trigger:".main",
        scroller:"body",
        // markers:true,
        start:"top -25%",
        end:"top -70%",
        scrub:2
    }
})
let cursor=document.querySelector(".cursor");
let card=document.querySelector(".card");
let cards = document.querySelectorAll(".card");
let elems=document.querySelectorAll(".elem");
cards.forEach(function(card){
    card.addEventListener("mouseover", function(){
        cursor.classList.add("hoverCrsr");
    });
    card.addEventListener("mouseleave", function(){
        cursor.classList.remove("hoverCrsr");
    });
});
var h4all=document.querySelectorAll(".nav h4");
h4all.forEach(function(h){
    h.addEventListener("mouseenter",function(){
        crsr.style.scale=3;
        crsr.style.border="1px solid #fff";
        crsr.style.backgroundColor="transparent"
    })
        h.addEventListener("mouseleave",function(){
        crsr.style.scale=1;
        crsr.style.border="0px solid #83381b";
        crsr.style.backgroundColor="#83381b"
    })
})
gsap.from(".aboutUs img,.aboutUs-in",{
     y: 90,
    opacity: 0,
    duration: 2,
    stagger:0.4,
    scrollTrigger: {
    trigger: ".aboutUs",
    scroller: "body",
    // markers:true,
    start: "top 70%",
    end: "top 65%",
    scrub: 3,
    }
})
gsap.from(".card",{
    scale:0.8,
    opacity: 0,
    duration: 2,
    stagger:0.1,
    scrollTrigger: {
    trigger: ".card",
    scroller: "body",
    // markers:true,
    start: "top 70%",
    end: "top 65%",
    scrub: 2,
    }
})
gsap.from(".quoto1",{
    y:-70,
    x:-70,
    duration:1,
    stagger:0.1,
    scrollTrigger:{
        trigger:".quoto1",
        scroller:"body",
        start:"top 50%",
        end:"top 47%",
        scrub:5
    }
    
})
gsap.from(".quoto2",{
    y:70,
    x:70,
    duration:1,
    stagger:0.1,
    scrollTrigger:{
        trigger:".quoto1",
        scroller:"body",
        start:"top 50%",
        end:"top 47%",
        scrub:5
    }
})
let hs=document.querySelector(".page4 h1");
elems.forEach(function(elem){
    elem.addEventListener("mouseover", function(){
        cursor.classList.add("hoverCrsr");
        hs.style.webkitTextStroke = "1px #83381b";
    });
    elem.addEventListener("mouseleave", function(){
        cursor.classList.remove("hoverCrsr");
        hs.style.webkitTextStroke = "1px #fff";
    });
});
gsap.from(".page4 h1",{
    y:50,
    scrollTrigger:{
        trigger:".page4 h1",
        scroller:"body",
        start:"top 75%",
        end:"top 90%",
        scrub:4
    }
})
let hh=document.querySelectorAll(".foot h2");
hh.forEach(elem => {
    elem.addEventListener("mouseover", function(){
        cursor.classList.add("hoverCrsr");
    });
    elem.addEventListener("mouseleave", function(){
        cursor.classList.remove("hoverCrsr");
    });
});
let p=document.querySelectorAll(".foot p");
p.forEach(elem => {
    elem.addEventListener("mouseover", function(){
        cursor.classList.add("hoverCrsr");
    });
    elem.addEventListener("mouseleave", function(){
        cursor.classList.remove("hoverCrsr");
    });
});
let footBottomP=document.querySelectorAll(".footBottom p");
footBottomP.forEach(elem => {
    elem.addEventListener("mouseover", function(){
        cursor.classList.add("hoverCrsr");
    });
    elem.addEventListener("mouseleave", function(){
        cursor.classList.remove("hoverCrsr");
    });
});
