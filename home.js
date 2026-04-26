alert('hey')
function setuserdata(){
    var setusername = document.getElementById("getuserfullname");
   
    data = Cookie;
    user = JSON.parse(data.Get('userdata'));
    setusername.innerHTML = user.name;
    // console.log(getuser)
}
setuserdata();
