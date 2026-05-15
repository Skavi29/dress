var slideIndex=1
showSlide(slideIndex);

function plusSlides(n){
    showSlide(slideIndex +=n);
}

function showSlide(n){
    let i;
    let move=document.getElementsByClassName("forone");
    if(n>move.length){slideIndex=1}
    if(n<1){slideIndex=move.length}
    for(i=0; i<move.length; i++){
        move[i].style.display="none"
    }
    move[slideIndex-1].style.display="block"
}


