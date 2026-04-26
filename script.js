
var rootweb = "https://jamilsoft.com.ng/wb/" ;

/*"http://localhost/wb/" */


var Cookie = {
    Set: function (cname, cvalue, exdays) {
        const d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        let expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
    },
    Get: function (cname) {
        let name = cname + "=";
        let decodedCookie = decodeURIComponent(document.cookie);
        let ca = decodedCookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) === 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    },
    Check: function (cname) {
        let username = this.Get(cname);
        if (username !== "") {
            return true;
        } else {
            return false;
        }
    },
    Delete: function (cname){
        document.cookie = cname+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        
    }
}




function test(){
    alert("i am seeing")
}

var home = {
    "title": "Welcome -> Explore Easywallet",
    "short": "Home",
    "url": "walletapi/home"
}

var reward = {
    "title": "Oppoturnity-> Explore Reward center",
    "short": "Reward",
    "url": "walletapi/reward"
}


var newwallet = {
    "title": "Oppoturnity-> Explore USD/EUR/GBP Wallet",
    "short": "Walletlist",
    "url": "walletapi/newwallet"
}


var walletlist = {
    "title": "Oppoturnity-> Explore USD/EUR/GBP Wallet",
    "short": "Walletlist",
    "url": "walletapi/walletlist"
}


var invest = {
    "title": "Oppoturnity-> Explore Investment",
    "short": "Investment",
    "url": "walletapi/investment"
}

var help = {
    "title": "Oppoturnity-> Explore Investment",
    "short": "help",
    "url": "walletapi/help"
}


var removefund = {
    "title": "Widthraw your Money",
    "short": "Removefund",
    "url": "walletapi/removefund"
}

var data = {
    "title": "Data Services",
    "short": "Data",
    "url": "walletapi/data"
}


var transfer = {
    "title": "Transfer Services",
    "short": "Transfer",
    "url": "walletapi/transfer"
}


var ref = {
    "title": "Data Services",
    "short": "Referral",
    "url": "walletapi/ref"
}

var addfund = {
    "title": "Add Money to your accound",
    "short": "Addfund",
    "url": "walletapi/addfund"
}

var airtime = {
    "title": "Airtime Services",
    "short": "Airtime",
    "url": "walletapi/airtime"
}

var power = {
    "title": "Electricity Services",
    "short": "Electricity",
    "url": "walletapi/power"
}


var Startimes = {
    "title": "Startimes Services",
    "short": "cable#Startimes",
    "url": "walletapi/cable?tv=startimes"
}

var record = {
    "title": "View your Transactions list",
    "short": "History",
    "url": "walletapi/record"
}

var userlist = {
    "title": "View your Userlist list",
    "short": "Userlist",
    "url": "walletapi/userlist"
}
var fuser = {
    "title": "View your Userlist list",
    "short": "Userlist",
    "url": "walletapi/filteruser"
}

var suser = {
    "title": "View your Userlist list",
    "short": "Userlist",
    "url": "walletapi/searchuser"
}

var adminhome = {
    "title": "Welcome to Admin",
    "short": "Adminhome",
    "url": "walletapi/adminhome"
}

var pricelist = {
    "title": "Welcome to Our pricelist",
    "short": "Pricelist",
    "url": "walletapi/pricelist"
}

var banktransfer = {
    "title": "Bank Transfer Services",
    "short": "Transfer#banks",
    "url": "walletapi/banktransfer"
}

var DSTV = {
    "title": "DSTV Services",
    "short": "cable#DSTV",
    "url": "walletapi/cable?tv=dstv"
}

var GOTV = {
    "title": "GOTV Services",
    "short": "cable#GOTV",
    "url": "walletapi/cable?tv=gotv"
}


var editprofile = {
    "title": "Edit my Profile",
    "short": "EditmyProfile",
    "url": "walletapi/editprofile"
}


var transactions = {
    "title": "See your Transaction history",
    "short": "Transaction",
    "url": "walletapi/jxlist"
}

