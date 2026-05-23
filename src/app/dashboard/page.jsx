"use client";
import LayzyRechart from "@/Components/LayzyRechart";
import dynamic from "next/dynamic";
import React, { useState } from "react";

const lazyRrechart = dynamic(() => import("@/Components/LayzyRechart"), {
  loading: () => <p>Loading...</p>,
});

const DashboardPage = () => {
  const [showCharts, setShowCharts] = useState(false);

  return (
    <div>
      <h2>Dashboard </h2>

      <button onClick={() => setShowCharts(true)}>Show my Charts</button>
      {showCharts && <LayzyRechart />}
    </div>
  );
};

export default DashboardPage;
