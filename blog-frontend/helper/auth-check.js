// The refresh-token cookie belongs to "localhost". On 127.0.0.1 the browser
// never sends it (different site), so always run the frontend on localhost.
if (location.hostname === "127.0.0.1") {
  location.replace(location.href.replace("127.0.0.1", "localhost"));
}

let baseUrl = "http://localhost:5500/blog-frontend/";
let backendUrl = "http://localhost:9000/";
async function checkLoginInfo(status) {
  if (status == 401) {
    // check first refresh token expires or not  [verify from backend]
    let accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      //   try to genrate accesstoken from the refreshToken from the accesstoken
      // refresh-token API reads the httpOnly cookie, so credentials must be included
      let refreshTokenresponse = await fetch(
        backendUrl + "user/refresh-token",
        {
          method: "GET",
          credentials: "include",
        },
      );
      let resData = await refreshTokenresponse.json();

      if (!refreshTokenresponse.ok || !resData.accessToken) {
        // refresh token missing / expired / revoked -> login again
        console.log("refresh failed:", resData);
        localStorage.removeItem("accessToken");
        window.location.href = baseUrl + "login.html";
        return false;
      }

      // save the new access token and reload so the original request is retried
      localStorage.setItem("accessToken", resData.accessToken);
      console.log("access token refreshed");
      window.location.reload();
      return false;
    } else {
      window.location.href = baseUrl + "login.html";
      return false;
    }
  }
  // request was authorized -> let the page render
  return true;
}

function AuthCheck() {
  let accessToken = localStorage.getItem("accessToken");
  if (accessToken) {
    let auth = document.getElementsByClassName("checkAuth");
    Array.from(auth).forEach((e) => {
      e.style.display = "block";
    });
    document.getElementById("notLoggedIn").style.display = "none";
    document.getElementById("loggedIn").style.display = "block";
  } else {
    document.getElementById("notLoggedIn").style.display = "block";
    document.getElementById("loggedIn").style.display = "none";
  }
}

async function logout() {
  try {
    let result = await fetch(backendUrl + "user/logout", {
      method: "GET",
      credentials: "include",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        "Content-type": "application/json",
      },
    });
    const res = await result.json();
    //removinf accesstoken from the frontend
    localStorage.removeItem("accessToken");
    setTimeout(() => {
      alert(res.message);
      window.location.reload();
    }, 1000);
  } catch (err) {
    console.log(err);
  }
}
