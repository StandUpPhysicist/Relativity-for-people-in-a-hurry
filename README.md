# (Special?) Relativity for People in a Hurry

**▶ Watch it live: [standupphysicist.github.io/Relativity-for-people-in-a-hurry](https://standupphysicist.github.io/Relativity-for-people-in-a-hurry/)** (works in any desktop browser; press **F** for full screen)

**Note: this flythrough is only a companion to the live lecture. It holds the slides and animations, not the talk itself, so it does not give the full picture of the lecture.**

**An interactive 3D companion to a public lecture on special relativity, flown through around a black hole.**

Public lecture by **Bhanu Pranav Challa** · LAB Session 4, Hyderabad · 25 October 2026

Instead of a slide deck, the lecture is a flythrough. Every slide is a panel floating in space near a ray-traced black hole. The camera flies from panel to panel, and each section of the talk is a cluster of panels that opens out into a ring when you arrive. The relativity itself is explained with custom mathematical animations: spacetime diagrams, simultaneity, the pole-and-barn paradox and Penrose diagrams.

The whole thing runs in a web browser from local files. There is nothing to install and no internet connection is needed.

---

## How to open it

1. Download the repository (**Code → Download ZIP**) and unzip it. Keep `index.html`, `story.js` and the `media` and `stills` folders together in the same folder.
2. Double-click **`index.html`**. It opens in Chrome, Safari, Edge or Firefox.
3. Press **F** for full screen.

Some clips have sound (the train, the aether and the simultaneity animation), so turn your volume up. It works best on a laptop or desktop; phones may struggle with the 1080p video.

## Controls

| Key | Action |
|---|---|
| **→**, **↓** or **Page Down** | Next step: builds the current slide, then flies to the next one |
| **←** | Go back |
| **Space**, **Enter** or click | Play / pause |
| **1 – 7** | Jump to the title, sections I–V or the ending |
| **Home** / **End** | First / last slide |
| **E** | Change the final starfield (low / medium / high density) |
| **F** | Full screen on / off |

## What's in the lecture

| Section | Topic |
|---|---|
| I | What is science? Its three main pillars, and some of the most well-known scientists |
| II | Why should you care? Columbus and the eclipse, *A Mathematician's Lament*, why we need maths now |
| III | Case in point, relativity: the constant speed of light, building reference frames, and why two observers disagree about "now" (relativity of simultaneity) |
| IV | Some fun: the pole-and-barn paradox (classical, spacetime and both observers' views), mirror universes, Penrose diagrams and an extremal Reissner–Nordström black hole |
| V | Now what? (Philosophy time) |

## How it was made

- **3D flythrough:** rendered in **Blender** at 1920×1080. There are 40 flight clips, each also stored reversed so that going backwards plays smoothly. The black-hole background has gravitational lensing, and the end of the lecture reveals a hidden starfield.
- **Animations:** written in Python with **Manim**. They cover the spacetime diagrams for the "me" and "you" frames, the constant speed of light, relativity of simultaneity, the pole-and-barn paradox, a Penrose diagram, an extremal RN black hole and a y = mx primer.
- **Sound for the simultaneity animation:** synthesised in Python (NumPy + FFmpeg). Each event on the spacetime diagram is given a note, so the moving observer's line of simultaneity plays them as a melody, while the rest frame hears them all at once as a chord.
- **Player:** a hand-written HTML/JavaScript player (`index.html`) driven by `story.js`, which lists every stop, every click-by-click build, the videos and the flight clips. Slide text and pictures are layered over the rendered panels so they can fade in one click at a time. Videos are screen-blended so their black backgrounds become see-through to the sky.

## Repository layout

```
index.html   the player: open this
story.js     the lecture script: stops, builds, videos, flight order
media/       flight clips (hop*, x*, t*, l*; *_rev = reversed) and lecture videos (lec_*)
stills/      rendered rest views of each panel (g*, c*, final_*) and slide overlays (o*)
```

## Credits

Lecture, content and design: Bhanu Pranav Challa.

Third-party pictures and clips are credited on the slides where they appear (e.g. Wikipedia, feyno.com, TVLine). They are included for educational, non-commercial use only and remain the property of their owners. Simultaneity melody: the notes come from Hans Zimmer's *Cornfield Chase* (*Interstellar*).
