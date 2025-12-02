import React from "react";
import Digit from "./Digit";

//include images into your bundle


//create your first component
const Home = ({ cenMillar, decMillar, uniMillar, centena, decena, timer }) => {
	return (
		<>

			<Digit digit1={timer} digit2={decena} digit3={centena} digit4={uniMillar} digit5={decMillar} digit6={cenMillar}

			/>

		</>

	);
};

export default Home;