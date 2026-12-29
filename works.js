// The photographs, in the order they hang on the wall.
// To add one: put the image in photos/, then copy a block below and change it.
//   id     short name for the link, letters, digits and hyphens only
//   wall   background colour behind this photograph (keep it light)
//   place  where it was taken, shown under the title when the plaque opens
//   photos one or more photographs; the first hangs large, the rest wait as small prints in the top right
//          and swap places with it when clicked. Each has:
//            photo  the page image, width/height its size in pixels, alt a short description
//            zoom   optional larger scan used for the full-screen close-up (falls back to photo)
//   text   the memoir, with an empty line between paragraphs

const SPACE_FOR_NEXT = false; // true adds an empty lit spot at the end of the wall

const WORKS = [
  {
    id: "dunes",
    title: "Echoes",
    place: "Stavanger, Norway",
    photos: [
      {
        photo: "photos/dunes.jpg",
        zoom: "photos/dunes-full.jpg",
        width: 2000,
        height: 1359,
        alt: "A wide beach seen from the top of the dunes: pale sand, green breaking waves, and a ship small on the horizon.",
      },
      {
        photo: "photos/dunes-3.jpg",
        zoom: "photos/dunes-3-full.jpg",
        width: 2000,
        height: 1358,
        alt: "A young man in a dark puffer jacket and jeans stands on a grassy dune above the sea, looking along the coast with a water bottle in his hand.",
      },
      {
        photo: "photos/dunes-4.jpg",
        zoom: "photos/dunes-4-full.jpg",
        width: 1351,
        height: 2000,
        alt: "A tall view over golden grassy dunes and a wide beach curving toward a village and lighthouse, under a blue sky with big clouds; a red life ring stands in the sand.",
      },
    ],
    wall: "#fbf8f2",
    text: `
We sat atop the dunes, tired. We had spent the better part of the day rolling down the hillocks of sand, trying to outcompete each other in the variety of ways we could find to tumble. The final winner was the sand: it had found nearly every crevice of both of our clothes. Coming second, though, was the unkempt, raucous laughter that escaped us for the entirety of our escapade.

As we looked out to the ocean, Paolo asked me if I freestyled. I said no. “Do you?” I asked. He said sometimes, but only in Italian. He asked me if I would freestyle with him, each in our own language. I thought for a second, amused. I agreed.

All I remember of my attempt is that it is best kept to myself. As I let loose words on the beat he played, I found myself cringing at my sheer lack of extempore lyrical prose.

I also remember being afraid in that moment, but I couldn’t quite place what I was scared of. An Italian judging my Nepali freestyle? How could a space as free of judgment as that possibly invite self-doubt? For me, there was a clear answer even then, but I didn’t (want to?) think much about it. So clouded was I by my own fears at that moment that I sadly don’t remember much of how Paolo’s sounded. I like to think it was personal, a little clunky, but very sincere.

After we were done with our exchange, we went for a hike through the dunes. That in itself was an adventure that deserves a piece of its own, either as another memoir or, more fittingly, a memory. I don’t know if I will write it down.

At the bus stop right before we headed back, I realized I had lost my keys. Even to this day, I like to imagine them buried under the cascading sand avalanches of our creation, safe from the echoes of some really bad Nepali freestyle.
`,
  },
];
