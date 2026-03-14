function validate(){
    let email = document.getElementById('email').
    value;
    let password = document.getElementById('password').
    value;
    if(email=null || email=="")
    {
      alert("Enter your email");
      return false;
    }
    if(password.length<=5)
    {
      alert("Valid password required.");
      return false;
    }
    else{
      alert("Login successful.");
      return true;
    }
  }