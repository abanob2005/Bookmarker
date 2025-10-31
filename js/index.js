var siteName = document.getElementById("bookmarkName");
var siteURL = document.getElementById("bookmarkURL");
var containerElement = document.getElementById("container");
var all = []
var nameRegex = /^[A-Z][\sa-z0-9]{2,}/;
var urlRegex = /[(http(s)?):\/\/(www\.)?a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/;

// display items from local storage
if (localStorage.getItem("allLinks") != null) {
    all = JSON.parse(localStorage.getItem("allLinks"))
    display()
}


function addLink() {
  if(inputValidation(nameRegex , siteName)&
  inputValidation(urlRegex , siteURL)){
    var link = {
        urlName: siteName.value,
        urlLink: siteURL.value,
    };
    all.push(link);
    localStorage.setItem("allLinks", JSON.stringify(all))
    display();
    console.log(all.urlLink);
    restAllInputs();
    }
    else{
        window.alert(`Site Name or Url is not valid, Please follow the rules below :
Site name must contain at least 3 characters
Site URL must be a valid one`)
    }
}




// reset all inputs
function restAllInputs() {
    siteName.value = null
    siteURL.value = null
    siteURL.classList.remove("is-valid") 
    siteName.classList.remove("is-valid") 

}
// display inputs
function display() {
    var linkStr = ``;
    for (var i = 0; i < all.length; i++) {
        linkStr += `
            
    <div class=" index col-3 mt-2">${i + 1}</div>
                    <div class=" name col-3 mt-2">${all[i].urlName}</div>
                    <div class=" vist col-3 mt-2"><button class="btn btn-primary px-3">
                    <a class="text-white d-flex align-items-center " 
                    target="_blank" href="${all[i].urlLink}">
                     <iclass="fa-solid pe-2 fa-eye"></i>Visit
                     </a>
                    </button>
                    </div>
                    <div class=" delete col-3 mt-2"><button onclick="deleteObject(${i})" class="btn btn-danger px-3 d-flex align-items-center"> <i
                                class="fa-solid pe2 fa-trash"></i>delete</button></div>
            `
    }
    containerElement.innerHTML = linkStr;
}
function deleteObject(index) {
    all.splice(index, 1)

    // save in local storage the new array
    localStorage.setItem("allLinks", JSON.stringify(all))
    display()
}
function inputValidation(regex, input) {
    if (regex.test(input.value)) {
        input.classList.add("is-valid")
        input.classList.remove("is-invalid")
       input.nextElementSibling.classList.replace("d-block" , "d-none")
        console.log("true")
        return true;
        
    }
    else {
        input.classList.add("is-invalid")
        input.classList.remove("is-valid")
       input.nextElementSibling.classList.replace("d-none" , "d-block")
        console.log("false")
      
        
        return false;

    }
}
