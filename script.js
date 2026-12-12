/*=============================
    SAFEGUARD - EMERGENCG\Y SAFETY PLATFORM
==============================*/


/*=============================
1. select HTML ELEMENTS
==============================*/


const sosButton = document.getElementById("sosBotton");
const sosStatus = document.getElementById("sosStatus");


const emergencyForm = document.querySelector(
    ".report-section form"
);


const loginButton = document.querySelector(".login-btn");


/*===================================
2. NOTIFICATION FUNCTION
====================================*/


function showNotificaation(message, type = "success"){
    let notification = document.getElementById("notification");
    if(!notification) {

        notification = document.createElement("div");
        notification.id = "notification";
        notification.setAttribute("role", "status");
        document.body.appendChild(notification);
    }

    notification.textContent = message;

    notification.style.position = "fixed";

    notification.style.top = "20px";
    notification.style.right= "20px";
    notification.style.padding= "15px 22px";
    notification.style.borderRadius= "8px";
    notification.style.color= "white";
    notification.style.zIndex= "9999";

    notification.style.backgroundColor = tupe== "error" ? "#dc2626" : "#16a34a";
    clearTimeout(notification.hideTimer);
    notification.hideTimer = setTimerout(function() {
        notification.remove();
    }, 4000);
}



/*====================================
3.         LOGIN BUTTON
===================================*/


if(loginButton){

    loginButton.addEventListener("click", function() {
        showNotificaation(
            "Login functionality will be available afterbackend integration."
        );
    });
}

/*===========================
4 .     GET CURRENT LOCATION
==============================*/

function getCurrentLocation() {
     return new Promise(function(resolve, reject){

        if(!navigation.geolocation){

            reject("Geolocation is not supported by your browser.");
            return;
        }
        navigator.geolocation.getCurrentPosition(
            function (position) {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position. coords.longitude,
                    accuracy: position.coords.accuracy
                });
            },
            function(error){
                
            }
        )
     })
}