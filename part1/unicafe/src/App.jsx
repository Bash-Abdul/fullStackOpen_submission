import { useState } from "react";

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleGood = () => setGood(good + 1);
  const handleBad = () => setBad(bad + 1);
  const handleNeutral = () => setNeutral(neutral + 1);

  const total = good + bad + neutral;
  const average = total === 0 ? 0 : (good * 1 + neutral * 0 + bad * -1) / total;
  const positive = total === 0 ? 0 : (good / total) * 100;

  return (
    <div>
      <Heading heading={"Give feedback"} />
      <Button onClick={handleGood} text={"Good"} />
      <Button onClick={handleNeutral} text={"Neutral"} />
      <Button onClick={handleBad} text={"Bad"} />
      <Statistics
        good={good}
        bad={bad}
        neutral={neutral}
        total={total}
        average={average}
        positive={positive}
      />
    </div>
  );
};

export default App;

const Button = ({ onClick, text }) => {
  return <button onClick={onClick}>{text}</button>;
};

const Heading = ({ heading }) => <h1>{heading}</h1>;

const Statistics = ({ good, neutral, bad, total, average, positive }) => {

  if (total === 0) return <p>No feedback given</p>
  return (
    <>
      <Heading heading={"Statistics"} />
      <StaticticLine text={"good"} value={good} />
      <StaticticLine text={"neutral"} value={neutral} />
      <StaticticLine text={"bad"} value={bad} />
      <StaticticLine text={"total"} value={total} />
      <StaticticLine text={"average"} value={total ? average.toFixed(1) : "0.0"} />
      <StaticticLine text="positive" value={total ? `${positive.toFixed(1)} %` : `0.0 %`} />
    </>
  );
};


const StaticticLine = ({text, value}) => {
  return (
    <table>
      <tbody>
        <tr>
          <td>
            {text}
          </td>
          <td>
            {value}
          </td>
        </tr>
      </tbody>
    </table>
  )
}