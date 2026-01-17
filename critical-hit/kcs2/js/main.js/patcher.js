module.exports = (file, contents) => {
	contents = contents.toString();
    contents = contents.replace(/null\),.{0,99}(<|>)\=.{0,99}\?.{0,99}\=(0x)?0\:.{0,99}(<|>)\=.{0,99}\?.{0,99}\=(0x)?2\:.{0,99}(<|>).{0,99}&&(0x)?2\=\=.{0,99}&&\(.{0,99}\=(0x)?1\)/g, 
        "null)");
    return contents
}