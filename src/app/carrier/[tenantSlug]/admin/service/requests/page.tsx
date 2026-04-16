"use client";

import { useEffect, useState } from "react";

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);

  const fetchRequests = async () => {
    const res = await fetch("/api/service-request");
    const data = await res.json();
    setRequests(data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Service Requests</h1>

      <button onClick={fetchRequests}>Refresh</button>

      <div style={{ marginTop: 20 }}>
        {requests.length === 0 && <p>No requests yet</p>}

        {requests.map((req) => (
          <div
            key={req.id}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginBottom: 10,
            }}
          >
            <strong>{req.issueDescription}</strong>
            <p>Severity: {req.severity}</p>
            <p>Status: {req.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}