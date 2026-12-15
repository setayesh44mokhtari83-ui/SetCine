// Language Settings

let currentLanguage = localStorage.getItem("setcine-language") || "en";

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "fa" : "en";

    localStorage.setItem("setcine-language", currentLanguage);

    applyLanguage();
}

function applyLanguage() {

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

    document.body.dir = currentLanguage === "fa" ? "rtl" : "ltr";

    // Language Button
    document.getElementById("language-btn").textContent =
        currentLanguage === "en" ? "FA" : "EN";

    // Translate HTML Texts
    document.querySelectorAll("[data-en]").forEach(element => {
        element.textContent =
            currentLanguage === "fa"
                ? element.dataset.fa
                : element.dataset.en;
    });

    // Update Slider
    showMovie();

    // Update Movie Details if Open
    if (currentDetailIndex !== null) {
        showDetails(currentDetailIndex);
    }
}


// Movie Slider

const movies = [
    {
        title: "INTERSTELLAR",
        description: {
            en: "A journey beyond the stars, where love and time meet.",
            fa: "سفری فراتر از ستارگان؛ جایی که عشق و زمان به هم می‌رسند."
        },
        image: "images/backgrounds/interstellar.jpg"
    },
    {
        title: "FIGHT CLUB",
        description: {
            en: "An unforgettable story about identity and rebellion.",
            fa: "داستانی فراموش‌نشدنی درباره هویت و طغیان."
        },
        image: "images/backgrounds/fight-club.jpg"
    },
    {
        title: "THE PURSUIT OF HAPPYNESS",
        description: {
            en: "A powerful story about hope, dreams and never giving up.",
            fa: "داستانی تأثیرگذار درباره امید، رویاها و تسلیم نشدن."
        },
        image: "images/backgrounds/pursuit.jpg"
    },
    {
        title: "SE7EN",
        description: {
            en: "A dark mystery that keeps you guessing until the end.",
            fa: "معمایی تاریک که تا پایان شما را درگیر حدس و گمان می‌کند."
        },
        image: "images/backgrounds/se7en.jpg"
    },
    {
        title: "THE ODYSSEY",
        description: {
            en: "A legendary journey brought to the big screen.",
            fa: "سفری افسانه‌ای که به پرده سینما آمده است."
        },
        image: "images/backgrounds/odyssey.jpg"
    }
];

let currentMovie = 0;

function showMovie() {

    const movie = movies[currentMovie];

    document.getElementById("movie-title").textContent = movie.title;

    document.getElementById("movie-description").textContent =
        movie.description[currentLanguage];

    document.querySelector(".hero").style.backgroundImage =
        `linear-gradient(90deg, #0A0E17 5%, rgba(10,14,23,0.8) 45%, rgba(10,14,23,0.1) 100%), url("${movie.image}")`;
}

function nextMovie() {

    currentMovie++;

    if (currentMovie >= movies.length) {
        currentMovie = 0;
    }

    showMovie();
}

function previousMovie() {

    currentMovie--;

    if (currentMovie < 0) {
        currentMovie = movies.length - 1;
    }

    showMovie();
}


// Automatic Slider

setInterval(nextMovie, 5000);


// Movie Details

