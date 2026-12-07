
let baseUrl="http://localhost:5500/blog-frontend/";
let backendUrl = 'http://localhost:9000/api/'
async function checkLoginInfo(status){
    if(status == 401){
        // check first refresh token expires or not  [verify from backend]
         let accessToken =localStorage.getItem('accessToken');
         if(accessToken){
            //   try to genrate accesstoken from the refreshToken from the accesstoken 
               let refreshTokenresponse =  await fetch(backendUrl + 'user/refresh-token',{
                    method:'GET',
                    credentials:'include',
                    headers:{
                        'Authorization':  `Bearer ${accessToken}`,
                        'Content-type':'application/json'
                    }
                })

                if(refreshTokenresponse.status ==  401){
                    // if refreshToken expires then delete the frontend access token also 
                    localStorage.removeItem('accessToken');
                    window.location.href=baseUrl+'login.html'

                }
                let resData =  await refreshTokenresponse.json();
                localStorage.setItem('accessToken',resData.accessToken);
                                alert("accessToken refreshed successfully!");

                window.location.href=window.location.href;
            // localStorage.removeItem('accessToken');
            // window.location.href=baseUrl+'login.html'
        }else{
            window.location.href=baseUrl+'login.html'
        }
    }
}



function AuthCheck(){
    // check user is logged in or not 
    let accessToken = localStorage.getItem('accessToken');
    if(accessToken){
       let auth= document.getElementsByClassName('checkAuth');
       Array.from(auth).forEach((ele)=>{
            ele.style.display="block"
       })
        document.getElementById('notLoggedIn').style.display = "none"
        document.getElementById('loggedIn').style.display = "block"

    }else{
        document.getElementById('notLoggedIn').style.display = "block"
        document.getElementById('loggedIn').style.display = "none"

    }
}


 async function logout(){
    try{
        let result=   await  fetch(backendUrl + 'user/logout',{
            method:"GET",
            credentials:"include",
            headers:{
                Authorization : `Bearer ${localStorage.getItem("accessToken")}`,
                "Content-type" :"application/json"   
            }
        })
        const res = await result.json();
        // remove accesstoken from the frontend
        localStorage.removeItem("accessToken");
        setTimeout(()=>{
            alert(res.message);
            window.location.reload();
        },1000)
       
        
    }catch(err){
        console.log(err);
    }
     
}