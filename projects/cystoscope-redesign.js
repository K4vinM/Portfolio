/* Write-up for this project. Write normal Markdown between the two backtick lines
   (## headings, **bold**, lists, links, images, anything). Don't type a backtick ` inside the text. */
window.MD = window.MD || {};
window.MD["cystoscope-redesign"] = String.raw`
A cystoscope is the rigid scope a urologist uses to look inside the bladder and urethra, and its design has barely changed in decades. It is cold, angular and tiring to hold, and it is not a comfortable thing for a patient to see coming. For this course project I redesigned it with two goals: make it comfortable for the clinician to use, and make it look less intimidating to the patient.

I started with a mood board of calm, approachable devices, then moved to hand sketches of handle shapes and detailed models in Fusion 360. The final design is a curved handle with a rigid sheath leaving it at an angle. Inside are luer connections and tubing for fluid in and out, a control dial, wiring, and a housing for the electronics.

Manufacturing shaped the design from the start. The housing is made as two injection-molded halves that are screwed together, so I worked through draft angles, the split between the halves and the screw bosses. I used draft analysis to find problems early and finite element analysis to see how the handle holds up under load, then used the results to refine the design.

The animation shows the finished device coming apart to reveal how its parts fit together.
`;
