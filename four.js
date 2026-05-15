   //div//
   var tshirt =document.querySelector(".t-shirt")
    var chain=document.querySelector(".chain")
    var ring=document.querySelector(".ring")
    var glass=document.querySelector(".glass")
    var watch=document.querySelector(".watch")
    var shoes=document.querySelector(".shoes")

    //a//
    var TS=document.getElementById("ts")
    var CHA=document.getElementById("cha")
    var R=document.getElementById("r")
    var GL=document.getElementById("gl")
    var W=document.getElementById("w")
    var SH=document.getElementById("sh")


    TS.addEventListener("click",function(){
        tshirt.style.display="block"
        chain.style.display="none"
        ring.style.display="none"
        glass.style.display="none"
        watch.style.display="none"
        shoes.style.display="none"
    })

    CHA.addEventListener("click",function(){
        tshirt.style.display="none"
        chain.style.display="block"
        ring.style.display="none"
        glass.style.display="none"
        watch.style.display="none"
        shoes.style.display="none"
    })

    R.addEventListener("click",function(){
        tshirt.style.display="none"
        chain.style.display="none"
        ring.style.display="block"
        glass.style.display="none"
        watch.style.display="none"
        shoes.style.display="none"
    })

    GL.addEventListener("click",function(){
        tshirt.style.display="none"
        chain.style.display="none"
        ring.style.display="none"
        glass.style.display="block"
        watch.style.display="none"
        shoes.style.display="none"
    })

    W.addEventListener("click",function(){
        tshirt.style.display="none"
        chain.style.display="none"
        ring.style.display="none"
        glass.style.display="none"
        watch.style.display="block"
        shoes.style.display="none"
    })
    SH.addEventListener('click',function(){
        tshirt.style.display="none"
        chain.style.display="none"
        ring.style.display="none"
        glass.style.display="none"
        watch.style.display="none"
        shoes.style.display="block"
    })