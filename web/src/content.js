export const STORE = "https://chromewebstore.google.com/detail/summary-toolbox/oekblgkonlchheclkcmlappfnchmnkjl";
export const GITHUB = "https://github.com/stefan-bc/summary-toolbox";

// A made-up video, the same one as in the clips.
export const LENGTH = 412;
export const LINES = [
  [0, "This used to be a car park"], [9, "Ten years ago nothing grew here at all"], [21, "Today it is a forest the size of a tennis court"],
  [38, "It starts with the soil"], [52, "Compost and straw go in first, about a metre deep"], [75, "So the roots can hold water through a dry summer"],
  [98, "Then you plant three saplings in every square metre"], [124, "That sounds far too close"], [139, "But they race each other for the light"],
  [161, "Oak, birch, hazel and holly, all native to the area"], [190, "Volunteers planted six hundred in one morning"], [214, "For two summers you water and you weed"],
  [241, "After that the forest looks after itself"], [268, "By year three the leaves close over"], [297, "On a hot day it is four degrees cooler in here"],
  [326, "The ground soaks up storm water the drains used to take"], [355, "And the birds came back on their own"], [384, "You can start with a plot the size of six parking spaces"],
];
export const POINTS = [
  [9, "A car park became a dense forest in ten years"], [52, "Compost and straw go a metre deep, so roots hold water"], [98, "Three native saplings per square metre race for the light"],
  [214, "It needs watering and weeding for two summers, then none"], [297, "It is four degrees cooler inside on a hot day"], [384, "Six parking spaces are enough to start"],
];
export const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
