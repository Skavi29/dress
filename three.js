   //div//
   var baggy=document.querySelector(".baggy")
    var chinos=document.querySelector(".chinos")
    var gurka=document.querySelector(".gurka")
    var jogger=document.querySelector(".jogger")
    var patch=document.querySelector(".patch")
    var track=document.querySelector(".track")

    //a//
    var B=document.getElementById("b")
    var CH=document.getElementById("ch")
    var G=document.getElementById("g")
    var J=document.getElementById("j")
    var PA=document.getElementById("pa")
    var TR=document.getElementById("tr")


    B.addEventListener("click",function(){
        baggy.style.display="block"
        chinos.style.display="none"
        gurka.style.display="none"
        jogger.style.display="none"
        patch.style.display="none"
        track.style.display="none"
    })

    CH.addEventListener("click",function(){
        baggy.style.display="none"
        chinos.style.display="block"
        gurka.style.display="none"
        jogger.style.display="none"
        patch.style.display="none"
        track.style.display="none"
    })

    G.addEventListener("click",function(){
        baggy.style.display="none"
        chinos.style.display="none"
        gurka.style.display="block"
        jogger.style.display="none"
        patch.style.display="none"
        track.style.display="none"
    })

    J.addEventListener("click",function(){
        baggy.style.display="none"
        chinos.style.display="none"
        gurka.style.display="none"
        jogger.style.display="block"
        patch.style.display="none"
        track.style.display="none"
    })

    PA.addEventListener("click",function(){
        baggy.style.display="none"
        chinos.style.display="none"
        gurka.style.display="none"
        jogger.style.display="none"
        patch.style.display="block"
        track.style.display="none"
    })
    TR.addEventListener('click',function(){
        baggy.style.display="none"
        chinos.style.display="none"
        gurka.style.display="none"
        jogger.style.display="none"
        patch.style.display="none"
        track.style.display="block"
    })