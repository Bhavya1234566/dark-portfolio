
function validateForm() {
  var name = document.myContact.name;
  var email = document.myContact.email;

  if (allLetter(name)) {
    if (ValidateEmail(email)) {

    }
  }
  return false;
}
function allLetter(name) {
  var letters = /^[A-Za-z]+$/;
  if (name.value.match(letters)) {
    alert(name.value);
    return true;
  }
  else {
    alert('Username must have alphabet characters only');
    name.focus();
    return false;
  }
}


function ValidateEmail(email) {
  var letters = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (email.value.match(letters)) {
    alert(email.value);
    return true;
  }
  else {
    alert('email not correct');
    email.focus();
    return false;
  }
}

function validateForm() {
  var name = document.myContact.name;
  var email = document.myContact.email;

  if (allLetter(name)) {
    if (ValidateEmail(email)) {

    }
  }
  return false;
}
function allLetter(name) {
  var letters = /^[A-Za-z]+$/;
  if (name.value.match(letters)) {
    alert(name.value);
    return true;
  }
  else {
    alert('Username must have alphabet characters only');
    name.focus();
    return false;
  }
}


function ValidateEmail(email) {
  var letters = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (email.value.match(letters)) {
    alert(email.value);
    return true;
  }
  else {
    alert('email not correct');
    email.focus();
    return false;
  }
}