var passdef = {
    "title": "Confirm your Email Address",
    "short": "EmailConfirmation",
    "url": "loginreset/def/gh"
}



function post(url,data) {
    
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
           output = JSON.parse(this.responseText);
           status.innerHTML = output.status;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send(data);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);


}

 let GetUser = async (id) =>{
    let serv = await fetch("https://jamilsoft.com.ng/wb/walletapi/getuser/" +id);
    let info = await serv.json();
     return info;
}

function login(url,data) {
    
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            // output.innerHTML = this.responseText;
           output = JSON.parse(this.responseText);
           if(output.status == 0){
            status.innerHTML = output.message;
            console.log(output)
           }else{
            var id = output.login;
            var ck = Cookie;
            GetUser(id).then((x) =>{
                //var c = JSON.parse(x)                
                ck.Set("userdata",JSON.stringify(x.data))
                console.log(x)
               
                ck.Set("userid",id);
                location.assign("index.html")
      
              },() =>{ 
                console.log('something went wrong')
              })
         
           }
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send(data);
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);


}


function reg(url,data) {
    
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            // status.innerHTML = this.responseText//output.message;

           output = JSON.parse(this.responseText);
           if(output.status == 0){
            status.innerHTML = this.responseText//output.message;
           }else{
            location.assign("login.html")
           }
        
            
        }else{
            // status.innerHTML = "i m seeing";
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send(data);
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);


}

function get(url) {
    
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
           mainbody.innerHTML = this.responseText;
        //    alert("finshed loading")
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", url);
    // xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send();
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("spin");
            c.style.display = "block";
        } else {
            var c = document.getElementById("spin");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);


}

function innerView(Controller ) {
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
           mainbody.innerHTML = this.responseText;
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            // history.pushState(null,null,Controller.short);
            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", Controller.url);
    xhttp.send();
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);




    
}

function View(Controller ) {
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    
    data = Cookie;
    user = JSON.parse(data.Get('userdata'));

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
          //  history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", rootweb + Controller.url + "/"+data.Get('userid'));
    xhttp.send();
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);




    
}


function makePayment() {
    var amount = document.getElementById('amount').value
    var email = document.getElementById('email').value
    var name = document.getElementById('name').value
    var idx = document.getElementById('id').value
    var ref = document.getElementById('ref').value

    var amdel = parseInt(amount);
    
    if(amdel > 1999){

     FlutterwaveCheckout({
      public_key: "FLWPUBK-60b4c27e7ce24f9fb9012828b1c185ff-X",
      tx_ref: ref,
      amount: amount,
      currency: "NGN",
      payment_options: "card, banktransfer, ussd",
      redirect_url: "walletapi/comfirmedfund?amount="+amount,
      meta: {
        consumer_id: 233,
        consumer_mac: "92a3-912ba-1192b",
      },
      customer: {
        email: email,
        phone_number: idx,
        name: name,
      },
      customizations: {
        title: "SmartWallet Inc",
        description: "Deposit creadit",
        logo: "https://lh3.googleusercontent.com/-qTrnmOU4szk/AAAAAAAAAAI/AAAAAAAAAAA/hcDqAHjAPcY/s44-w44-h44-p-k-no-ns-nd/photo.jpg",
      },
    });
    }else{
        alert("Minimum deposit is N2,000.\nUse local bank transfer to below bank accounts details for deposits below N2,000");
    }
  }

function preview(){
    var amount = document.getElementById("amount").value;
    var account = document.getElementById("account").value;
    var amount_preview = document.getElementById("amount_preview");
    var account_preview = document.getElementById("account_preview");
    var name_preview = document.getElementById("account_name_preview");

    amount_preview.innerHTML = amount;
    account_preview.innerHTML = account;
    name_preview.innerHTML = "Muhammad Jamil";




}


