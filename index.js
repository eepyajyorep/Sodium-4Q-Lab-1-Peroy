function validateForm() {

    let userName = document.forms["order-form"]["username"].value;
    userName = userName.trim();

    if (userName === "") {
        alert("Please input your name!");
        return false;
    }

    return true;
}