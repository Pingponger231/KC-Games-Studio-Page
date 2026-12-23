const email = document.querySelector("#email");
const comunicate = document.querySelector("#comunicate");
const form = document.querySelector("#email_form");
	
function goToGames()
{
    window.location.href = "Avoid Bubbles.html";
}
function goToHomePage()
{
    window.location.href = "Main page.html";
}
if (form)
{
    form.addEventListener("submit", function(event)
    {
        event.preventDefault();
        comunicate.textContent = "Email was sent!";
    });
}

