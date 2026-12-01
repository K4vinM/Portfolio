/* Write-up for this project. Write normal Markdown between the two backtick lines
   (## headings, **bold**, lists, links, images, anything). Don't type a backtick ` inside the text. */
window.MD = window.MD || {};
window.MD["widget-cad"] = String.raw`
The photon engine is the widget that powers the cystoscope. Starting from a 3D-printed prototype, I reverse-engineered it into a CAD model so it could be integrated cleanly into the cystoscope design.

I began with orthographic and perspective sketches and measured the prototype with calipers. I then rebuilt the geometry in Fusion 360, paying attention to tolerances, fillets and the features it needs to assemble with other parts.

Next I reviewed the part from an injection molding point of view, looking for undercuts, problem draft angles and areas that would complicate the tooling or need side-actions. I proposed changes that make it easier to manufacture without changing how it works. The project taught me to think about tooling and manufacturing from the very first sketch, not as an afterthought.
`;
