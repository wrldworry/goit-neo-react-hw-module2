import classes from './Options.module.css';

const Options = ({ options, total, updateFeedback, resetFeedback }) => {
	const buttonFeedback = Object.keys(options);

	const handleClick = feedbackType => updateFeedback(feedbackType);

	return (
		<div className={classes.container}>
			{buttonFeedback.map((buttonType, id) => {
				return (
					<button
						onClick={() => handleClick(buttonType)}
						className={`${classes.button} ${classes[buttonType]}`}
						type='button'
						key={id}
					>
						{buttonType}
					</button>
				);
			})}

			{total > 0 && (
				<button
					onClick={resetFeedback}
					className={`${classes.button} ${classes.reset}`}
					type='reset'
				>
					Reset
				</button>
			)}
		</div>
	);
};

export default Options;
