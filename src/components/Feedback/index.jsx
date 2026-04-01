import classes from "./Feedback.module.css";

const Feedback = ({ options, totalQuantity, positiveQuantity }) => {
  const { good, neutral, bad } = options;

  return (
    <div className={classes.container}>
      <div className={classes.list}>
        <div className={classes.item}>
          <p className={classes.stats}>Good:</p>
          <p className={classes.value}>{good}</p>
        </div>
        <div className={classes.item}>
          <p className={classes.stats}>Neutral:</p>
          <p className={classes.value}>{neutral}</p>
        </div>
        <div className={classes.item}>
          <p className={classes.stats}>Bad:</p>
          <p className={classes.value}>{bad}</p>
        </div>
        <div className={classes.item}>
          <p className={classes.stats}>Total:</p>
          <p className={classes.value}>{totalQuantity}</p>
        </div>
        <div className={classes.item}>
          <p className={classes.stats}>Positive feedback:</p>
          <p className={classes.value}>{positiveQuantity} %</p>
        </div>
      </div>
    </div>
  );
};

export default Feedback;