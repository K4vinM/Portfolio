/* Write-up for this project. Write normal Markdown between the two backtick lines
   (## headings, **bold**, lists, links, images, anything). Don't type a backtick ` inside the text. */
window.MD = window.MD || {};
window.MD["nurse-call-remote"] = String.raw`
A nurse call remote is the handheld unit a hospital patient uses to call for help and to control the bedside TV. For the final project in my CAD class, I designed one in Fusion 360, along with a clamp that mounts it to the bed's side rail so it stays within reach.

I started by looking at how current remotes work and where they let patients and staff down. A few problems come up again and again:

- **Hard to press when you are unwell.** Small, crowded or stiff buttons are difficult for patients who are weak, in pain, or have limited hand strength, and it is not always obvious which button does what.
- **Hard to clean.** Seams, gaps and recessed buttons trap dirt, which makes thorough disinfection between patients difficult in a setting where infection control matters.
- **Falls out of reach.** The remote slips off the bed or gets dropped, and the cable gets tangled or pulled, so the one device a patient needs in an emergency ends up out of reach.
- **Unclear feedback.** It is hard to tell by feel whether a button was actually pressed, especially for the call button.

The result is a cabled remote with buttons for calling the nurse, changing the channel, adjusting the volume and turning the TV on and off, designed with those problems in mind.

The buttons work mechanically. Each one presses down on a spring-loaded tactile switch mounted on a small circuit board inside the remote, so the feel of each press is modeled as well as the shape. I modeled the remote, its internal parts and the rail clamp together as one assembly.
`;
