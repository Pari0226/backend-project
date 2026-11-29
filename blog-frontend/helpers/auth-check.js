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