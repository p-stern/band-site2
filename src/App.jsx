import * as import_react from "react";
import * as import_jsx_runtime from "react/jsx-runtime";
//#region src/routes/index.tsx?tsr-split=component
var IMAGES = {
	band: "/images/band.jpg",
	hands: "/images/hands.png",
	bass: "/images/bass.webp",
	acoustic: "/images/acoustic.png",
	fpr1: "/images/fpr1.jpg",
	water: "/images/water.jpg",
	studio: "/images/studio.jpg",
	stageLive: "/images/stageLive.jpg",
	liveSet: "/images/liveSet.jpg",
	stage: "/images/stage.png"
};
var HERO_SLIDES = [
	{
		src: IMAGES.band,
		alt: "Pete Stern singing and playing an acoustic guitar while Mark “Sparky” Pomianowski plays electric bass",
		caption: "Pete & Sparky, live",
		location: "Monte Rio, CA",
		focus: "40% center"
	},
	{
		src: IMAGES.water,
		alt: "The duo playing on a boat at dusk, Mark “Sparky” Pomianowski on bass and Pete Stern on acoustic guitar lit by red sail light",
		caption: "On the water",
		location: "San Francisco Bay"
	},
	{
		src: IMAGES.fpr1,
		alt: "The duo playing on stage at Fur Peace Ranch",
		caption: "At Fur Peace Ranch",
		location: "Darwin, OH",
		focus: "30% center"
	},
	{
		src: IMAGES.studio,
		alt: "The duo playing side by side at a gig, Mark “Sparky” Pomianowski on bass and Pete Stern on acoustic guitar, seated in front of a drum kit",
		caption: "At a gig",
		location: "Novato, CA"
	},
	{
		src: IMAGES.stageLive,
		alt: "The duo seated on a small stage, Mark “Sparky” Pomianowski on bass and Pete Stern on acoustic guitar at their microphones",
		caption: "On stage",
		location: "Berkeley, CA"
	},
	{
		src: IMAGES.liveSet,
		alt: "The duo playing in front of a brick fireplace in a dim room, Mark “Sparky” Pomianowski on bass and Pete Stern singing with his guitar",
		caption: "Live set",
		location: "San Francisco, CA"
	}
];
var HERO_SLIDE_MS = 6e3;
function HeroSlideshow() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [autoPlay, setAutoPlay] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setAutoPlay(!query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!autoPlay) return;
		const timer = window.setInterval(() => {
			setIndex((current) => (current + 1) % HERO_SLIDES.length);
		}, HERO_SLIDE_MS);
		return () => window.clearInterval(timer);
	}, [autoPlay]);
	const active = HERO_SLIDES[index];
	return (0, import_jsx_runtime.jsxs)("figure", {


		className: "relative overflow-hidden bg-ink-deep",
		"data-testid": "hero-slideshow",
		"data-state": autoPlay ? "playing" : "still",
		"data-active-slide": index,
		children: [(0, import_jsx_runtime.jsx)("div", {


			className: "relative aspect-[4/3] w-full",
			children: HERO_SLIDES.map((slide, slideIndex) => (0, import_jsx_runtime.jsx)("img", {


				src: slide.src,
				alt: slideIndex === index ? slide.alt : "",
				"aria-hidden": slideIndex === index ? void 0 : true,
				width: 1200,
				height: 900,
				loading: slideIndex === 0 ? "eager" : "lazy",
				style: slide.focus ? { objectPosition: slide.focus } : void 0,
				className: `duotone absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${slideIndex === index ? "opacity-100" : "opacity-0"}`
			}, slide.src))
		}), (0, import_jsx_runtime.jsxs)("figcaption", {


			className: "flex items-center justify-between gap-3 border-t border-hairline bg-ink-deep px-4 py-3 text-[0.62rem] tracking-[0.22em] text-parchment-dim uppercase",
			children: [(0, import_jsx_runtime.jsx)("span", {


				"data-testid": "hero-caption",
				children: active.caption
			}), (0, import_jsx_runtime.jsx)("span", {


				className: "text-gold",
				"data-testid": "hero-location",
				children: active.location
			})]
		})]
	});
}
var MARQUEE_WORDS = [
	"Blues",
	"Folk",
	"Americana",
	"Guitar & bass"
];
var NAV = [
	{
		label: "The Duo",
		href: "#story"
	},
	{
		label: "Shows",
		href: "#shows"
	},
	{
		label: "Listen",
		href: "#listen"
	},
	{
		label: "Book",
		href: "#book"
	}
];
var VENUES = [
	{
		venue: "Golden Gate Bistro",
		city: "Novato, CA"
	},
	{
		venue: "Private Party",
		city: "San Rafael, CA"
	},
	{
		venue: "Gas Light",
		city: "San Francisco Bay, CA"
	},
	{
		venue: "Monte Rio Community Center",
		city: "Monte Rio, CA"
	},
	{
		venue: "The Riptide",
		city: "San Francisco, CA"
	},
	{
		venue: "Winters Tavern",
		city: "Winters, CA"
	},
	{
		venue: "Freight & Salvage",
		city: "Berkeley, CA"
	},
	{
		venue: "Private Party",
		city: "San Francisco, CA"
	},
	{
		venue: "Fur Peace Station",
		city: "Darwin, OH"
	}
];
var VENUE_PREVIEW_COUNT = 8;
var CLIPS = [{
	title: "Performance excerpts",
	note: "Short clips from a few past shows",
	poster: IMAGES.hands,
	src: "/video/sample1-compressed.mp4"
}, {
	title: "Mann’s Fate",
	note: "From the archive",
	poster: IMAGES.stage,
	src: "/video/mannsfate2025-10-25-compressed.mp4"
}];
function Sunburst({ className = "" }) {
	const rays = Array.from({ length: 12 });
	return (0, import_jsx_runtime.jsxs)("svg", {


		viewBox: "0 0 64 64",
		"aria-hidden": "true",
		className,
		fill: "none",
		children: [(0, import_jsx_runtime.jsx)("circle", {


			cx: "32",
			cy: "32",
			r: "7",
			fill: "currentColor"
		}), rays.map((_, index) => (0, import_jsx_runtime.jsx)("rect", {


			x: "31",
			y: "4",
			width: "2",
			height: "12",
			rx: "1",
			fill: "currentColor",
			transform: `rotate(${index * 30} 32 32)`
		}, index))]
	});
}
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return (0, import_jsx_runtime.jsxs)("header", {


		className: "sticky top-0 z-50 border-b border-hairline bg-ink/85 backdrop-blur-md",
		children: [(0, import_jsx_runtime.jsxs)("div", {


			className: "mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8",
			children: [
				(0, import_jsx_runtime.jsxs)("a", {


					href: "#top",
					className: "group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
					children: [(0, import_jsx_runtime.jsx)(Sunburst, {


						className: "tto-decoration h-6 w-6 text-ember transition-transform duration-700 group-hover:rotate-90 sm:h-7 sm:w-7"
					}), (0, import_jsx_runtime.jsxs)("span", {


						className: "font-display text-[0.95rem] leading-tight tracking-[0.14em] uppercase sm:text-base",
						children: [(0, import_jsx_runtime.jsx)("span", {


							className: "block",
							children: "The Terrible"
						}), (0, import_jsx_runtime.jsx)("span", {


							className: "block text-parchment-dim",
							children: "Operation"
						})]
					})]
				}),
				(0, import_jsx_runtime.jsx)("nav", {


					"aria-label": "Primary",
					className: "hidden items-center gap-9 md:flex",
					children: NAV.map((item) => (0, import_jsx_runtime.jsxs)("a", {


						href: item.href,
						className: "group relative text-[0.7rem] font-semibold tracking-[0.24em] text-parchment/80 uppercase transition-colors hover:text-parchment focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
						children: [item.label, (0, import_jsx_runtime.jsx)("span", {


							className: "absolute -bottom-2 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full"
						})]
					}, item.href))
				}),
				(0, import_jsx_runtime.jsxs)("div", {


					className: "flex items-center gap-3",
					children: [(0, import_jsx_runtime.jsx)("a", {


						href: "#book",
						className: "hidden items-center gap-2 border border-gold/50 px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.22em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:inline-flex",
						children: "Book us"
					}), (0, import_jsx_runtime.jsx)("button", {


						type: "button",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						"aria-label": open ? "Close menu" : "Open menu",
						onClick: () => setOpen((value) => !value),
						className: "flex h-10 w-10 items-center justify-center border border-hairline-strong text-parchment md:hidden",
						children: (0, import_jsx_runtime.jsxs)("span", {


							className: "relative block h-3 w-5",
							children: [(0, import_jsx_runtime.jsx)("span", {


								className: `absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`
							}), (0, import_jsx_runtime.jsx)("span", {


								className: `absolute left-0 block h-px w-5 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`
							})]
						})
					})]
				})
			]
		}), (0, import_jsx_runtime.jsx)("div", {


			id: "mobile-nav",
			hidden: !open,
			className: "border-t border-hairline bg-ink px-5 pb-6 md:hidden",
			children: (0, import_jsx_runtime.jsxs)("nav", {


				"aria-label": "Mobile",
				className: "flex flex-col",
				children: [NAV.map((item) => (0, import_jsx_runtime.jsx)("a", {


					href: item.href,
					onClick: () => setOpen(false),
					className: "border-b border-hairline py-4 font-display text-xl text-parchment",
					children: item.label
				}, item.href)), (0, import_jsx_runtime.jsx)("a", {


					href: "#book",
					onClick: () => setOpen(false),
					className: "mt-5 bg-ember px-5 py-3.5 text-center text-[0.7rem] font-semibold tracking-[0.22em] text-parchment uppercase",
					children: "Book the duo"
				})]
			})
		})]
	});
}
function Hero() {
	return (0, import_jsx_runtime.jsxs)("section", {


		id: "top",
		className: "relative overflow-hidden bg-ink",
		children: [
			(0, import_jsx_runtime.jsx)("div", {


				"aria-hidden": "true",
				className: "pointer-events-none absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,hsl(var(--ember)/0.28),transparent_65%)] blur-2xl"
			}),
			(0, import_jsx_runtime.jsx)("div", {


				"aria-hidden": "true",
				className: "pointer-events-none absolute right-0 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,hsl(var(--sea)/0.22),transparent_68%)] blur-2xl"
			}),
			(0, import_jsx_runtime.jsxs)("div", {


				className: "tto-split relative mx-auto grid w-full max-w-6xl gap-12 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-24",
				children: [(0, import_jsx_runtime.jsxs)("div", {


					className: "tto-copy lg:col-span-7 lg:pr-6",
					children: [
						(0, import_jsx_runtime.jsxs)("div", {


							className: "tto-duo-label flex items-center gap-3 text-[0.65rem] font-semibold tracking-[0.34em] text-gold uppercase",
							children: [(0, import_jsx_runtime.jsx)("span", {


								className: "h-px w-8 bg-gold/60"
							}), "Acoustic Duo"]
						}),
						(0, import_jsx_runtime.jsxs)("h1", {


							className: "mt-6 font-display tto-band-title leading-[0.86] font-black uppercase",
							children: [
								(0, import_jsx_runtime.jsx)("span", {


									className: "block",
									children: "The"
								}),
								(0, import_jsx_runtime.jsx)("span", {


									className: "block text-parchment/95",
									children: "Terrible"
								}),
								(0, import_jsx_runtime.jsx)("span", {


									className: "block text-ember",
									children: "Operation"
								})
							]
						}),
						(0, import_jsx_runtime.jsxs)("div", {


							className: "mt-7 flex max-w-lg items-center gap-4",
							children: [(0, import_jsx_runtime.jsx)(Sunburst, {


								className: "tto-decoration hidden h-9 w-9 shrink-0 animate-spin-slow text-gold/70 sm:block"
							}), (0, import_jsx_runtime.jsxs)("p", {


								className: "max-w-md text-base leading-relaxed text-parchment/75 sm:text-lg",
								children: [(0, import_jsx_runtime.jsx)("span", {


									className: "block",
									children: "Blues · Folk · Americana"
								})]
							})]
						}),
						(0, import_jsx_runtime.jsxs)("div", {


							className: "mt-9 flex flex-col gap-3 sm:flex-row sm:items-center",
							children: [(0, import_jsx_runtime.jsxs)("a", {


								href: "#book",
								"data-testid": "hero-book",
								className: "group inline-flex items-center justify-center gap-3 bg-ember px-7 py-4 text-[0.7rem] font-semibold tracking-[0.24em] text-parchment uppercase transition-colors hover:bg-ember-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
								children: ["Book the duo", (0, import_jsx_runtime.jsx)("svg", {


									viewBox: "0 0 24 24",
									className: "h-3.5 w-3.5",
									fill: "none",
									"aria-hidden": "true",
									children: (0, import_jsx_runtime.jsx)("path", {


										d: "M4 12h15m0 0-5-5m5 5-5 5",
										stroke: "currentColor",
										strokeWidth: "1.8",
										strokeLinecap: "round"
									})
								})]
							}), (0, import_jsx_runtime.jsxs)("a", {


								href: "#listen",
								className: "inline-flex items-center justify-center gap-3 border border-hairline-strong px-7 py-4 text-[0.7rem] font-semibold tracking-[0.24em] text-parchment uppercase transition-colors hover:border-parchment/60 hover:bg-parchment/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
								children: [(0, import_jsx_runtime.jsx)("svg", {


									viewBox: "0 0 24 24",
									className: "h-3.5 w-3.5",
									"aria-hidden": "true",
									children: (0, import_jsx_runtime.jsx)("path", {


										d: "M8 5.5v13l11-6.5z",
										fill: "currentColor"
									})
								}), "Hear them play"]
							})]
						})
					]
				}), (0, import_jsx_runtime.jsx)("div", {


					className: "tto-gallery relative flex flex-col lg:col-span-5",
					children: (0, import_jsx_runtime.jsxs)("div", {


						className: "relative",
						children: [(0, import_jsx_runtime.jsx)("div", {


							"aria-hidden": "true",
							className: "absolute -top-4 -left-4 h-full w-full border border-gold/30"
						}), (0, import_jsx_runtime.jsx)(HeroSlideshow, {

							"data-macaly-name": "HeroSlideshow"
						})]
					})
				})]
			}),
			(0, import_jsx_runtime.jsx)("div", {


				className: "relative mx-auto w-full max-w-6xl px-5 pb-12 sm:px-8 sm:pb-16",
				children: (0, import_jsx_runtime.jsx)("dl", {


					className: "grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 text-sm sm:grid-cols-3",
					children: [
						["Line-up", "Guitar & Bass"],
						["Sound", "Blues · Folk · Americana"],
						["Booking", "Dates open"]
					].map(([term, value]) => (0, import_jsx_runtime.jsxs)("div", {


						children: [(0, import_jsx_runtime.jsx)("dt", {


							className: "text-[0.6rem] font-semibold tracking-[0.28em] text-parchment-dim/70 uppercase",
							children: term
						}), (0, import_jsx_runtime.jsx)("dd", {


							className: "mt-1.5 text-parchment/85",
							children: value
						})]
					}, term))
				})
			}),
			(0, import_jsx_runtime.jsx)("div", {


				className: "relative border-y border-hairline bg-ink-deep/60 py-3.5",
				children: (0, import_jsx_runtime.jsx)("div", {


					className: "flex overflow-hidden",
					children: (0, import_jsx_runtime.jsx)("div", {


						className: "flex min-w-max animate-marquee items-center gap-8 pr-8 text-[0.65rem] font-semibold tracking-[0.36em] text-parchment/55 uppercase",
						children: Array.from({ length: 2 }).map((_, group) => (0, import_jsx_runtime.jsx)("div", {


							className: "flex items-center gap-8",
							"aria-hidden": group === 1,
							"data-testid": group === 0 ? "marquee-group" : void 0,
							children: Array.from({ length: 4 }).flatMap(() => MARQUEE_WORDS).map((word, wordIndex) => (0, import_jsx_runtime.jsxs)("span", {


								className: "flex items-center gap-8 whitespace-nowrap",
								children: [word, (0, import_jsx_runtime.jsx)("span", {


									className: "text-ember",
									children: "✦"
								})]
							}, `${group}-${wordIndex}`))
						}, group))
					})
				})
			})
		]
	});
}
function Story() {
	return (0, import_jsx_runtime.jsx)("section", {


		id: "story",
		className: "bg-parchment text-ink",
		children: (0, import_jsx_runtime.jsx)("div", {


			className: "mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28",
			children: (0, import_jsx_runtime.jsxs)("div", {


				className: "grid gap-14 lg:grid-cols-12 lg:gap-12",
				children: [(0, import_jsx_runtime.jsxs)("div", {


					className: "lg:col-span-7",
					children: [
						(0, import_jsx_runtime.jsxs)("div", {


							className: "flex items-center gap-3 text-[0.62rem] font-semibold tracking-[0.34em] text-ember-deep uppercase",
							children: [(0, import_jsx_runtime.jsx)("span", {


								className: "h-px w-8 bg-ember-deep/60"
							}), "Our story"]
						}),
						(0, import_jsx_runtime.jsx)("h2", {


							className: "mt-6 max-w-xl font-display tto-section-title leading-[0.95] font-black",
							children: "Meet the Duo"
						}),
						(0, import_jsx_runtime.jsx)("p", {


							className: "mt-8 border-l-2 border-ember pl-5 font-display text-xl leading-snug italic text-ink/80 sm:text-2xl",
							children: "“Blues roots, Bay Area soul, and a name borrowed from an old song.”"
						}),
						(0, import_jsx_runtime.jsxs)("div", {


							className: "mt-8 space-y-5 text-[0.98rem] leading-relaxed text-ink/80",
							children: [
								(0, import_jsx_runtime.jsx)("p", {


									children: "Pete Stern (guitar, vocals) and Mark “Sparky” Pomianowski (bass) first met at Fur Peace Ranch, where both studied under legendary guitarist Jorma Kaukonen. Sparky later continued his musical path there, studying bass with Jack Casady."
								}),
								(0, import_jsx_runtime.jsx)("p", {


									children: "Based in the San Francisco Bay Area, the duo’s setlist leans heavily on the music of Jorma Kaukonen and Hot Tuna, reflecting the roots and spirit of the Ranch. It also explores other songs they have picked up along the way, a blend of blues, folk and Americana influences that shape their sound."
								}),
								(0, import_jsx_runtime.jsx)("p", {


									children: "The name may sound self-deprecating, but The Terrible Operation actually comes from an old blues song they learned at Fur Peace Ranch: a playful reminder of where their music began."
								})
							]
						}),
						(0, import_jsx_runtime.jsx)("div", {


							className: "mt-10 grid gap-8 sm:grid-cols-2",
							children: [{
								name: "Pete Stern",
								role: "Guitar & vocals"
							}, {
								name: "Mark “Sparky” Pomianowski",
								role: "Bass"
							}].map((member) => (0, import_jsx_runtime.jsxs)("div", {


								className: "border-t border-ink/20 pt-5",
								children: [(0, import_jsx_runtime.jsx)("h3", {


									className: "font-display text-2xl leading-tight font-bold",
									children: member.name
								}), (0, import_jsx_runtime.jsx)("p", {


									className: "mt-1 text-[0.65rem] font-semibold tracking-[0.26em] text-ink/55 uppercase",
									children: member.role
								})]
							}, member.name))
						})
					]
				}), (0, import_jsx_runtime.jsxs)("div", {


					className: "flex flex-col gap-8 lg:col-span-5",
					children: [(0, import_jsx_runtime.jsx)("figure", {


						className: "relative",
						children: (0, import_jsx_runtime.jsx)("img", {


							src: IMAGES.bass,
							alt: "A light blue semi-hollow electric bass guitar leaning against a weathered wooden barn wall in warm afternoon light",
							width: 864,
							height: 1152,
							loading: "lazy",
							className: "aspect-[3/4] w-full object-cover"
						})
					}), (0, import_jsx_runtime.jsx)("figure", {


						className: "relative",
						children: (0, import_jsx_runtime.jsx)("img", {


							src: IMAGES.acoustic,
							alt: "A vintage sunburst slope-shoulder acoustic guitar resting on a wooden bench in golden afternoon light",
							width: 1280,
							height: 853,
							loading: "lazy",
							className: "aspect-[3/2] w-full object-cover"
						})
					})]
				})]
			})
		})
	});
}
function Shows() {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const visibleVenues = expanded ? VENUES : VENUES.slice(0, VENUE_PREVIEW_COUNT);
	const hiddenCount = VENUES.length - VENUE_PREVIEW_COUNT;
	return (0, import_jsx_runtime.jsx)("section", {


		id: "shows",
		className: "relative overflow-hidden bg-ink",
		children: (0, import_jsx_runtime.jsxs)("div", {


			className: "mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28",
			children: [
				(0, import_jsx_runtime.jsxs)("div", {


					className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
					children: [(0, import_jsx_runtime.jsxs)("div", {


						children: [(0, import_jsx_runtime.jsxs)("div", {


							className: "flex items-center gap-3 text-[0.62rem] font-semibold tracking-[0.34em] text-gold uppercase",
							children: [(0, import_jsx_runtime.jsx)("span", {


								className: "h-px w-8 bg-gold/60"
							}), "Shows"]
						}), (0, import_jsx_runtime.jsx)("h2", {


							className: "mt-6 max-w-xl font-display tto-section-title leading-[0.95] font-black",
							children: "Rooms we have played"
						})]
					}), (0, import_jsx_runtime.jsx)("p", {


						className: "max-w-sm text-sm leading-relaxed text-parchment/70",
						children: "Currently booking dates. Planning an event or looking for live acoustic music? The Terrible Operation would be delighted to play for you."
					})]
				}),
				(0, import_jsx_runtime.jsxs)("a", {


					href: "#book",
					"data-testid": "shows-booking-cta",
					className: "group mt-12 flex flex-col gap-4 border border-ember/60 bg-ember/10 px-6 py-5 transition-colors hover:bg-ember/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:flex-row sm:items-center sm:justify-between sm:px-8",
					children: [(0, import_jsx_runtime.jsxs)("div", {


						children: [(0, import_jsx_runtime.jsx)("span", {


							className: "text-[0.6rem] font-semibold tracking-[0.3em] text-gold uppercase",
							children: "Booking open"
						}), (0, import_jsx_runtime.jsx)("p", {


							className: "mt-2 font-display text-xl leading-tight font-bold text-parchment sm:text-2xl",
							children: "Your venue here?"
						})]
					}), (0, import_jsx_runtime.jsxs)("span", {


						className: "flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.24em] text-parchment uppercase",
						children: ["Start a booking", (0, import_jsx_runtime.jsx)("span", {


							className: "transition-transform group-hover:translate-x-1",
							children: "→"
						})]
					})]
				}),
				(0, import_jsx_runtime.jsx)("ul", {


					"data-testid": "venue-list",
					"data-state": expanded ? "expanded" : "collapsed",
					className: "mt-12 grid gap-x-10 border-t border-hairline sm:grid-cols-2",
					children: visibleVenues.map((item, index) => (0, import_jsx_runtime.jsxs)("li", {


						className: "group flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-hairline py-4",
						children: [(0, import_jsx_runtime.jsx)("span", {


							className: "min-w-0 font-display text-base leading-snug font-bold text-parchment transition-colors group-hover:text-gold sm:text-lg",
							children: item.venue
						}), (0, import_jsx_runtime.jsx)("span", {


							className: "ml-auto shrink-0 text-right text-[0.6rem] font-semibold tracking-[0.2em] whitespace-nowrap text-parchment-dim/70 uppercase",
							children: item.city
						})]
					}, `${item.venue}-${item.city}-${index}`))
				}),
				hiddenCount > 0 && (0, import_jsx_runtime.jsx)("div", {


					className: "mt-6 flex flex-wrap items-center gap-x-6 gap-y-3",
					children: (0, import_jsx_runtime.jsx)("button", {


						type: "button",
						onClick: () => setExpanded((value) => !value),
						"data-testid": "venue-toggle",
						"aria-expanded": expanded,
						className: "border border-hairline px-4 py-2 text-[0.62rem] font-semibold tracking-[0.26em] text-parchment uppercase transition-colors hover:border-gold/60 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
						children: expanded ? "Show fewer rooms" : "Show all rooms"
					})
				}),
				(0, import_jsx_runtime.jsx)("p", {


					className: "mt-8 text-[0.68rem] tracking-[0.18em] text-parchment-dim/50 uppercase",
					children: "A selection of past appearances, Bay Area and beyond."
				})
			]
		})
	});
}
function Listen() {
	const [failed, setFailed] = (0, import_react.useState)(null);
	const [playing, setPlaying] = (0, import_react.useState)(null);
	return (0, import_jsx_runtime.jsx)("section", {


		id: "listen",
		className: "border-y border-hairline bg-ink-raised",
		children: (0, import_jsx_runtime.jsxs)("div", {


			className: "mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28",
			children: [(0, import_jsx_runtime.jsxs)("div", {


				className: "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
				children: [(0, import_jsx_runtime.jsxs)("div", {


					children: [(0, import_jsx_runtime.jsxs)("div", {


						className: "flex items-center gap-3 text-[0.62rem] font-semibold tracking-[0.34em] text-gold uppercase",
						children: [(0, import_jsx_runtime.jsx)("span", {


							className: "h-px w-8 bg-gold/60"
						}), "Listen"]
					}), (0, import_jsx_runtime.jsx)("h2", {


						className: "mt-6 font-display tto-section-title leading-[0.95] font-black",
						children: "Hear us live"
					})]
				}), (0, import_jsx_runtime.jsx)("p", {


					className: "max-w-sm text-sm leading-relaxed text-parchment/70",
					children: "Press play for a taste of the live set. These are archived recordings from past shows, and more will be added as they come in."
				})]
			}), (0, import_jsx_runtime.jsx)("div", {


				className: "mt-12 grid gap-6 md:grid-cols-2",
				children: CLIPS.map((clip) => (0, import_jsx_runtime.jsxs)("figure", {


					className: "overflow-hidden border border-hairline bg-ink-deep",
					children: [(0, import_jsx_runtime.jsxs)("div", {


						className: "relative aspect-video w-full bg-ink-deep",
						children: [playing === clip.title ? (0, import_jsx_runtime.jsxs)("video", {


							controls: true,
							autoPlay: true,
							playsInline: true,
							poster: clip.poster,
							onError: () => setFailed(clip.title),
							className: "h-full w-full object-cover",
							"aria-label": `${clip.title} video`,
							children: [(0, import_jsx_runtime.jsx)("source", {


								src: clip.src,
								type: "video/mp4"
							}), "Your browser does not support the video tag."]
						}) : (0, import_jsx_runtime.jsxs)("button", {


							type: "button",
							onClick: () => setPlaying(clip.title),
							"data-testid": `play-${clip.title.toLowerCase().replace(/[^a-z]+/g, "-")}`,
							"aria-label": `Play ${clip.title}`,
							className: "group absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold",
							children: [
								(0, import_jsx_runtime.jsx)("img", {


									src: clip.poster,
									alt: "",
									loading: "lazy",
									className: "h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
								}),
								(0, import_jsx_runtime.jsx)("span", {


									className: "absolute inset-0 bg-[linear-gradient(to_top,hsl(var(--ink)/0.75),transparent_60%)]"
								}),
								(0, import_jsx_runtime.jsx)("span", {


									className: "absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-parchment/50 bg-ink/50 backdrop-blur-sm transition-colors group-hover:border-gold group-hover:bg-ember/80",
									children: (0, import_jsx_runtime.jsx)("svg", {


										viewBox: "0 0 24 24",
										className: "ml-1 h-5 w-5 text-parchment",
										"aria-hidden": "true",
										children: (0, import_jsx_runtime.jsx)("path", {


											d: "M8 5.5v13l11-6.5z",
											fill: "currentColor"
										})
									})
								})
							]
						}), failed === clip.title && (0, import_jsx_runtime.jsxs)("div", {


							role: "status",
							className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink-deep/92 p-6 text-center",
							children: [(0, import_jsx_runtime.jsx)("p", {


								className: "font-display text-lg text-parchment",
								children: "This clip could not be loaded right now."
							}), (0, import_jsx_runtime.jsx)("p", {


								className: "text-xs tracking-[0.18em] text-parchment-dim uppercase",
								children: "Check back soon, or write to us for a listen."
							})]
						})]
					}), (0, import_jsx_runtime.jsxs)("figcaption", {


						className: "flex items-baseline justify-between gap-4 border-t border-hairline px-5 py-4",
						children: [(0, import_jsx_runtime.jsx)("span", {


							className: "font-display text-lg text-parchment",
							children: clip.title
						}), (0, import_jsx_runtime.jsx)("span", {


							className: "text-[0.6rem] tracking-[0.22em] text-parchment-dim uppercase",
							children: clip.note
						})]
					})]
				}, clip.title))
			})]
		})
	});
}
function Booking() {
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		message: ""
	});
	const [status, setStatus] = (0, import_react.useState)("idle");
	const statusRef = (0, import_react.useRef)(null);
	const update = (field) => (event) => {
		setForm((current) => ({
			...current,
			[field]: event.target.value
		}));
	};
	const onSubmit = async (event) => {
		event.preventDefault();
		if (status === "sending") return;
		setStatus("sending");
		try {
			const response = await fetch("https://formspree.io/f/movyqynn", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json"
				},
				body: JSON.stringify({
					...form,
					_subject: "*** BAND INQUIRY ***"
				})
			});
			if (!response.ok) throw new Error(`Booking form responded ${response.status}`);
			setStatus("success");
			setForm({
				name: "",
				email: "",
				message: ""
			});
		} catch (error) {
			console.error("Booking inquiry failed", error);
			setStatus("error");
		}
	};
	return (0, import_jsx_runtime.jsxs)("section", {


		id: "book",
		className: "relative overflow-hidden bg-ink",
		children: [(0, import_jsx_runtime.jsx)("div", {


			"aria-hidden": "true",
			className: "pointer-events-none absolute -top-32 right-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,hsl(var(--ember)/0.24),transparent_66%)] blur-2xl"
		}), (0, import_jsx_runtime.jsxs)("div", {


			className: "relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12",
			children: [(0, import_jsx_runtime.jsxs)("div", {


				className: "lg:col-span-5",
				children: [
					(0, import_jsx_runtime.jsxs)("div", {


						className: "flex items-center gap-3 text-[0.62rem] font-semibold tracking-[0.34em] text-gold uppercase",
						children: [(0, import_jsx_runtime.jsx)("span", {


							className: "h-px w-8 bg-gold/60"
						}), "Booking"]
					}),
					(0, import_jsx_runtime.jsx)("h2", {


						className: "mt-6 font-display tto-section-title leading-[0.95] font-black",
						children: "Let’s put some songs in your room."
					}),
					(0, import_jsx_runtime.jsx)("p", {


						className: "mt-6 max-w-md text-[0.98rem] leading-relaxed text-parchment/75",
						children: "Send a note about your venue, party or listening room and we will get back to you. We are currently booking dates."
					}),
					(0, import_jsx_runtime.jsx)("ul", {


						className: "mt-9 space-y-4 border-t border-hairline pt-7",
						children: [
							"Guitar and electric bass",
							"Blues, folk and Americana, with plenty of Hot Tuna",
							"Based in the San Francisco Bay Area",
							"Booking dates now"
						].map((item) => (0, import_jsx_runtime.jsxs)("li", {


							className: "flex items-start gap-3 text-sm text-parchment/80",
							children: [(0, import_jsx_runtime.jsx)(Sunburst, {


								className: "tto-decoration mt-0.5 h-3.5 w-3.5 shrink-0 text-ember"
							}), item]
						}, item))
					})
				]
			}), (0, import_jsx_runtime.jsx)("div", {


				className: "lg:col-span-7",
				children: (0, import_jsx_runtime.jsxs)("form", {


					onSubmit,
					"data-testid": "booking-form",
					"data-state": status,
					className: "border border-hairline bg-ink-raised/80 p-6 sm:p-9",
					children: [
						(0, import_jsx_runtime.jsxs)("div", {


							className: "grid gap-5 sm:grid-cols-2",
							children: [(0, import_jsx_runtime.jsxs)("div", {


								children: [(0, import_jsx_runtime.jsx)("label", {


									htmlFor: "name",
									className: "text-[0.62rem] font-semibold tracking-[0.26em] text-parchment-dim uppercase",
									children: "Your name"
								}), (0, import_jsx_runtime.jsx)("input", {


									id: "name",
									name: "name",
									required: true,
									value: form.name,
									onChange: update("name"),
									className: "mt-2 w-full border border-hairline-strong bg-transparent px-3.5 py-3 text-sm text-parchment placeholder:text-parchment-dim/50 focus:border-gold focus:outline-none",
									placeholder: "Who should we ask for?"
								})]
							}), (0, import_jsx_runtime.jsxs)("div", {


								children: [(0, import_jsx_runtime.jsx)("label", {


									htmlFor: "email",
									className: "text-[0.62rem] font-semibold tracking-[0.26em] text-parchment-dim uppercase",
									children: "Email"
								}), (0, import_jsx_runtime.jsx)("input", {


									id: "email",
									name: "email",
									type: "email",
									required: true,
									value: form.email,
									onChange: update("email"),
									className: "mt-2 w-full border border-hairline-strong bg-transparent px-3.5 py-3 text-sm text-parchment placeholder:text-parchment-dim/50 focus:border-gold focus:outline-none",
									placeholder: "you@example.com"
								})]
							})]
						}),
						(0, import_jsx_runtime.jsxs)("div", {


							className: "mt-5",
							children: [(0, import_jsx_runtime.jsx)("label", {


								htmlFor: "message",
								className: "text-[0.62rem] font-semibold tracking-[0.26em] text-parchment-dim uppercase",
								children: "Event details"
							}), (0, import_jsx_runtime.jsx)("textarea", {


								id: "message",
								name: "message",
								required: true,
								rows: 5,
								value: form.message,
								onChange: update("message"),
								className: "mt-2 w-full resize-y border border-hairline-strong bg-transparent px-3.5 py-3 text-sm text-parchment placeholder:text-parchment-dim/50 focus:border-gold focus:outline-none",
								placeholder: "Date, place, and anything else we should know."
							})]
						}),
						(0, import_jsx_runtime.jsxs)("div", {


							className: "mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
							children: [(0, import_jsx_runtime.jsx)("button", {


								type: "submit",
								disabled: status === "sending",
								"data-testid": "booking-submit",
								className: "inline-flex items-center justify-center gap-3 bg-ember px-7 py-4 text-[0.7rem] font-semibold tracking-[0.24em] text-parchment uppercase transition-colors hover:bg-ember-deep disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
								children: status === "sending" ? "Sending…" : "Send booking inquiry"
							}), (0, import_jsx_runtime.jsxs)("p", {


								ref: statusRef,
								role: "status",
								"aria-live": "polite",
								className: `text-sm ${status === "error" ? "text-ember" : "text-gold"}`,
								children: [status === "success" && "Thank you. Your message is on its way.", status === "error" && "Something went wrong sending that. Please try again in a moment."]
							})]
						})
					]
				})
			})]
		})]
	});
}
function SiteFooter() {
	return (0, import_jsx_runtime.jsx)("footer", {


		className: "border-t border-hairline bg-ink-deep",
		children: (0, import_jsx_runtime.jsxs)("div", {


			className: "mx-auto w-full max-w-6xl px-5 py-14 sm:px-8",
			children: [(0, import_jsx_runtime.jsxs)("div", {


				className: "flex flex-col gap-10 md:flex-row md:items-start md:justify-between",
				children: [(0, import_jsx_runtime.jsxs)("div", {


					children: [(0, import_jsx_runtime.jsxs)("div", {


						className: "flex items-center gap-3",
						children: [(0, import_jsx_runtime.jsx)(Sunburst, {


							className: "tto-decoration h-7 w-7 text-ember"
						}), (0, import_jsx_runtime.jsx)("span", {


							className: "font-display text-lg tracking-[0.1em] uppercase",
							children: "The Terrible Operation"
						})]
					}), (0, import_jsx_runtime.jsx)("p", {


						className: "mt-4 max-w-xs text-sm leading-relaxed text-parchment/65",
						children: "Acoustic duo. Blues, folk and Americana from the San Francisco Bay Area."
					})]
				}), (0, import_jsx_runtime.jsx)("nav", {


					"aria-label": "Footer",
					className: "grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-4",
					children: NAV.map((item) => (0, import_jsx_runtime.jsx)("a", {


						href: item.href,
						className: "text-[0.65rem] font-semibold tracking-[0.24em] text-parchment/70 uppercase transition-colors hover:text-gold",
						children: item.label
					}, item.href))
				})]
			}), (0, import_jsx_runtime.jsxs)("div", {


				className: "mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-[0.62rem] tracking-[0.2em] text-parchment-dim/60 uppercase sm:flex-row sm:items-center sm:justify-between",
				children: [(0, import_jsx_runtime.jsx)("p", {


					children: "© 2026 The Terrible Operation"
				}), (0, import_jsx_runtime.jsx)("p", {


					children: "San Francisco Bay Area, California"
				})]
			})]
		})
	});
}
function HomePage() {
	return (0, import_jsx_runtime.jsxs)("div", {


		className: "grain min-h-screen bg-ink text-parchment",
		children: [
			(0, import_jsx_runtime.jsx)("a", {


				href: "#story",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:bg-parchment focus:px-4 focus:py-2 focus:text-ink",
				children: "Skip to content"
			}),
			(0, import_jsx_runtime.jsx)(SiteHeader, {

				"data-macaly-name": "SiteHeader"
			}),
			(0, import_jsx_runtime.jsxs)("main", {


				children: [
					(0, import_jsx_runtime.jsx)(Hero, {

						"data-macaly-name": "Hero"
					}),
					(0, import_jsx_runtime.jsx)(Story, {

						"data-macaly-name": "Story"
					}),
					(0, import_jsx_runtime.jsx)(Shows, {

						"data-macaly-name": "Shows"
					}),
					(0, import_jsx_runtime.jsx)(Listen, {

						"data-macaly-name": "Listen"
					}),
					(0, import_jsx_runtime.jsx)(Booking, {

						"data-macaly-name": "Booking"
					})
				]
			}),
			(0, import_jsx_runtime.jsx)(SiteFooter, {

				"data-macaly-name": "SiteFooter"
			})
		]
	});
}
//#endregion
export default HomePage;