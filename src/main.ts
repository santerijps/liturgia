// Keeps the bar and the contents in step with the reader. Everything else is plain HTML.
const contents = document.querySelector<HTMLElement>("#contents");
const here = document.querySelector<HTMLElement>("#here");

if (contents && here) {
	const start = here.textContent;
	const stops = [...contents.querySelectorAll("a")].flatMap((link) => {
		const section = document.querySelector(link.hash);
		return section ? [{ link, section }] : [];
	});

	const update = () => {
		const middle = window.innerHeight / 2;
		const now = stops.findLast(
			({ section }) => section.getBoundingClientRect().top < middle,
		);
		here.textContent = now?.link.textContent ?? start;
		for (const { link } of stops) {
			if (link === now?.link) link.setAttribute("aria-current", "true");
			else link.removeAttribute("aria-current");
		}
	};

	let queued = false;
	const queueUpdate = () => {
		if (queued) return;
		queued = true;
		requestAnimationFrame(() => {
			queued = false;
			update();
		});
	};

	addEventListener("scroll", queueUpdate, { passive: true });
	addEventListener("resize", queueUpdate);
	contents.addEventListener("click", (event) => {
		if (event.target instanceof Element && event.target.closest("a"))
			contents.hidePopover();
	});
	update();
}
