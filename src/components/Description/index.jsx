import classes from './Description.module.css';
const Description = () => {
	return (
		<div className={classes.heading}>
			<h1 className={classes.title}>Sip Happens Café</h1>
			<p className={classes.text}>
				Please leave your feedback about our service by selecting one of the
				options below.
			</p>
		</div>
	);
};

export default Description;
