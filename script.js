document.addEventListener("DOMContentLoaded", function () {
    console.log("running script");
    let videos = document.querySelectorAll("video");
    let navItems = document.querySelectorAll("inner-menu a");

    navItems.forEach((item) => {
        console.log(item);
        item.addEventListener("click", function () {
            videos.forEach((video) => {
                if (!video.paused) {
                    video.pause();
                }
            });
        });
    });
});