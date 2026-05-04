import type { HistoryProps } from "../types";

const History: React.FC<HistoryProps> = ({ history }) => {
  return (
    <div>
      <h3>History</h3>
      {history.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
};

export default History;