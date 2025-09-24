function showMessage() {
    alert("Hello, welcome to my page!");
}

// Change background color when hovering over profile pic
document.addEventListener("DOMContentLoaded", function () {
    const profilePic = document.getElementById("profile-pic");

    profilePic.addEventListener("mouseover", function () {
        document.body.style.backgroundColor = "#e6f2ff";
    });

    profilePic.addEventListener("mouseout", function () {
        document.body.style.backgroundColor = "#f4f7fa";
    });
});
