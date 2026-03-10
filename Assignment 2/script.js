function processPasscode() {
  const correctPasscode = 123456;
  let inputValue = parseInt(prompt("Enter the 6-digit passcode:"));
  let resultDiv = document.getElementById("result");
  if (inputValue === correctPasscode) {
    resultDiv.style.color = "green";
    resultDiv.innerHTML = "Access granted. Welcome to the system.";
  } else {
    resultDiv.style.color = "red";
    resultDiv.innerHTML = "Access denied! Incorrect passcode.";
  }
}