function openPage(pageName) {
    var pages = document.getElementsByClassName("page");
    for (var i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }
    document.getElementById(pageName).style.display = "block";
}

function addPlan() {
    var day = document.getElementById("day").value;
    var time = document.getElementById("time").value;
    var place = document.getElementById("place").value;

    if (place == "") {
        alert("Please enter a place!");
        return;
    }

    var list = document.getElementById("planList");
    list.innerHTML = list.innerHTML +
        '<div class="plan-card" onclick="markDone(this)">' +
            '<div>' +
                '<span class="tag">' + day + '</span>' +
                '<span class="time">' + time + '</span>' +
                '<h3>' + place + '</h3>' +
            '</div>' +
            '<span class="tick">✔</span>' +
        '</div>';

    document.getElementById("place").value = "";
}

function markDone(item) {
    item.classList.toggle("done");
}

function addReview() {
    var name = document.getElementById("revName").value;
    var rating = document.getElementById("revRating").value;
    var text = document.getElementById("revText").value;

    if (name == "" || text == "") {
        alert("Please enter your name and feedback!");
        return;
    }

    var reviews = document.getElementById("reviewList");
    reviews.innerHTML = reviews.innerHTML +
        '<div class="review-card">' +
            '<p class="stars">' + rating + '</p>' +
            '<p>"' + text + '"</p>' +
            '<h4>— ' + name + '</h4>' +
        '</div>';

    document.getElementById("revName").value = "";
    document.getElementById("revText").value = "";
}

function sendMessage() {
    var name = document.getElementById("conName").value;
    var email = document.getElementById("conEmail").value;
    var msg = document.getElementById("conMsg").value;

    if (name == "" || email == "" || msg == "") {
        alert("Please fill all fields!");
        return;
    }

    alert("Thank you " + name + "! Your message has been sent.");
    document.getElementById("conName").value = "";
    document.getElementById("conEmail").value = "";
    document.getElementById("conMsg").value = "";
}