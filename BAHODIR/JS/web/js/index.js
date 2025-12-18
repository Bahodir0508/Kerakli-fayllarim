function $(el) {
	return document.querySelector(el)
}

const PureCounterSelectors = [
	[".card > .first", 1200],
	[".card > .second", 150],
	[".card > .third", 1200],
	[".card > .fourth", 80],
	[".title > .fifth", 56000],
]

PureCounterSelectors.forEach(([selector, end]) => {
	new PureCounter({
	    selector,
	    start: 0,
	    end,
	    duration: 2,
	    delay: 10,
	});
})

// console.log(element)