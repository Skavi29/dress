   //div//
   var formal=document.querySelector(".formal")
    var party=document.querySelector(".party")
    var shirtANDpant=document.querySelector(".shirtANDpant")
    var korean=document.querySelector(".korean")
    var trend=document.querySelector(".trend")
    var combo=document.querySelector(".combo")

    //a//
    var F=document.getElementById("f")
    var P=document.getElementById("p")
    var S=document.getElementById("s")
    var K=document.getElementById("k")
    var T=document.getElementById("t")
    var C=document.getElementById("c")


    F.addEventListener("click",function(){
        formal.style.display="block"
        party.style.display="none"
        shirtANDpant.style.display="none"
        korean.style.display="none"
        trend.style.display="none"
        combo.style.display="none"
    })

    P.addEventListener("click",function(){
        formal.style.display="none"
        party.style.display="block"
        shirtANDpant.style.display="none"
        korean.style.display="none"
        trend.style.display="none"
        combo.style.display="none"
    })

    S.addEventListener("click",function(){
        formal.style.display="none"
        party.style.display="none"
        shirtANDpant.style.display="block"
        korean.style.display="none"
        trend.style.display="none"
        combo.style.display="none"
    })

    K.addEventListener("click",function(){
        formal.style.display="none"
        party.style.display="none"
        shirtANDpant.style.display="none"
        korean.style.display="block"
        trend.style.display="none"
        combo.style.display="none"
    })

    T.addEventListener("click",function(){
        formal.style.display="none"
        party.style.display="none"
        shirtANDpant.style.display="none"
        korean.style.display="none"
        trend.style.display="block"
        combo.style.display="none"
    })
    C.addEventListener('click',function(){
        formal.style.display="none"
        party.style.display="none"
        shirtANDpant.style.display="none"
        korean.style.display="none"
        trend.style.display="none"
        combo.style.display="block"
    })