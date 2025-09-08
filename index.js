const getUserName = (name) => name 
console.log (getUserName("Checkmate"))

const signIn = (name, emailAdress, contact, password) => `${name},  ${emailAdress},  ${contact},  ${password}`
console.log (signIn("Allan", "allankim540@gmail.com", "0740561176", "Unshakable@960"));

const feedDog = (dogName, breedName) => `Bring ${dogName} the ${breedName} to the kennel`
console.log(feedDog("Michael", "Hound"))

const requiredEntry = (age, gender) => 
{if (age >= 18 && gender === "Female") 
    return "You are free to pass"
  else{
    return ("You are not allowed")
  }  
}
console.log(requiredEntry(21, "Female"))