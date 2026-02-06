import { useState, useRef } from "react";
import { mockSubmit } from "./api";
import "./styles.css";

const MAX_RETRIES = 3;

export default function App() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("idle");
  const retryCount = useRef(0);
  const requestId = useRef(null);

  const submit = async () => {
    if (status === "pending") return;

    setStatus("pending");
    retryCount.current = 0;
    requestId.current = Date.now().toString();

    await sendRequest();
  };

  const sendRequest = async () => {
    try {
      await mockSubmit({
        requestId: requestId.current,
        email,
        amount
      });
      setStatus("success");
    } catch (err) {
      if (err.status === 503 && retryCount.current < MAX_RETRIES) {
        retryCount.current += 1;
        setTimeout(sendRequest, 2000);
      } else {
        setStatus("failed");
      }
    }
  };

  return (
    <div className="container">
      <h2>Eventually Consistent Form</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === "pending"}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        disabled={status === "pending"}
      />

      <button onClick={submit} disabled={status === "pending"}>
        Submit
      </button>

      <p className={`status ${status}`}>
        {status === "idle" && "Ready"}
        {status === "pending" && "Pending..."}
        {status === "success" && "Success ✅"}
        {status === "failed" && "Failed ❌"}
      </p>
    </div>
  );
}
