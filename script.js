const mailId=document.getElementById('mailId');
// mailId.addEventListener("change", validateEmail);

const password=document.getElementById('password');
// password.addEventListener("change", validatePassword);

function validateEmail(){
    let error=document.getElementById('mail-error');

    if(!(mailId.value.length>3 && mailId.value.includes("@") && mailId.value.includes("."))){
        error.textContent="Make sure email is more than 3 characters and has @ and .";
        return false;
    }
    else{
        error.textContent="";
        return true;
    }
}

function validatePassword(){
    let error=document.getElementById('password-error');

    if(password.value.length>8){
        error.textContent=""
        return true;
    }
    else{
        error.textContent="Make sure password is more than 8 characters";
        return false;
    }
}

function validateResponse(e){
    e.preventDefault();
    if(validateEmail() && validatePassword()){

        const confirmed=confirm("Are you sure you want to submit?");

        if(confirmed){
            document.getElementById('submit-status').textContent="All good to go";
            alert("Signup successful!");
            mailId.value="";
            password.value="";            
        }
        else{
            document.getElementById('submit-status').textContent="Submission Cancelled";
        }
    }

}