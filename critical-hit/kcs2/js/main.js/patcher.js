module.exports = (file, contents) => {
	contents = contents.toString();
    contents = contents.replace(/null\),.{0,99}<\=0x0\?.{0,99}\=0x0\:.{0,99}<\=.{0,99}\?.{0,99}\=0x2\:.{0,99}<0xf&&0x2\=\=.{0,99}&&\(_0x.{0,99}\=0x1\)/g, 
        "null)");
    return contents
}