function opentab(evt, cityName) {
    var i, x, tablinks;
    x = document.getElementsByClassName("city");
    for (i = 0; i < x.length; i++) {
      x[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tablink");
    for (i = 0; i < x.length; i++) {
      tablinks[i].className = tablinks[i].className.replace(" w3-border-blue", "");
    }
    document.getElementById(cityName).style.display = "block";
    evt.currentTarget.firstElementChild.className += " w3-border-blue";
  }



  function serve(data) {
    var url = "walletapi/sendtx/me";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
           output = JSON.parse(this.responseText);
           status.innerHTML = output.status;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send(data);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);


}

function updateprofile(){
    // e.preventDefault();
    var fname = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var dob = document.getElementById("dob").value;
    var city = document.getElementById("city").value;
    var state = document.getElementById("state").value;
    var country = document.getElementById("country").value;


    
    var url = "walletapi/editprofileapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("country="+country+"&state="+state+"&name="+fname + "&city="+city + "&email="+ email + "&phone="+phone + "&dob="+dob + "&address="+address);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}


function buydata(phone,network,plan,amount){
    // e.preventDefault();
    var network = document.getElementById(network).value;
    var plan = document.getElementById(plan).value;
    var phone = document.getElementById(phone).value;
    var amount = document.getElementById(amount).value;
    // var dob = document.getElementById("dob").value;
    // var city = document.getElementById("city").value;
    // var state = document.getElementById("state").value;
    // var country = document.getElementById("country").value;


    
    var url = rootweb + "walletapi/dataapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("amount="+amount+"&network="+network +"&plan="+plan +"&phone="+phone);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}

function changeprice(id,plans){
    var plan = document.getElementById(plans).value;
    var price = document.getElementById(id);
    var pl = plan;
    // price.value = plan;

        // alert(plans)
    if(plans == "airtelplan"){
        // alert(typeof plan)
        if(plan == '229'){
            price.value = 50;
        }else if(plan == '227'){
            price.value = 150;

        }else if(plan == '232'){
            price.value = 300;

        }else if(plan == '233'){
            price.value = 1500;

        }else{}

    }else if(plans == 'gloplan'){
        if(plan == '239'){
            price.value = 150;
        }else if(plan == '194'){
            price.value = 500;

        }else if(plan == '195'){
            price.value = 1000;

        }else if(plan == '198'){
            price.value = 2500;

        }else{}

    }else if(plans == '9mobileplan'){
        if(plan == '283'){
            price.value = 150;
        }else if(plan == '184'){
            price.value = 500;

        }else if(plan == '186'){
            price.value = 1500;

        }else if(plan == '185'){
            price.value = 3500;

        }else{}

    }else if(plans == 'mtnplan'){
        if(plan == '6'){
            price.value = 50;
        }else if(plan == '49'){
            price.value = 150;

        }else if(plan == '8'){
            price.value = 300;

        }else if(plan == '11'){
            price.value = 1500;

        }else if(plan == '43'){
            price.value = 2500;

        }else{}

    }else{
        price.value = 5000;
    }
}


function changeairtime(id,bill){
    var billcode = document.getElementById(bill).value;
    var code = document.getElementById(id);

    code.value = billcode

    // alert(billcode)

}


function changepower(id,bill){
    var billcode = document.getElementById(bill).value;
    var code = document.getElementById(id);

    code.value = billcode

    // alert(billcode)

}


function buyairtime(phone,amount){
    // e.preventDefault();
    var type = document.getElementById('code').value;
    // var plan = document.getElementById(plan).value;
    var phone = document.getElementById(phone).value;
    var amount = document.getElementById(amount).value;
    // var dob = document.getElementById("dob").value;
    // var city = document.getElementById("city").value;
    // var state = document.getElementById("state").value;
    // var country = document.getElementById("country").value;


    
    var url = rootweb + "walletapi/airtimeapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("type="+type+"&accept=true"+"&amount="+amount +"&phone="+phone);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}

function buypower(number,amount){
    // e.preventDefault();
    var type = document.getElementById('code').value;
    // var plan = document.getElementById(plan).value;
    var phone = document.getElementById(number).value;
    var amount = document.getElementById(amount).value;
    // var dob = document.getElementById("dob").value;
    // var city = document.getElementById("city").value;
    // var state = document.getElementById("state").value;
    // var country = document.getElementById("country").value;


    
    var url = rootweb + "walletapi/powerapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("type="+type+"&accept=true"+"&amount="+amount +"&meter="+phone);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}



function buycable(number,amount,code){
    // e.preventDefault();
    var type = document.getElementById(code).value;
    // var plan = document.getElementById(plan).value;
    var phone = document.getElementById(number).value;
    var amount = document.getElementById(amount).value;
    var tv = document.getElementById("tv").value;
    // var city = document.getElementById("city").value;
    // var state = document.getElementById("state").value;
    // var country = document.getElementById("country").value;


    
    var url = rootweb + "walletapi/cableapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("type="+type+"&accept=true"+"&amount="+amount +"&number="+phone+"&tv="+tv);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}


function bnpreview(){
    var amount = document.getElementById("amount").value;
    var account = document.getElementById("acc").value;
    var bank = document.getElementById("bank").value;

    var amount_preview = document.getElementById("amount_preview");
    var account_preview = document.getElementById("account_preview");
    var name_preview = document.getElementById("account_name_preview");

    


    var url = rootweb +"walletapi/transferapi/native";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
          output = JSON.parse(this.responseText);
                // console.log(output)
                if(output.status == "success"){
                    status.innerHTML = "";
                    amount_preview.innerHTML = amount;
                    account_preview.innerHTML = account;
                    name_preview.innerHTML = output.data.account_name;
                }else{
                    status.innerHTML = output.message;

                }
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("verify=true&bank="+bank+"&accept=true"+"&amount="+amount +"&account="+account);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}


function banktransfered(){
    var amount = document.getElementById("amount").value;
    var account = document.getElementById("acc").value;
    var bank = document.getElementById("bank").value;

  

    


    var url = rootweb + "walletapi/transferapi/";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //   output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
               
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("bank="+bank+"&accept=true"+"&amount="+amount +"&account="+account);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}



function ViewR(id ) {
    var Controller = {
        "title": "View Record",
        "short": "History",
        "url": "walletapi/recordsingle?id="+id
    }
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET",rootweb + "/"+ Controller.url);
    xhttp.send();
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);




    
}

function copyref(text){
    
}

function deleterecord(){
        if(confirm("Are you Sure you want to delete")){
            alert("we delete the record");
        }
}

function getinvestform(id) {
    var x = document.getElementById(id);
    if (x.className.indexOf("w3-show") == -1) {
      x.className += " w3-show";
    } else {
      x.className = x.className.replace(" w3-show", "");
    }
  }



  function updateinvest(type,amount){
    // e.preventDefault();
    var amount = document.getElementById(amount).value;
    


    
    var url = rootweb +"walletapi/investapi?action="+type;
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("amount="+amount);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}




function removefundx(amount){
    // e.preventDefault();
    var amount = document.getElementById(amount).value;
    


    
    var url = rootweb +"walletapi/removefundapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("amount="+amount);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}


function checkminimumdeposite(btnx,intr){
    var x = document.getElementById(intr).value;
   var btn = document.getElementById(btnx);
    var status = parseInt(x);
    if(x > 999){
        // alert("yes")
        document.getElementById(btn).disabled = false;
    }else{
        // alert("no")
        document.getElementById(btn).disabled = true;
         // body.style.background = "red";
    }
}

function toast(titlex, messagex){
    var toast = document.getElementById("toast-1");
    var title = document.getElementById("alert-title");
    var message = document.getElementById("alert-message");


    title.innerText = titlex;
    message.innerText = messagex;


    toast.classList.add("show");
}


function copyref(linktext){
    var cc = document.getElementById(linktext);
        navigator.clipboard.writeText(cc.innerHTML);

        toast("Notification","Referral Link Copied")
}


function logincontrol(Controller ) {
    let isProcessing = true;

    var mainbody = document.getElementById("loginbody");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", Controller.url);
    xhttp.send();
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);




    
}


function Viewuser(id ) {
    var Controller = {
        "title": "View Record",
        "short": "History",
        "url": "walletapi/userdetail?id="+id
    }
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", rootweb + "/"+Controller.url);
    xhttp.send();
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);




    
}


function Sendmessage(id ) {
    var Controller = {
        "title": "View Record",
        "short": "Compose",
        "url": "walletapi/sendmessage?id="+id
    }
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", rootweb + "/"+Controller.url);
    xhttp.send();
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);




    
}



function rewardx(net,phone){
    // e.preventDefault();
    var netk = document.getElementById(net).value;
    var phones = document.getElementById(phone).value;

    var note = "Redeem Free 1GB "+ phones + " " + netk;
    var amount = 150;
    


    
    var url = rootweb +"walletapi/rewardapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("amount="+amount+"&type=reward&note="+note);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}


function create_wallet(){
    var type = document.getElementById('type').value;
    var name = document.getElementById('name').value;
    


    
    var url = rootweb +  "walletapi/newwalletapi";
    const xhttp = new XMLHttpRequest();
    const status = document.getElementById("status");
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    output = JSON.parse(this.responseText);
           status.innerHTML = this.responseText;
        
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("POST", url);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("type="+type+"&accept=true"+"&name="+name);
    


    const interval = setInterval(() => {
        if (isProcessing) {
            var c = document.getElementById("process");
            c.style.display = "block";
        } else {
            var c = document.getElementById("process");
            c.style.display = "none";

           
            clearInterval(interval);
        }
        }, 300);



}


function Viewwallet(id ) {
    var Controller = {
        "title": "View Wallet Detail",
        "short": "wallets",
        "url": "walletapi/walletsingle?id="+id
    }
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", rootweb + "/"+Controller.url);
    xhttp.send();
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);




    
}


function addUSD() {
    var amount = document.getElementById('amount').value
    var email = document.getElementById('email').value
    var name = document.getElementById('name').value
    var idx = document.getElementById('id').value
    var ref = document.getElementById('ref').value
    var type = document.getElementById('type').value

    var amdel = parseInt(amount);
    
    if(amdel < 3){

     FlutterwaveCheckout({
      public_key: "FLWPUBK-60b4c27e7ce24f9fb9012828b1c185ff-X",
      tx_ref: ref,
      amount: amount,
      currency: "USD",
      payment_options: "card, banktransfer, ussd",
      redirect_url: "walletapi/comfirmedfund?amount="+amount,
      meta: {
        consumer_id: 233,
        consumer_mac: "92a3-912ba-1192b",
      },
      customer: {
        email: email,
        phone_number: idx,
        name: name,
      },
      customizations: {
        title: "SmartWallet Inc",
        description: "Deposit creadit",
        logo: "https://lh3.googleusercontent.com/-qTrnmOU4szk/AAAAAAAAAAI/AAAAAAAAAAA/hcDqAHjAPcY/s44-w44-h44-p-k-no-ns-nd/photo.jpg",
      },
    });
    }else{
        alert("Minimum deposit is $3.");
    }
  }

  function addEUR() {
    var amount = document.getElementById('amount').value
    var email = document.getElementById('email').value
    var name = document.getElementById('name').value
    var idx = document.getElementById('id').value
    var ref = document.getElementById('ref').value
    var type = document.getElementById('type').value

    var amdel = parseInt(amount);
    
    if(amdel < 2){

     FlutterwaveCheckout({
      public_key: "FLWPUBK-60b4c27e7ce24f9fb9012828b1c185ff-X",
      tx_ref: ref,
      amount: amount,
      currency: "EUR",
      payment_options: "card, banktransfer, ussd",
      redirect_url: "walletapi/comfirmedfund?amount="+amount,
      meta: {
        consumer_id: 233,
        consumer_mac: "92a3-912ba-1192b",
      },
      customer: {
        email: email,
        phone_number: idx,
        name: name,
      },
      customizations: {
        title: "SmartWallet Inc",
        description: "Deposit creadit",
        logo: "https://lh3.googleusercontent.com/-qTrnmOU4szk/AAAAAAAAAAI/AAAAAAAAAAA/hcDqAHjAPcY/s44-w44-h44-p-k-no-ns-nd/photo.jpg",
      },
    });
    }else{
        alert("Minimum deposit is EUR 2.");
    }
  }

  function addNGN() {
    var amount = document.getElementById('amount').value
    var email = document.getElementById('email').value
    var name = document.getElementById('name').value
    var idx = document.getElementById('id').value
    var ref = document.getElementById('ref').value
    var type = document.getElementById('type').value

    var amdel = parseInt(amount);
    
    if(amdel < 1000){

     FlutterwaveCheckout({
      public_key: "FLWPUBK-60b4c27e7ce24f9fb9012828b1c185ff-X",
      tx_ref: ref,
      amount: amount,
      currency: "NGN",
      payment_options: "card, banktransfer, ussd",
      redirect_url: "walletapi/comfirmedfund?amount="+amount,
      meta: {
        consumer_id: 233,
        consumer_mac: "92a3-912ba-1192b",
      },
      customer: {
        email: email,
        phone_number: idx,
        name: name,
      },
      customizations: {
        title: "SmartWallet Inc",
        description: "Deposit creadit",
        logo: "https://lh3.googleusercontent.com/-qTrnmOU4szk/AAAAAAAAAAI/AAAAAAAAAAA/hcDqAHjAPcY/s44-w44-h44-p-k-no-ns-nd/photo.jpg",
      },
    });
    }else{
        alert("Minimum deposit is N1,000.");
    }
  }




  function addGBP() {
    var amount = document.getElementById('amount').value
    var email = document.getElementById('email').value
    var name = document.getElementById('name').value
    var idx = document.getElementById('id').value
    var ref = document.getElementById('ref').value
    var type = document.getElementById('type').value

    var amdel = parseInt(amount);
    
    if(amdel < 2){

     FlutterwaveCheckout({
      public_key: "FLWPUBK-60b4c27e7ce24f9fb9012828b1c185ff-X",
      tx_ref: ref,
      amount: amount,
      currency: "GBP",
      payment_options: "card, banktransfer, ussd",
      redirect_url: "walletapi/comfirmedfund?amount="+amount,
      meta: {
        consumer_id: 233,
        consumer_mac: "92a3-912ba-1192b",
      },
      customer: {
        email: email,
        phone_number: idx,
        name: name,
      },
      customizations: {
        title: "SmartWallet Inc",
        description: "Deposit creadit",
        logo: "https://lh3.googleusercontent.com/-qTrnmOU4szk/AAAAAAAAAAI/AAAAAAAAAAA/hcDqAHjAPcY/s44-w44-h44-p-k-no-ns-nd/photo.jpg",
      },
    });
    }else{
        alert("Minimum deposit is GBP 2.");
    }
  }


  function filteruser(Controller,offset ) {
    let isProcessing = true;

    var mainbody = document.getElementById("filter");
    // var title = document.getElementById("title");
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", rootweb + "/"+Controller.url + "?offset="+offset);
    xhttp.send();
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);




    
}


function searchuser(Controller) {
    let isProcessing = true;

    var mainbody = document.getElementById("filter");
    var term = document.getElementById("term").value;
    

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
            document.title = Controller.title;
            history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET",rootweb +"/"+ Controller.url + "?term="+term);
    xhttp.send();
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);




    
}



let host = "https://jamilsoft.com.ng/wb/" 
var Apiroot =  
{
    server : host ,
    path : "/truexapi",
    endpoints:{
        getuser:"/getuser",
        claimtokens:"/claimtokens",
        getallbal:"/getallbal",
        sendhlx:"/sendhlx",
        gethistory:"/gethistory",
        getinbox:"/getinbox",
        getnews:"/getnews",
        updateuser:"/updateuser",
        broadcast:"/broadcast",
        getallhistory:"/getallhistory",
        getallusers:"/getallusers",
        addid:"/addid" 
    }
}

var Apihost =  
{
    server : host,
    path : "/truexapi",
    endpoints:{
        getuser:"/getuser",
        claimtokens:"/claimtokens",
        getallbal:"/getallbal",
        sendhlx:"/sendhlx",
        gethistory:"/gethistory",
        getinbox:"/getinbox",
        getnews:"/getnews",
        updateuser:"/updateuser",
        broadcast:"/broadcast",
        getallhistory:"/getallhistory",
        getallusers:"/getallusers",
        addid:"/addid"
    },
    get adduser () {
        return this.server + this.path + "/restreg/q"
    },
    get login () {
        return this.server + this.path + "/restlogin/q"
    },
    get addasset (){
        return this.server + this.path + "/addasset"

    },
    get getassets (){
        return this.server + this.path + "/getassets"

    },
    get getuserassets (){
        return this.server + this.path + "/getuserassets"

    },
    get createp2pprofile (){
        return this.server + this.path + "/createp2pprofile"

    },
    get getp2pprofile (){
        return this.server + this.path + "/getp2plist"

    },
    get getp2puser (){
        return this.server + this.path + "/getp2puser"

    },
    get updatep2puser (){
        return this.server + this.path + "/updatep2puser"

    },
    get orderp2p (){
        return this.server + this.path + "/p2porder"

    },
    get getp2porders (){
        return this.server + this.path + "/getp2porders"

    },
    get accpetp2porders (){
        return this.server + this.path + "/acceptp2porders"

    }
}


var apipath = Apiroot.server + Apiroot.path;
var endpoints = Apiroot.endpoints;



var ApiEndPoint = {
    getusers : apipath + endpoints.getallusers,
    getuser : apipath + endpoints.getuser,
    getallhistory: apipath + endpoints.getallhistory,
    getnews : apipath + endpoints.getnews,
    getinbox : apipath + endpoints.getinbox,
    claimtokens : apipath + endpoints.claimtokens,
    getallbal : apipath + endpoints.getallbal,
    sendhlx: apipath + endpoints.sendhlx,
    gethistory: apipath + endpoints.gethistory,
    updateuser: apipath + endpoints.updateuser,
    broadcast : apipath + endpoints.broadcast,
    addId : apipath + endpoints.addid
}



function setuserdata(){
    var setusername = document.getElementById("theusername");
   
    data = Cookie;
    user = JSON.parse(data.Get('userdata'));
    setusername.innerHTML = user.name;
    console.log(user)
}

		

function ViewData( ) {
    let isProcessing = true;

    var mainbody = document.getElementById("mainbody");
    // var title = document.getElementById("title");
    
    data = Cookie;
    user = JSON.parse(data.Get('userdata'));

    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
        //    title.innerHTML = Controller.short;
         //   document.title = Controller.title;
          //  history.pushState(null,null,Controller.short);
            mainbody.innerHTML = this.responseText;

            isProcessing = false;
            // console.log(this.responseText)
            
        }else{
            
            isProcessing = true
        }
    };
    xhttp.open("GET", rootweb + "walletapi/data/"+data.Get('userid'));
    // xhttp.open("GET","https://google.com");

    xhttp.send();
    


    // const interval = setInterval(() => {
    //     if (isProcessing) {
    //         var c = document.getElementById("process");
    //         c.style.display = "block";
    //     } else {
    //         var c = document.getElementById("process");
    //         c.style.display = "none";

           
    //         clearInterval(interval);
    //     }
    //     }, 300);




    
}