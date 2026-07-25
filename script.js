function scrollToGallery() {
    const gallery = document.getElementById("gallery");

    if (!gallery) return;

    const top = gallery.getBoundingClientRect().top + window.scrollY - 30;

    window.scrollTo({
        top,
        behavior: "smooth"
    });
}

function playAudio() {
    const audio = document.getElementById("bg-audio");

    if (!audio) return;

    audio.play().catch(() => {});
}

const poemsByMemory = [
    `I love how you always want me all to yourself,
even when we're already talking. It's like you can never get enough of my attention,
and honestly, it makes my heart so happy because it reminds me that my presence
means something to you. ♡`,

    `I love how you want to get me sleepy
whenever you do, just so we can fall asleep at the same time.
Even from miles away, you make bedtime feel like something we get to share.`,

    `Maybe it was only a joke.
Maybe "wifee" was just a playful word.
But if love is made of little things,
then this is one of the little things
I'll always cherish. ♡`,

    `Out of everything we imagined that day,
the part I kept wasn't the millions.
It was you saying,
"Pero ako yung baby."
And somehow, that became the richest memory of all ♡`,

    `Your favorite was never just Cheesy Knots. It became my favorite thing to remember. Because every small detail i learned about you felt like another way of saying, "i'm paying attention. I Care."`,

    `Of all the things you've ever said, these are the ones
I'll carry with me the longest:
"Hindi mo deserve mag-settle for less."
Maybe that's why I keep choosing you—because with you
it never feels like settling. It feels like coming home. ♡`,

    `thank you for making my day special now it's my turn to make your day special, baby`,

    `I lost count of how many times you told me,
"I love you."
But I never stopped reading each one
as if it were the very first.`,

    `A "good morning,"
an "I love you,"
and excitement over a bowl of sopas.
You had a way of turning
the simplest mornings
into memories I'd never want to forget.`,

    `It's not unfair to me. I give you food and little gifts because i want to, not because i expect anything in return. The only thing i ask for is your pictures, they make me smile, and that's more than enough for me.`,

    `"It's your fault," you said.
Because I chose you.
If loving you is the reason,
then I'll gladly take the blame
every single time.`,

    `You asked if I'd trade
one year without you
for a million.
But how do I put a price
on the person who makes
every ordinary day priceless?`,

    `Of all the ways you said,
"I love you,"
this might have been my favorite.
Not because it was the longest,
but because you promised
to understand me—even when I couldn't understand myself.`,

    `I love how, even when i tell you we should get some sleep, you still find little reasons to keep talking to me. It make me feel like you're never quite ready to end our conversation, and honestly, that's one of my favorite feelings`,

    `You'd call me "pogi,"
then quietly remind me to be careful.
It wasn't just the compliment I cherished—
it was knowing
that somewhere in your day,
you were hoping I'd make it home safe. ♡`
];

const gallery = document.getElementById("gallery");

for (let i = 0; i < 15; i++) {
    const poem = (poemsByMemory[i] ?? "").replace(/\n/g, "<br>");

    gallery.innerHTML += `
        <div class="polaroid">

            <div class="tape left"></div>
            <div class="tape right"></div>

           <img src="PHOTO SCRAP/photo${i + 1}.jpg">

            <div class="caption">
                <h3>Memory ${i + 1}</h3>

                <p class="poem">
                    ${poem}
                </p>
            </div>

        </div>
    `;
}