const testimonials = [
    {
        "name": "Sarah Johnson",
        "photoUrl": "https://i.pravatar.cc/150?img=1",
        "text": "The Galaxy S24 Ultra has completely transformed my photography game. The camera quality is absolutely stunning, and the battery life gets me through entire day shoots without worry."
    },
    {
        "name": "Michael Chen",
        "photoUrl": "https://i.pravatar.cc/150?img=12",
        "text": "I've been using Samsung tablets for my design work, and the Galaxy Tab S9 is a powerhouse. The S Pen feels natural, and the display is incredibly vibrant. Best investment for my creative workflow."
    },
    {
        "name": "Emily Rodriguez",
        "photoUrl": "https://i.pravatar.cc/150?img=5",
        "text": "Switched to the Galaxy Watch 6 and I'm amazed at how well it tracks my fitness goals. The health monitoring features are detailed and the integration with my phone is seamless."
    },
    {
        "name": "James Wilson",
        "photoUrl": "https://i.pravatar.cc/150?img=14",
        "text": "The Samsung Frame TV has become the centerpiece of our living room. When it's off, it displays art beautifully. When it's on, the picture quality is phenomenal. Guests always ask about it!"
    },
    {
        "name": "Priya Patel",
        "photoUrl": "https://i.pravatar.cc/150?img=9",
        "text": "My Galaxy Buds Pro 2 are perfect for my daily commute. The noise cancellation blocks out the subway noise completely, and the sound quality makes my music come alive."
    },
    {
        "name": "David Martinez",
        "photoUrl": "https://i.pravatar.cc/150?img=13",
        "text": "The Samsung refrigerator with Family Hub has made meal planning so much easier. I can see what's inside from my phone while grocery shopping, and the kids love leaving notes on the screen."
    }
]

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text")
const usernameEl = document.querySelector(".username")

let idx = 0;

function updateTestimonials() {
    //deconstruction of the array to define 3 variables at once 
    const { name, photoUrl, text } = testimonials[idx];
    imgEl.src = photoUrl;
    textEl.innerText = text;
    usernameEl.innerText = name;

    idx++;

    if (idx >= testimonials.length) {
        idx = 0;
    }
    setTimeout(() => {
        updateTestimonials();
    }, 5000);
}

updateTestimonials();