
$(document).ready(function(){
    $(".open-icon").click(function(){
        $(".mobile-nav").removeClass("animate__animated animate__fadeOutLeft");
       $(".mobile-nav").addClass("animate__animated animate__fadeInLeft");
       $(".open-icon").addClass("d-none");
       $(".close-icon").removeClass("d-none");
    });

    $(".close-icon").click(function(){
       $(".mobile-nav").removeClass("animate__animated animate__fadeInLeft");
       $(".mobile-nav").addClass("animate__animated animate__fadeOutLeft");
       $(".open-icon").removeClass("d-none");
       $(".close-icon").addClass("d-none");
    });
    sessionStorage.removeItem("scroll_complete");
});

let heading = document.getElementById("heading");
let array = ["Freelancer"," Civil Architecture","UI/UX Designer","Website Developer","Software Developer","instructor","Influncer"];
let arr_index = 0;
let char_index = 0;
function updateHeading(){
    char_index++;
    heading.innerHTML = "I'm <span>"+array[arr_index].slice(0,char_index)+" |</span>";
    if(char_index == array[arr_index].length)
    {
        arr_index++;
        char_index = 0;
    }
    if(arr_index == array.length)
    {
        arr_index = 0;
    }
    setTimeout(updateHeading,500);
}
updateHeading();

/* start counter */
$(window).scroll(function(){
    if(sessionStorage.getItem("scroll_complete") == null){
        let fac_name = $("#fact-section").attr('class');
    if(fac_name.indexOf("animated") != -1){
        counter_animation();
        sessionStorage.setItem("scroll_complete","animation");
    }
    }
});
function counter_animation(){
    let counter_el = document.querySelectorAll(".fact-counter");
counter_el.forEach((counter) => {
    counter.innerText = "0";
    increamentCounter();
    function increamentCounter(){
        let current_num = +counter.innerText;
        let data_cell = counter.getAttribute("data-cell");
        let increament_num = data_cell / 36;
        let current_no = Math.floor(current_num + increament_num);
        counter.innerText = current_no;
        if(current_no < data_cell){
            setTimeout(increamentCounter,100);
        }
        else{
            counter.innerText = data_cell;
        }

    }
});
}
/* end counter */

/* start progress bar coding */
$(document).ready(function(){
    let autocad = $(".autocad").html();
    let revit = $(".revit").html();
    let max = $(".max").html();
    let html = $(".html").html();
    let css = $(".css").html();
    let javas = $(".javas").html();
    let react = $(".react").html();
    let node = $(".node").html();
    let php = $(".php").html();
    let mongodb = $(".mongodb").html();
    let photo = $(".photo").html();
    let wordp = $(".wordp").html();
    $(".progress-autocad").animate({'width':autocad},100,function(){
    $(".progress-revit").animate({'width':revit},100,function(){
    $(".progress-max").animate({'width':max},100,function(){
    $(".progress-html").animate({'width':html},100,function(){
    $(".progress-css").animate({'width':css},100,function(){
    $(".progress-javas").animate({'width':javas},100,function(){
    $(".progress-react").animate({'width':react},100,function(){
    $(".progress-node").animate({'width':node},100,function(){
    $(".progress-php").animate({'width':php},100,function(){
    $(".progress-mongodb").animate({'width':mongodb},100,function(){
    $(".progress-photo").animate({'width':photo},100,function(){
    $(".progress-wordp").animate({'width':wordp},100,function(){
    }); 
    }); 
    }); 
    }); 
    }); 
    }); 
    }); 
    }); 
    }); 
    }); 
    });
    });
});
/* end progress bar coding */

/* document.querySelectorAll('a[href="#"]').forEach(anchor =>{
    anchor.addEventListener("click",function(e){
        e.preventDefault();
        document.querySelectorAll(this.getAttribute('href')).scrollIntoView({
            'behaviour':"smooth"
        });

    });
}); */

