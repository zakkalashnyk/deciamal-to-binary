const numberInput = document.getElementById('number-input');
const convertBtn = document.getElementById('convert-btn');
const result = document.getElementById('result');
const animationContainer = document.getElementById('animation-container');

// core logic
const decimalToBinary = (input) => {
	if (input === 0 || input === 1) {
		return String(input);
	}
	return decimalToBinary(Math.floor(input / 2)) + (input % 2);
};

// generate animation steps dynamically
const generateAnimationData = (num) => {
	const data = [];
	let delay = 1000;

	function build(n) {
		data.push({
			inputVal: n,
			addElDelay: delay,
			showMsgDelay: delay + 4000,
			removeElDelay: delay + 8000,
			msg:
				n <= 1
					? `decimalToBinary(${n}) returns "${n}" (base case)`
					: `decimalToBinary(${n}) returns decimalToBinary(${Math.floor(n / 2)}) + ${n % 2}`,
		});

		delay += 500;

		if (n > 1) {
			build(Math.floor(n / 2));
		}
	}

	build(num);
	return data.reverse(); // show from base to top
};

// animation
const showAnimation = (inputVal) => {
	result.textContent = 'Call Stack Animation';
	animationContainer.innerHTML = '';

	const animationData = generateAnimationData(inputVal);

	animationData.forEach((obj) => {
		setTimeout(() => {
			animationContainer.innerHTML += `
        <p id="frame-${obj.inputVal}-${obj.addElDelay}" class="animation-frame">
          decimalToBinary(${obj.inputVal})
        </p>
      `;
		}, obj.addElDelay);

		setTimeout(() => {
			const el = document.getElementById(
				`frame-${obj.inputVal}-${obj.addElDelay}`,
			);
			if (el) el.textContent = obj.msg;
		}, obj.showMsgDelay);

		setTimeout(() => {
			const el = document.getElementById(
				`frame-${obj.inputVal}-${obj.addElDelay}`,
			);
			if (el) el.remove();
		}, obj.removeElDelay);
	});

	// result after animation
	const lastDelay = animationData[animationData.length - 1].removeElDelay;

	setTimeout(() => {
		result.textContent = decimalToBinary(inputVal);
	}, lastDelay);
};

// input handler
const checkUserInput = () => {
	const inputInt = parseInt(numberInput.value);

	if (!numberInput.value || isNaN(inputInt) || inputInt < 0) {
		alert('Please provide a decimal number greater than or equal to 0');
		return;
	}

	showAnimation(inputInt);
	numberInput.value = '';
};

// events
convertBtn.addEventListener('click', checkUserInput);

numberInput.addEventListener('keydown', (e) => {
	if (e.key === 'Enter') {
		checkUserInput();
	}
});
