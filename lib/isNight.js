function isNight(time){

	return (time >= 20 && time <= 23) || (time >= 0 && time <= 5);

};

module.exports = isNight;