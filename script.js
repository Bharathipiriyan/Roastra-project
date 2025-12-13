var searchbar=document.getElementById("searchbar")
var productcontainer=document.getElementById("product-container")
var productlist=productcontainer.getElementsByClassName("card product")

  searchbar.addEventListener("keyup",function(event){
    var searchvalue=event.target.value.toUpperCase();

    for(let count=0;count<productlist.length;count++)
    {
        var productname=productlist[count].querySelector("h3").textContent.toUpperCase();

        if(productname.indexOf(searchvalue)<0)
        {
            productlist[count].style.display="none";
        }
        else{
            productlist[count].style.display="block";
        }
    }

  })