const movieDetails = [

    // Setayesh's Favorites

    {
        title: "INTERSTELLAR",
        year: "2014",
        rating: "IMDb 8.7/10",
        genre: {
            en: "Sci-Fi | Adventure | Drama",
            fa: "علمی‌تخیلی | ماجراجویی | درام"
        },
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        description: {
            en: "A team of explorers travels through space to find a new home for humanity.",
            fa: "گروهی از کاوشگران برای یافتن خانه‌ای جدید برای بشریت، سفری فضایی را آغاز می‌کنند."
        },
        image: "images/backgrounds/interstellar.jpg"
    },

    {
        title: "FIGHT CLUB",
        year: "1999",
        rating: "IMDb 8.8/10",
        genre: {
            en: "Drama | Thriller",
            fa: "درام | هیجان‌انگیز"
        },
        director: "David Fincher",
        cast: "Brad Pitt, Edward Norton, Helena Bonham Carter",
        description: {
            en: "An ordinary man meets a mysterious stranger, changing his life completely.",
            fa: "مردی معمولی با غریبه‌ای مرموز آشنا می‌شود و زندگی‌اش به‌کلی تغییر می‌کند."
        },
        image: "images/backgrounds/fight-club.jpg"
    },

    {
        title: "THE PURSUIT OF HAPPYNESS",
        year: "2006",
        rating: "IMDb 8.0/10",
        genre: {
            en: "Biography | Drama",
            fa: "زندگی‌نامه | درام"
        },
        director: "Gabriele Muccino",
        cast: "Will Smith, Jaden Smith, Thandiwe Newton",
        description: {
            en: "A father struggles to build a better future for himself and his son.",
            fa: "پدری تلاش می‌کند آینده‌ای بهتر برای خود و پسرش بسازد."
        },
        image: "images/backgrounds/pursuit.jpg"
    },

    {
        title: "SE7EN",
        year: "1995",
        rating: "IMDb 8.6/10",
        genre: {
            en: "Crime | Mystery | Thriller",
            fa: "جنایی | معمایی | هیجان‌انگیز"
        },
        director: "David Fincher",
        cast: "Morgan Freeman, Brad Pitt, Gwyneth Paltrow",
        description: {
            en: "Two detectives investigate a series of crimes inspired by the seven deadly sins.",
            fa: "دو کارآگاه مجموعه‌ای از جنایت‌ها را بررسی می‌کنند که از هفت گناه کبیره الهام گرفته شده‌اند."
        },
        image: "images/backgrounds/se7en.jpg"
    },

    {
        title: "THE ODYSSEY",
        year: "2026",
        rating: "IMDb: —",
        genre: {
            en: "Action | Adventure | Fantasy",
            fa: "اکشن | ماجراجویی | فانتزی"
        },
        director: "Christopher Nolan",
        cast: "Matt Damon, Tom Holland, Anne Hathaway, Robert Pattinson",
        description: {
            en: "Odysseus begins a difficult journey home after the Trojan War.",
            fa: "اودیسئوس پس از جنگ تروا، سفری دشوار را برای بازگشت به خانه آغاز می‌کند."
        },
        image: "images/backgrounds/odyssey.jpg"
    },


    // Trending Now

    {
        title: "OBSESSION",
        year: "2026",
        rating: "IMDb: —",
        genre: {
            en: "Horror | Thriller",
            fa: "ترسناک | هیجان‌انگیز"
        },
        director: "Curry Barker",
        cast: "Michael Johnston, Inde Navarrette, Cooper Tomlinson",
        description: {
            en: "A young man makes a wish to win his crush's heart, but soon discovers that some wishes come with a dark price.",
            fa: "مرد جوانی آرزو می‌کند قلب کسی را که دوست دارد به دست آورد، اما خیلی زود متوجه می‌شود بعضی آرزوها بهای تاریکی دارند."
        },
        image: "images/backgrounds/obsession.jpg"
    },

    {
        title: "PROJECT HAIL MARY",
        year: "2026",
        rating: "IMDb: —",
        genre: {
            en: "Sci-Fi | Adventure",
            fa: "علمی‌تخیلی | ماجراجویی"
        },
        director: "Phil Lord, Christopher Miller",
        cast: "Ryan Gosling, Sandra Hüller, James Ortiz",
        description: {
            en: "A science teacher wakes up alone on a spaceship and discovers that he must solve a mystery to save Earth.",
            fa: "معلمی علوم در یک سفینه فضایی از خواب بیدار می‌شود و متوجه می‌شود برای نجات زمین باید معمایی را حل کند."
        },
        image: "images/backgrounds/project-hail-mary.jpg"
    },

    {
        title: "DUNE- PART THREE",
        year: "2026",
        rating: "IMDb: —",
        genre: {
            en: "Sci-Fi | Adventure | Drama",
            fa: "علمی‌تخیلی | ماجراجویی | درام"
        },
        director: "Denis Villeneuve",
        cast: "Timothée Chalamet, Zendaya, Florence Pugh",
        description: {
            en: "Paul Atreides faces the consequences of his power as new threats emerge.",
            fa: "پل آتریدیس با پیامدهای قدرت خود روبه‌رو می‌شود و تهدیدهای تازه‌ای پدیدار می‌شوند."
        },
        image: "images/backgrounds/Dune - Part Three.jpg"
    },

    {
        title: "MICHAEL",
        year: "2026",
        rating: "IMDb: —",
        genre: {
            en: "Biography | Drama | Music",
            fa: "زندگی‌نامه | درام | موسیقی"
        },
        director: "Antoine Fuqua",
        cast: "Jaafar Jackson, Nia Long, Miles Teller",
        description: {
            en: "A cinematic journey through the life, talent and legacy of Michael Jackson.",
            fa: "روایتی سینمایی از زندگی، استعداد و میراث ماندگار مایکل جکسون."
        },
        image: "images/backgrounds/michael.jpg"
    },

    {
        title: "SPIDER-MAN: BRAND NEW DAY",
        year: "2026",
        rating: "IMDb: —",
        genre: {
            en: "Action | Adventure | Sci-Fi",
            fa: "اکشن | ماجراجویی | علمی‌تخیلی"
        },
        director: "Destin Daniel Cretton",
        cast: "Tom Holland, Zendaya, Sadie Sink",
        description: {
            en: "Peter Parker faces a new chapter of life as Spider-Man.",
            fa: "پیتر پارکر به‌عنوان مرد عنکبوتی وارد فصل تازه‌ای از زندگی خود می‌شود."
        },
        image: "images/backgrounds/spiderman.jpg"
    }

];


// Open Movie Details

let currentDetailIndex = null;

function showDetails(index) {

    const movie = movieDetails[index];

    if (!movie) return;

    currentDetailIndex = index;

    document.getElementById("detail-title").textContent = movie.title;

    document.getElementById("detail-year").textContent = movie.year;

    document.getElementById("detail-rating").textContent = movie.rating;

    document.getElementById("detail-genre").textContent =
        movie.genre[currentLanguage];

    document.getElementById("detail-description").textContent =
        movie.description[currentLanguage];

    document.getElementById("detail-director").textContent =
        (currentLanguage === "fa" ? "کارگردان: " : "Director: ") + movie.director;

    document.getElementById("detail-cast").textContent =
        (currentLanguage === "fa" ? "بازیگران: " : "Cast: ") + movie.cast;


    // Movie Banner

    const banner = document.getElementById("details-banner");

    banner.style.backgroundImage =
        `linear-gradient(to top, #111827, transparent), url("${movie.image}")`;

    banner.style.backgroundSize = "cover";
    banner.style.backgroundRepeat = "no-repeat";
    banner.style.backgroundPosition = "center";
    banner.style.backgroundColor = "#111827";

    document.getElementById("movie-details").style.display = "flex";
}


// Close Movie Details

function closeDetails() {

    document.getElementById("movie-details").style.display = "none";

    currentDetailIndex = null;
}


// Close Details by Clicking Outside

document.getElementById("movie-details").addEventListener("click", function(event) {

    if (event.target === this) {
        closeDetails();
    }

});


// Load Saved Language

applyLanguage();