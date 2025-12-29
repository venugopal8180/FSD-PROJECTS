 function ChangeTheme(){
            console.log("Theme Changed!");
            var element = document.body;
            element.classList.toggle("Light-theme");
            element.classList.toggle("Dark-theme");
            var image=document.getElementById("diwali");
            image.src= isDarktheme?"Assets/diwali_dark_burning.jpg":"Assets/diwali_burning.jpg";
        }


/*var isDarktheme = true;
function ChangeTheme(){
            console.log("Theme Changed!");
            var element = document.body;
            element.classList.toggle("Light-theme");
            element.classList.toggle("Dark-theme");      

            //var image=document.getElementById("diwali");
            //image.src= isDarktheme?"Assets/Diwalibg.jpg":"Assets/Diwali_mandala.jpg";

            var headingElements=document.getElementByTagName("h1");
            for(var i=0; i<headingElements.length; i++){
                    headingElements[i].style.color=isDarktheme?"rgba(123,80,47,0.56)":"Wheat";
            }

            var ListElements=document.getElementByClassName("list");
            for(var i=0; i<ListElements.length; i++){
                ListElements[i].style.color=isDarktheme?"rgb(88, 253, 6)":"Wheat";
            }

            var paraElements=document.getElementByTagName("p");
            for(var i=0; i<paraElements.length; i++){
                paraElements[i].style.color=isDarktheme?"rgb(13, 217, 244)":"white";
            }
            isDarktheme = !isDarktheme;

        } */