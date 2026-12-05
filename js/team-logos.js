export function setTeamLogo(image, code, league) {
	const src = `img/${league}/${code}.svg`;
	if (image.getAttribute("src") === src) {
		return;
	}
	image.onerror = () => {
		image.onerror = null;
		image.src = "img/no-logo.svg";
	};
	image.src = src;
}
