function Slide() {

    const thumbs = $(".thumb");
    const count = thumbs.length;
    let currentIndex = 0;

    // --- Progress Bar erstellen ---
    const bar = $("#progress-bar");
    for (let i = 0; i < count; i++) {
        $("<div></div>").addClass("bar-item").appendTo(bar);
    }

    function updateBar(index) {
        $(".bar-item").removeClass("active");
        $(".bar-item").eq(index).addClass("active");
    }

    updateBar(0);

    // --- Hauptbild wechseln ---
    function showImage(index) {
        const big = thumbs.eq(index).data("big");

        $("#main-img").fadeOut(150, function () {
            $(this).attr("src", big).fadeIn(150);
        });

        thumbs.removeClass("active");
        thumbs.eq(index).addClass("active");

        updateBar(index);
        currentIndex = index;
    }

    // --- Thumbnail Klick ---
    thumbs.on("click", function () {
        const index = thumbs.index(this);
        showImage(index);
    });

    // --- Buttons ---
    $("#prev").on("click", function () {
        const newIndex = (currentIndex - 1 + count) % count;
        showImage(newIndex);
    });

    $("#next").on("click", function () {
        const newIndex = (currentIndex + 1) % count;
        showImage(newIndex);
    });

    // --- Keyboard Navigation ---
    $(document).on("keydown", function(e) {
        if (e.key === "ArrowLeft") $("#prev").click();
        if (e.key === "ArrowRight") $("#next").click();
    });

};

Slide();